# Kamen Rider Database — WebApp (Astro + Tailwind CSS v4.3)

Enciclopedia interactiva y API pública sobre la franquicia **Kamen Rider**, cubriendo las eras **Showa (1971)**, **Heisei (2000)** y **Reiwa (2019)**, sus protagonistas, formas principales, mangas/cómics oficiales y filmografía.

## Stack Tecnológico

- **Framework:** [Astro](https://astro.build/) v5
- **Estilos:** [Tailwind CSS v4.3](https://tailwindcss.com/) (`@tailwindcss/vite` + `@theme`)
- **Datos & API:** Endpoints JSON estáticos/dinámicos en `src/pages/api/`

## Páginas Disponibles

- `/` — Inicio y resumen de secciones
- `/eras` — Línea de tiempo de eras (Showa, Heisei, Reiwa), logos y medios canónicos
- `/riders` — Catálogo de Riders, protagonistas, selector de formas y formas principales
- `/mangas` — Mangas originales de Shotaro Ishinomori, secuelas canónicas y cómics
- `/peliculas` — Películas cinematográficas, especiales de TV, series web y crossovers

## Endpoints API

- `/api/series.json`
- `/api/riders.json`
- `/api/mangas.json`
- `/api/movies.json`

## Instalación y Uso Local

1. Clonar el repositorio:
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd kamen-rider-astro
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

4. Compilar para producción:
   ```bash
   npm run build
   ```
