import fs from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
async function resolvePoster(movie) {
  const norm = s => s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'');
  const names = movie.wikiTitles || [movie.title];
  const allowed = new Set(names.map(norm));
  for (const title of names) {
    const params = new URLSearchParams({action:'parse',page:title,prop:'text',redirects:'1',format:'json',formatversion:'2',origin:'*'});
    let response;
    try { response=await fetch('https://kamenrider.fandom.com/api.php?'+params,{signal:AbortSignal.timeout(10000)}); }
    catch(e) { return {error:'No se pudo conectar con la wiki'}; }
    if(!response.ok) return {error:'La wiki devolvió HTTP '+response.status};
    const result=await response.json().catch(()=>null);
    const parsed=result?.parse;
    if(!parsed || !allowed.has(norm(parsed.title))) continue;
    const markup=typeof parsed.text==='string'?parsed.text:parsed.text?.['*']||'';
    const figures=[...markup.matchAll(/<figure\b[^>]*class=["'][^"']*\bpi-image\b[^"']*["'][^>]*>[\s\S]*?<\/figure>/gi)].map(m=>m[0]);
    for(const fig of figures.slice(0,4)) {
      if(/\b(?:logo|icon|emblem|title.card)\b/i.test(fig.replace(/https?:\/\/[^\s"']+/g,''))) continue;
      const a=fig.match(/<a\b[^>]*\bhref="([^"]+)"/i);
      const im=fig.match(/<img\b[^>]*\b(?:data-src|src)="([^"]+)"/i);
      const u=(a?.[1]||im?.[1]||'').replace(/&amp;/g,'&');
      if(!/^https:\/\/(?:static\.wikia\.nocookie\.net|vignette\.wikia\.nocookie\.net)\/kamenrider\/images\//i.test(u)) continue;
      if(/(?:logo|icon|emblem|title[_%-]?card)/i.test(u)) continue;
      return {poster:u,posterSource:'https://kamenrider.fandom.com/wiki/'+encodeURIComponent(parsed.title.replace(/ /g,'_')),posterKind:'Imagen de ficha wiki · por revisar',posterStatus:'candidate'};
    }
  }
  return {error:'Sin imagen identificable en la ficha'};
}
const input=new URL('../src/data/filmografia.json',import.meta.url);
const movies=JSON.parse(await fs.readFile(input,'utf8'));
const pending=movies.filter(m=>!m.poster);let found=0;
for(const m of pending){const r=await resolvePoster(m).catch(()=>({error:'Error'}));if(r.poster){Object.assign(m,r);found++;console.log('Candidata: '+m.title);}else console.log('Pendiente: '+m.title+' · '+r.error);await new Promise(r=>setTimeout(r,250));}
const output=new URL('../filmografia-candidatas.json',import.meta.url);await fs.writeFile(output,JSON.stringify(movies,null,2));console.log(`${found} candidatas de ${pending.length}. Revisa ${fileURLToPath(output)} antes de sustituir la base original.`);
