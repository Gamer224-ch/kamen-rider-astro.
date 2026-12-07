import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
// En GitHub Actions se obtiene el nombre del repositorio automáticamente.
const [owner, repo] = (process.env.GITHUB_REPOSITORY || '').split('/');
const github = process.env.GITHUB_ACTIONS === 'true' && owner && repo;
export default defineConfig({
  ...(github ? { site: `https://${owner}.github.io`, base: repo.toLowerCase() === `${owner.toLowerCase()}.github.io` ? '/' : `/${repo}` } : {}),
  vite: { plugins: [tailwindcss()] }
});
