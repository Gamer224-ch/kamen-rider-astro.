import type { APIRoute } from 'astro';
import { RIDERS_DATABASE } from '../../data/riders';

export const GET: APIRoute = async ({ url }) => {
  const eraParam = url.searchParams.get('era');
  const searchParam = url.searchParams.get('q')?.toLowerCase();

  let results = [...RIDERS_DATABASE];

  if (eraParam && ['showa', 'heisei', 'reiwa'].includes(eraParam.toLowerCase())) {
    results = results.filter(r => r.era.toLowerCase() === eraParam.toLowerCase());
  }

  if (searchParam) {
    results = results.filter(r => 
      r.riderName.toLowerCase().includes(searchParam) ||
      r.protagonistName.toLowerCase().includes(searchParam) ||
      r.series.toLowerCase().includes(searchParam) ||
      r.driver.toLowerCase().includes(searchParam)
    );
  }

  return new Response(JSON.stringify({
    status: "success",
    total: results.length,
    source: "Kamen Rider Archive REST API // Powered by Fandom MediaWiki & Local Dataset",
    data: results
  }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=3600"
    }
  });
};
