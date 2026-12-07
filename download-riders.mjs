import fs from 'fs';
import path from 'path';

const outDir = 'C:\\Users\\cesar\\.gemini\\antigravity\\scratch\\kamen-rider-astro\\public\\riders';

const targets = [
  {
    name: 'nigo-manga.jpg',
    url: 'https://static.wikia.nocookie.net/kamenrider/images/0/03/Hayato_ichimoji_manga.jpg/revision/latest'
  },
  {
    name: 'skyrider-series.png',
    url: 'https://static.wikia.nocookie.net/kamenrider/images/4/4d/Kamen_Rider_%28Skyrider%29_RAH.png/revision/latest'
  },
  {
    name: 'super1-series.png',
    url: 'https://static.wikia.nocookie.net/kamenrider/images/8/85/Kamen_Rider_Super-1_RAH.png/revision/latest'
  },
  {
    name: 'zx-special.png',
    url: 'https://static.wikia.nocookie.net/kamenrider/images/1/16/Kamen_Rider_ZX_RAH.png/revision/latest'
  },
  {
    name: 'black-series.png',
    url: 'https://static.wikia.nocookie.net/kamenrider/images/7/7a/Kamen_Rider_Black_RAH.png/revision/latest'
  },
  {
    name: 'black-rx-series.png',
    url: 'https://static.wikia.nocookie.net/kamenrider/images/7/7f/Kamen_Rider_Black_RX_RAH.png/revision/latest'
  }
];

async function downloadAll() {
  for (const item of targets) {
    const dest = path.join(outDir, item.name);
    try {
      console.log(`Fetching ${item.name} from ${item.url}...`);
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
      console.error(`Error downloading ${item.name}:`, e.message);
    }
  }
}

downloadAll();
