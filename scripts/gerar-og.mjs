// Gera a imagem de compartilhamento (1200x630). Rode: npm run og
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';
import { seo } from '../src/config/site.config.ts';

const logo = await readFile(new URL('../src/assets/logo-workfair.png', import.meta.url));
const { data: logoGrande, info: logoInfo } = await sharp(logo)
  .resize({ width: 330 })
  .png()
  .toBuffer({ resolveWithObject: true });

const topLogo = Math.round(62 + (158 - logoInfo.height) / 2);

const fonte = "font-family='Segoe UI, Arial, sans-serif'";
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#082a1d"/>
  <rect width="1200" height="14" fill="#0b7447"/>
  <rect x="70" y="62" width="390" height="158" rx="18" fill="#ffffff"/>
  <text x="70" y="338" ${fonte} font-size="74" font-weight="700" fill="#ffffff">PGR · PCMSO · LTCAT</text>
  <text x="70" y="424" ${fonte} font-size="74" font-weight="700" fill="#ffffff">NR-1 · eSocial SST</text>
  <text x="70" y="496" ${fonte} font-size="40" fill="#a7f3d0">Empresas da Grande Vitória/ES</text>
  <rect x="70" y="534" width="560" height="62" rx="14" fill="#ffb020"/>
  <text x="350" y="576" ${fonte} font-size="30" font-weight="700" text-anchor="middle" fill="#14100a">Visita técnica e documentação em dia</text>
</svg>`;

const destino = new URL(`../public/${seo.imagemOg}`, import.meta.url);
const info = await sharp(Buffer.from(svg))
  .composite([{ input: logoGrande, left: 100, top: topLogo }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(destino.pathname.replace(/^\/([A-Za-z]:)/, '$1'));

console.log(`${seo.imagemOg}: ${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB`);
