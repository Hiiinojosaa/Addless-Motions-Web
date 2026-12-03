// Servidor mínimo (Cloudflare): crea la sesión de pago integrada de Stripe y sirve la web.
// Variable secreta necesaria en Cloudflare: STRIPE_SECRET_KEY (sk_test_... o sk_live_...).
const PRICES = {
  ES: { setup: 'price_1UiJ53FqFKsFW8nSirJnT1xF', month: 'price_1UiJ55FqFKsFW8nSyzdpM2oo' },    // 80 € + 9,99 €/mes
  WORLD: { setup: 'price_1UiMwqFqFKsFW8nSNsxAe4Pn', month: 'price_1UiMwrFqFKsFW8nSViYk3lGN' }, // 99 USD + 9,99 USD/mes
};

async function createSession(request, env) {
  const country = (request.cf && request.cf.country) || '';
  let d = {}; try { d = await request.json(); } catch (e) {}
  const p = country === 'ES' ? PRICES.ES : PRICES.WORLD;
  const origin = new URL(request.url).origin;
  const body = new URLSearchParams({
    mode: 'subscription',
    ui_mode: 'embedded_page',
    'managed_payments[enabled]': 'false',
    'branding_settings[display_name]': 'Addless Motions',
    'branding_settings[button_color]': '#0a0a0a',
    'branding_settings[background_color]': '#ffffff',
    'branding_settings[border_style]': 'rounded',
    'branding_settings[font_family]': 'open_sans',
    'line_items[0][price]': p.setup, 'line_items[0][quantity]': '1',
    'line_items[1][price]': p.month, 'line_items[1][quantity]': '1',
    'subscription_data[trial_period_days]': '30',
    'subscription_data[description]': 'Panel Addless Motions',
    'name_collection[business][enabled]': 'true',
    'phone_number_collection[enabled]': 'true',
    billing_address_collection: 'required',
    return_url: origin + '/comprar.html?pago={CHECKOUT_SESSION_ID}',
  });
  const clip = (v) => String(v || '').slice(0, 450);
  if (/.+@.+\..+/.test(d.email || '')) body.set('customer_email', clip(d.email));
  for (const k of ['promotora', 'evento', 'whatsapp', 'instagram', 'fourvenues']) {
    if (d[k]) { body.set('metadata[' + k + ']', clip(d[k])); body.set('subscription_data[metadata][' + k + ']', clip(d[k])); }
  }
  const r = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + env.STRIPE_SECRET_KEY, 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  const s = await r.json();
  if (!r.ok) return Response.json({ error: (s.error && s.error.message) || 'Error de Stripe' }, { status: 500 });
  return Response.json({ clientSecret: s.client_secret, region: country === 'ES' ? 'ES' : 'WORLD' });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/checkout' && request.method === 'POST') {
      if (!env.STRIPE_SECRET_KEY) return Response.json({ error: 'Falta STRIPE_SECRET_KEY' }, { status: 500 });
      return createSession(request, env);
    }
    if (url.pathname === '/_worker.js' || url.pathname === '/wrangler.jsonc') return new Response('Not found', { status: 404 });
    return env.ASSETS.fetch(request);
  },
};
