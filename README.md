# Instituto Claridad (nombre provisional)

Sitio estático sin dependencias: HTML + CSS + JS puro.

## Estructura
- `index.html`: contenido y metadatos SEO
- `css/styles.css`: estilos (variables de color al inicio, modo claro y oscuro)
- `js/main.js`: menú, galería, diagnóstico y suscripción
- `images/`: tus fotos (ver más abajo)
- `robots.txt`, `sitemap.xml`, `site.webmanifest`, `favicon.svg`, `404.html`, `netlify.toml`

## Probar en local
Abre `index.html` en el navegador, o ejecuta `npx serve .` dentro de la carpeta.

## Antes de publicar
1. Reemplaza `https://www.tudominio.com` por tu dominio real en `index.html`, `robots.txt` y `sitemap.xml`.
2. Cambia el nombre "Instituto Claridad" cuando elijas el definitivo.
3. Cambia el WhatsApp (`573000000000`) y el correo en la sección Contacto.
4. Crea `images/og-image.jpg` (1200x630 px) para las vistas previas al compartir.
5. Conecta el formulario de suscripción a tu servicio de correo (hoy solo muestra un mensaje).
6. Registra el sitio en Google Search Console y envía `sitemap.xml`.

## Al agregar fotos
- Formato WebP o AVIF, máximo ~150 KB cada una.
- Siempre con `width`, `height` y `alt` descriptivo.
- `loading="lazy"` en todas menos la de la portada.
- Usa solo fotos propias, con licencia o con permiso escrito.

## Publicar en Netlify
Arrastra la carpeta completa a app.netlify.com/drop. `netlify.toml` ya define los encabezados de seguridad y caché.
