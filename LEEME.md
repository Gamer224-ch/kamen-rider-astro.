# Actualización del logo

Requiere el parche de estilo original instalado (incluido `src/components/Filmografia.astro`).

1. Respalda `src/pages/peliculas.astro` fuera de `src/pages`.
2. Copia `src/pages/peliculas.astro` y `public/filmografia/logo-kamen-rider.png` a las mismas rutas de tu proyecto.
3. Ejecuta `npm run dev` y revisa `/peliculas/`. Luego `npm run build`.

La imagen es un recorte de la captura de tu página original; no es el archivo fuente del logotipo. Conserva el resplandor que se veía en la captura. Para usar el original en máxima resolución, sustituye el PNG por el logo original en formato PNG, o cambia el `src` y las dimensiones del `<img>` para apuntar al archivo real. Lo ideal es reutilizar el layout o encabezado original compartido. No se modifican catálogo, API, componentes ni portadas. La vista HTML tiene la imagen incrustada; la página Astro usa la ruta base compatible con GitHub Pages. No se ha probado la compilación del proyecto completo.
