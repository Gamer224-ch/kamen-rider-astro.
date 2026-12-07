import fs from 'fs';
import path from 'path';

const outDir = 'C:\\Users\\cesar\\.gemini\\antigravity\\scratch\\kamen-rider-astro\\public\\riders';

const targets = [
  {
    name: 'nigo-suit.png',
    url: 'https://static.wikia.nocookie.net/kamenrider/images/4/4c/KRTOS-New_2.png/revision/latest?cb=20220922121731'
  },
  {
    name: 'kotaro-civil-black.png',
    url: 'https://static.wikia.nocookie.net/kamenrider/images/2/2c/Kotaro_Minami.png/revision/latest?cb=20240527090638'
  },
  {
    name: 'kotaro-civil-rx.png',
    url: 'https://static.wikia.nocookie.net/kamenrider/images/9/9a/Kotaro_Minami_%28RX%29.png/revision/latest?cb=20240604121722'
  }
];

async function downloadTargets() {
  for (const item of targets) {
    const dest = path.join(outDir, item.name);
    try {
      console.log(`Fetching ${item.name}...`);
      const resp = await fetch(item.url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
          'Referer': 'https://kamenrider.fandom.com/'
        }
      });
      if (!resp.ok) {
        console.error(`Failed ${item.name}: status ${resp.status}`);
        continue;
      }
      const buffer = Buffer.from(await resp.arrayBuffer());
      fs.writeFileSync(dest, buffer);
      console.log(`Saved ${item.name} (${buffer.length} bytes)`);
    } catch (e) {
      console.error(`Error ${item.name}:`, e.message);
    }
  }
}

downloadTargets();
