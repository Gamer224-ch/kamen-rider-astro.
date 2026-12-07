# Integración en Kamen Rider Database

Catálogo: 113 fichas; 113 portadas/imágenes enlazadas, 0 sin enlace. No se descargaron ni se verificó su carga en el navegador. No es una filmografía exhaustiva.

1. Respaldar el proyecto original. Copiar `src/data/filmografia.json`, `src/pages/peliculas.astro` y `src/pages/api/movies.json.ts` tras comparar con los archivos propios. No reemplazar otras páginas.
2. Copiar `scripts/buscar-portadas.mjs` (opcional). Ejecutar `node scripts/buscar-portadas.mjs` con Node 22+ e Internet. Genera `filmografia-candidatas.json`, no modifica el original. Revisar las candidatas y copiar el JSON revisado a `src/data/filmografia.json`.
3. `npm ci`, `npm run dev`, comprobar `/peliculas/` y `/api/movies.json`, y `npm run build`. Si se publica en GitHub Pages usar la configuración y workflow incluidos, ajustando el repo y los enlaces originales.
4. El botón de la página busca en Kamen Rider Wiki mediante MediaWiki API, en tiempo real y sin guardar en el servidor. Puede fallar por CORS, título distinto o falta de imagen. No sustituye la verificación manual.
5. Revisar los derechos de uso de los pósteres antes de republicarlos.

Lote 3: 20 enlaces nuevos. 16 imágenes visibles en resultados web y 4 enlaces de fichas específicas cuya carga no se confirmó. Ver FUENTES-POSTERS.md. Las imágenes siguen siendo externas.
