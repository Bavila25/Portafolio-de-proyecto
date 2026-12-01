# Portafolio · Benjamín Ávila

Sitio personal hecho con [Astro](https://astro.build), en español (`/`) e inglés (`/en/`).

## Uso

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera el sitio estático en dist/
```

## Editar contenido

Todo el texto está en `src/data/content.ts`, con un bloque `es` y otro `en`.
Estilos en `src/styles/global.css`; animaciones en `src/scripts/fx.ts`.

## Publicar

- **Vercel o Netlify:** importa el repositorio; detectan Astro solos (build `npm run build`, salida `dist`).
- **GitHub Pages:** requiere repositorio público (o plan Pro) y la acción oficial `withastro/action`.

Actualiza `site` en `astro.config.mjs` con la URL final.
