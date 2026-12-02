# Bitácora · Addless Motions

## Negocio
- Addless Motions: estudio de Sevilla (autónomo). Contacto: WhatsApp Business 631 51 13 35 · https://wa.me/message/Y2DNDVOOSLV5G1
- Servicio actual: web de venta de entradas con la marca de cada promotora; la venta va por iframe de Fourvenues.
- Precio: **80 € montaje (pago único, incluye el 1.er mes de mantenimiento)** + **9,99 €/mes** después (panel, alojamiento, soporte). Sin permanencia. Sin IVA por ahora (pendiente de gestoría).

## Stripe (MODO PRUEBA, cuenta `acct_1UhVM9FqFKsFW8nS`)
- Producto montaje `prod_Vjmeth3DFVZw5d` · precio `price_1UiJ53FqFKsFW8nSirJnT1xF` (80 €)
- Producto panel `prod_VjmeJ7XYal3bRL` · precio `price_1UiJ55FqFKsFW8nSyzdpM2oo` (9,99 €/mes)
- Enlace de pago (80 € hoy + suscripción con 30 días de prueba): https://buy.stripe.com/test_6oUeVdb766lI4iPd3S2Fa00 (`plink_1UiJ5IFqFKsFW8nScl6EAGmn`)
- Área de cliente: https://billing.stripe.com/p/login/test_6oUeVdb766lI4iPd3S2Fa00
- Managed Payments desactivado en el enlace (no aplica a servicios).
- Tarjeta de prueba: 4242 4242 4242 4242.

## Web (este repo)
- Página de pago de una sola pantalla: `index.html` + `assets/css/pago.css`.
- Vista previa privada: https://claude.ai/artifact/4a2LqCJcPctWkWUgL7RzTa
- **Sin publicar todavía.** Opción más fácil: Cloudflare → Workers & Pages → Pages → *Upload assets* con `index.html` + `assets/`. Hay `wrangler.jsonc` por si se usa Workers.

## Dossier para promotoras
- PDF horizontal, 10 diapositivas, guardado como imágenes (para que se vea bien en iPhone).
- Estilos: Underground, Amarillo (pág. 6) · Cromo, Rojo (pág. 7). Ejemplo: Bajomundo Kluv.

## Pendiente
1. Publicar la web y poner el link en Stripe (Ajustes → Datos de la empresa → Sitio web).
2. Activar Stripe en modo real, recrear productos/enlace y cambiar los dos enlaces `test_` de `index.html`.
3. Decidir IVA (incluido o + 21 %) con la gestoría.
4. Añadir a Contacto el nombre del titular y NIF/email (Stripe lo suele pedir).
5. Logo de Bajomundo en imagen para las maquetas (el enlace de Instagram no se puede descargar).
6. Más adelante: panel (Supabase) + webhook de Stripe para activar/desactivar promotoras.
