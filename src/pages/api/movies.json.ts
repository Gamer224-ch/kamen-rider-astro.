import type { APIRoute } from 'astro';
import movies from '../../data/filmografia.json';
export const prerender = true;
export const GET: APIRoute = () => new Response(JSON.stringify(movies, null, 2), {
  headers: { 'Content-Type': 'application/json; charset=utf-8' }
});
