# Addless Motions · Web

Página de pago de Addless Motions: una sola pantalla con la presentación del servicio, el pedido y el botón de pago de Stripe.
Web estática (HTML + CSS, sin dependencias). Se abre directamente `index.html`.

## Publicarla gratis en Cloudflare Pages
1. Entra en dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git.
2. Elige este repositorio y la rama `main`.
3. Framework preset: **None**. Build command: vacío. Build output directory: `/`.
4. Deploy. Cada `git push` a `main` la vuelve a publicar sola.
5. Cuando compréis el dominio, añádelo en Custom domains.

## Cobros (Stripe)
Los enlaces de la web son de **modo prueba** (`test_`). Antes de cobrar de verdad, crea los mismos
productos y el enlace en modo real y sustituye en `index.html`:
- `https://buy.stripe.com/test_...`  → enlace de pago (montaje 80 € + panel 9,99 €/mes)
- `https://billing.stripe.com/p/login/test_...` → área de cliente

## Si Cloudflare te lleva a «Workers» en vez de «Pages»
También funciona: Workers & Pages → Create → Import a repository → elige este repo.
Deja los valores por defecto (deploy command `npx wrangler deploy`) y despliega.
El enlace será `https://addless-motions-web.TU-SUBDOMINIO.workers.dev`.
