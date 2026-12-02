# Addless Motions · Web

Web estática (HTML + CSS, sin dependencias). Se abre directamente `index.html`.

## Publicarla gratis en Cloudflare Pages
1. Entra en dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git.
2. Elige este repositorio y la rama `main`.
3. Framework preset: **None**. Build command: vacío. Build output directory: `/`.
4. Deploy. Cada `git push` a `main` la vuelve a publicar sola.
5. Cuando compréis el dominio, añádelo en Custom domains.
