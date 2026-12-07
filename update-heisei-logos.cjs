const fs = require('fs');
const erasPath = 'C:/Users/cesar/.gemini/antigravity/scratch/kamen-rider-astro/src/data/eras.ts';
let content = fs.readFileSync(erasPath, 'utf8');

const replacements = [
  ['id: "kamen-rider-kuuga"', 'https://static.wikia.nocookie.net/kamenrider/images/b/b1/Kamen_Rider_Kuuga_Logo.png', '/logos/logo-kuuga.svg'],
  ['id: "kamen-rider-agito"', 'https://static.wikia.nocookie.net/kamenrider/images/8/87/Kamen_Rider_Agito_Logo.png', '/logos/logo-agito.svg'],
  ['id: "kamen-rider-ryuki"', 'https://static.wikia.nocookie.net/kamenrider/images/8/8e/Kamen_Rider_Ryuki_Logo.png', '/logos/logo-ryuki.svg'],
  ['id: "kamen-rider-555"', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Kamen_Rider_Faiz_-_Official_Logo.png/800px-Kamen_Rider_Faiz_-_Official_Logo.png', '/logos/logo-faiz.svg'],
  ['id: "kamen-rider-blade"', 'https://static.wikia.nocookie.net/kamenrider/images/a/a4/Kamen_Rider_Blade_Logo.png', '/logos/logo-blade.svg'],
  ['id: "kamen-rider-hibiki"', 'https://static.wikia.nocookie.net/kamenrider/images/4/4c/Kamen_Rider_Hibiki_Logo.png', '/logos/logo-hibiki.svg'],
  ['id: "kamen-rider-kabuto"', 'https://static.wikia.nocookie.net/kamenrider/images/c/c5/Kamen_Rider_Kabuto_Logo.png', '/logos/logo-kabuto.svg'],
  ['id: "kamen-rider-den-o"', 'https://static.wikia.nocookie.net/kamenrider/images/2/29/Kamen_Rider_Den-O_Logo.png', '/logos/logo-deno.svg'],
  ['id: "kamen-rider-kiva"', 'https://static.wikia.nocookie.net/kamenrider/images/6/6b/Kamen_Rider_Kiva_Logo.png', '/logos/logo-kiva.svg'],
  ['id: "kamen-rider-decade"', 'https://static.wikia.nocookie.net/kamenrider/images/f/f6/Kamen_Rider_Decade_Logo.png', '/logos/logo-decade.svg'],
  ['id: "kamen-rider-w"', 'https://static.wikia.nocookie.net/kamenrider/images/f/f3/Kamen_Rider_W_Logo.png', '/logos/logo-w.svg'],
  ['id: "kamen-rider-ooo"', 'https://static.wikia.nocookie.net/kamenrider/images/a/ab/Kamen_Rider_OOO_Logo.png', '/logos/logo-ooo.svg'],
  ['id: "kamen-rider-fourze"', 'https://static.wikia.nocookie.net/kamenrider/images/e/ea/Kamen_Rider_Fourze_Logo.png', '/logos/logo-fourze.svg'],
  ['id: "kamen-rider-wizard"', 'https://static.wikia.nocookie.net/kamenrider/images/7/7b/Kamen_Rider_Wizard_Logo.png', '/logos/logo-wizard.svg'],
  ['id: "kamen-rider-gaim"', 'https://static.wikia.nocookie.net/kamenrider/images/d/dd/Kamen_Rider_Gaim_Logo.png', '/logos/logo-gaim.svg'],
  ['id: "kamen-rider-drive"', 'https://static.wikia.nocookie.net/kamenrider/images/3/3b/Kamen_Rider_Drive_Logo.png', '/logos/logo-drive.svg'],
  ['id: "kamen-rider-ghost"', 'https://static.wikia.nocookie.net/kamenrider/images/e/e0/Kamen_Rider_Ghost_Logo.png', '/logos/logo-ghost.svg'],
  ['id: "kamen-rider-ex-aid"', 'https://static.wikia.nocookie.net/kamenrider/images/1/1d/Kamen_Rider_Ex-Aid_Logo.png', '/logos/logo-exaid.svg'],
  ['id: "kamen-rider-build"', 'https://static.wikia.nocookie.net/kamenrider/images/e/ea/Kamen_Rider_Build_Logo.png', '/logos/logo-build.svg'],
  ['id: "kamen-rider-zi-o"', 'https://static.wikia.nocookie.net/kamenrider/images/9/91/Kamen_Rider_Zi-O_Logo.png', '/logos/logo-zio.svg'],
];

let count = 0;
replacements.forEach(([id, oldLogo, newLogo]) => {
  if (content.includes(oldLogo)) {
    content = content.replace(oldLogo, newLogo);
    count++;
  } else {
    console.warn('Old logo not found for:', id, oldLogo);
  }
});

fs.writeFileSync(erasPath, content, 'utf8');
console.log(`Updated ${count} of ${replacements.length} Heisei logos.`);
