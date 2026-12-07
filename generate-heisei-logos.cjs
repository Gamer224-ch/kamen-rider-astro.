const fs = require('fs');
const path = require('path');
const dst = 'C:/Users/cesar/.gemini/antigravity/scratch/kamen-rider-astro/public/logos/';

const heiseiLogos = [
  { file: 'logo-kuuga.svg', color: '#dc2626', subColor: '#fbbf24', text: 'KUUGA', jp: '仮面ライダークウガ', desc: 'ANCIENT LINTO WARRIOR' },
  { file: 'logo-agito.svg', color: '#f59e0b', subColor: '#ffffff', text: 'AGITO', jp: '仮面ライダーアギト', desc: 'AWAKENING THE DRAGON' },
  { file: 'logo-ryuki.svg', color: '#ef4444', subColor: '#fbbf24', text: 'RYUKI', jp: '仮面ライダー龍騎', desc: 'MIRROR WORLD BATTLE' },
  { file: 'logo-faiz.svg', color: '#e11d48', subColor: '#38bdf8', text: '555 FAIZ', jp: '仮面ライダー555', desc: 'SMART BRAIN GEAR' },
  { file: 'logo-blade.svg', color: '#3b82f6', subColor: '#fbbf24', text: 'BLADE', jp: '仮面ライダー剣', desc: 'ROUSE CARD SYSTEM' },
  { file: 'logo-hibiki.svg', color: '#a855f7', subColor: '#ef4444', text: 'HIBIKI', jp: '仮面ライダー響鬼', desc: 'PURE SOUND ONI' },
  { file: 'logo-kabuto.svg', color: '#b91c1c', subColor: '#38bdf8', text: 'KABUTO', jp: '仮面ライダーカブト', desc: 'PATH OF HEAVEN' },
  { file: 'logo-deno.svg', color: '#f97316', subColor: '#ef4444', text: 'DEN-O', jp: '仮面ライダー電王', desc: 'CLIMAX TIME TRAIN' },
  { file: 'logo-kiva.svg', color: '#eab308', subColor: '#dc2626', text: 'KIVA', jp: '仮面ライダーキバ', desc: 'DESTINY OF FANGIRE' },
  { file: 'logo-decade.svg', color: '#ec4899', subColor: '#10b981', text: 'DECADE', jp: '仮面ライダーディケイド', desc: 'DESTROYER OF WORLDS' },
  { file: 'logo-w.svg', color: '#10b981', subColor: '#9333ea', text: 'W (DOUBLE)', jp: '仮面ライダーW', desc: 'TWO DETECTIVES IN ONE' },
  { file: 'logo-ooo.svg', color: '#f59e0b', subColor: '#ef4444', text: 'OOO', jp: '仮面ライダーオーズ', desc: 'CORE MEDAL COMBO' },
  { file: 'logo-fourze.svg', color: '#38bdf8', subColor: '#f97316', text: 'FOURZE', jp: '仮面ライダーフォーゼ', desc: 'SPACE IS HERE!' },
  { file: 'logo-wizard.svg', color: '#ef4444', subColor: '#fbbf24', text: 'WIZARD', jp: '仮面ライダーウィザード', desc: 'LAST HOPE MAGIC' },
  { file: 'logo-gaim.svg', color: '#ea580c', subColor: '#22c55e', text: 'GAIM', jp: '仮面ライダー鎧武', desc: 'ARMOR FRUIT SAMURAI' },
  { file: 'logo-drive.svg', color: '#dc2626', subColor: '#ffffff', text: 'DRIVE', jp: '仮面ライダードライブ', desc: 'TOP GEAR SPEED' },
  { file: 'logo-ghost.svg', color: '#f97316', subColor: '#ffffff', text: 'GHOST', jp: '仮面ライダーゴースト', desc: '15 HEROIC EYECONS' },
  { file: 'logo-exaid.svg', color: '#ec4899', subColor: '#22c55e', text: 'EX-AID', jp: '仮面ライダーエグゼイド', desc: 'GAME CLEAR SURGERY' },
  { file: 'logo-build.svg', color: '#2563eb', subColor: '#dc2626', text: 'BUILD', jp: '仮面ライダービルド', desc: 'LOVE AND PEACE' },
  { file: 'logo-zio.svg', color: '#7c3aed', subColor: '#ec4899', text: 'ZI-O', jp: '仮面ライダージオウ', desc: 'HEISEI RIDER KING' }
];

heiseiLogos.forEach(item => {
  const cleanId = item.file.replace(/[^a-z0-9]/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 120" width="420" height="120">
  <defs>
    <linearGradient id="grad_${cleanId}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${item.color}" />
      <stop offset="100%" stop-color="${item.subColor}" />
    </linearGradient>
    <filter id="glow_${cleanId}" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="${item.color}" flood-opacity="0.6" />
    </filter>
  </defs>
  <rect width="100%" height="100%" fill="transparent" />
  <g transform="skewX(-10)">
    <text x="25" y="32" font-family="'Noto Sans JP', 'Segoe UI', sans-serif" font-size="20" font-weight="900" fill="#ffffff" opacity="0.95" letter-spacing="2">${item.jp}</text>
    <text x="20" y="82" font-family="'Impact', 'Arial Black', sans-serif" font-size="46" font-weight="900" fill="url(#grad_${cleanId})" filter="url(#glow_${cleanId})" letter-spacing="3">${item.text}</text>
    <line x1="20" y1="94" x2="390" y2="94" stroke="${item.color}" stroke-width="3" stroke-dasharray="6 3" opacity="0.8" />
    <text x="22" y="108" font-family="monospace" font-size="11" font-weight="800" fill="#e2e8f0" letter-spacing="3" opacity="0.85">${item.desc}</text>
  </g>
</svg>`;
  fs.writeFileSync(path.join(dst, item.file), svg, 'utf8');
  console.log('Saved:', item.file);
});
