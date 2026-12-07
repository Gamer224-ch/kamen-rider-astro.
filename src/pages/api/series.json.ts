import type { APIRoute } from 'astro';
import { ERAS_DATA } from '../../data/eras';

export const GET: APIRoute = async ({ url }) => {
  const eraParam = url.searchParams.get('era')?.toLowerCase();
  const searchParam = url.searchParams.get('q')?.toLowerCase();
  const filterType = url.searchParams.get('type')?.toLowerCase(); // 'series', 'pelicula', 'especial'

  let allSeries = ERAS_DATA.flatMap(era => 
    era.series.map(s => ({
      ...s,
      eraId: era.id,
      eraName: era.name
    }))
  );

  // Filtrar por Era
  if (eraParam && ['showa', 'heisei', 'reiwa'].includes(eraParam)) {
    allSeries = allSeries.filter(s => s.eraId === eraParam);
  }

  // Filtrar por término de búsqueda (título, protagonista, o películas canon)
  if (searchParam) {
    allSeries = allSeries.filter(s => 
      s.title.toLowerCase().includes(searchParam) ||
      s.japaneseTitle.toLowerCase().includes(searchParam) ||
      s.protagonist.toLowerCase().includes(searchParam) ||
      s.summary.toLowerCase().includes(searchParam) ||
      (s.canonMedia && s.canonMedia.some(m => 
        m.title.toLowerCase().includes(searchParam) ||
        m.description.toLowerCase().includes(searchParam)
      ))
    );
  }

  // Si se solicita filtrar por tipo específico de contenido canon
  if (filterType === 'pelicula' || filterType === 'especial') {
    allSeries = allSeries
      .map(s => ({
        ...s,
        canonMedia: s.canonMedia ? s.canonMedia.filter(m => m.type === filterType) : []
      }))
      .filter(s => s.canonMedia && s.canonMedia.length > 0);
  }

  return new Response(JSON.stringify({
    status: "success",
    totalSeries: allSeries.length,
    filters: {
      era: eraParam || 'all',
      query: searchParam || null,
      type: filterType || 'all'
    },
    eras: ERAS_DATA.map(era => ({
      id: era.id,
      name: era.name,
      period: era.period,
      emperor: era.emperor,
      description: era.description,
      namingReason: era.namingReason,
      themeColor: era.themeColor
    })),
    series: allSeries
  }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=3600"
    }
  });
};
