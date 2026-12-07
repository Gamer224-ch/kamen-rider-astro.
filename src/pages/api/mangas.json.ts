import type { APIRoute } from 'astro';
import { mangasComicsData } from '../../data/mangas';

export const GET: APIRoute = async ({ request }) => {
  const url = new URL(request.url);
  const era = url.searchParams.get('era')?.toLowerCase();
  const format = url.searchParams.get('format')?.toLowerCase();
  const q = url.searchParams.get('q')?.toLowerCase();

  let filtered = mangasComicsData;

  if (era) {
    filtered = filtered.filter(item => item.eraRelation.toLowerCase() === era);
  }

  if (format) {
    filtered = filtered.filter(item => item.format.toLowerCase().includes(format));
  }

  if (q) {
    filtered = filtered.filter(item => 
      item.title.toLowerCase().includes(q) ||
      item.author.toLowerCase().includes(q) ||
      item.synopsis.toLowerCase().includes(q) ||
      (item.japaneseTitle && item.japaneseTitle.toLowerCase().includes(q))
    );
  }

  return new Response(JSON.stringify({
    total: filtered.length,
    results: filtered
  }, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*'
    }
  });
};
