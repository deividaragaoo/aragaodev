// Gera os assets natalinos (logo e ícones) a partir dos originais, SEM alterá-los.
// Uso: node scripts/generate-christmas-assets.mjs
import sharp from "sharp";

const OUT = "public/seasonal/christmas";

// Gorro desenhado com o ápice do símbolo em (0,0); unidade ≈ 1px do logo 508x120.
const hat = (x, y, s, rot = -10) => `
<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <defs>
    <linearGradient id="hr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8283a"/><stop offset="1" stop-color="#a30f21"/></linearGradient>
    <linearGradient id="hf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6e4ea"/></linearGradient>
  </defs>
  <path d="M-22 3 C-23 -15 -10 -27 6 -25 C18 -24 28 -16 36 -3 C30 -5 22 -3 22 3 Z" fill="url(#hr)" stroke="#6e0b17" stroke-width=".9" stroke-linejoin="round"/>
  <path d="M-14 -4 C-12 -16 -4 -22 4 -22" fill="none" stroke="#ff7a86" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/>
  <rect x="-26" y="-3" width="52" height="11" rx="5.5" fill="url(#hf)" stroke="#9a96a6" stroke-opacity=".55" stroke-width=".8"/>
  <circle cx="37" cy="-2" r="6.4" fill="url(#hf)" stroke="#9a96a6" stroke-opacity=".55" stroke-width=".8"/>
</g>`;

// 1) Logo horizontal: acrescenta margem superior e posiciona o gorro no ápice do "A".
const PAD = 30;
const logo = sharp("public/brand/aragaodev-logo.png");
const logoBuf = await logo
  .extend({ top: PAD, background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();
const hatSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="508" height="${120 + PAD}">${hat(59, PAD + 3, 0.95)}</svg>`;
await sharp(logoBuf)
  .composite([{ input: Buffer.from(hatSvg), top: 0, left: 0 }])
  .png({ compressionLevel: 9 })
  .toFile(`${OUT}/aragaodev-logo-natal.png`);

// 2) Ícones (símbolo) com gorro no ápice do "A".
async function icon(src, size, out, apex) {
  const base = await sharp(src).resize(size, size).toBuffer();
  const k = size / 512;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${hat(apex[0] * k, apex[1] * k, 2.1 * k, -8)}</svg>`;
  await sharp(base).composite([{ input: Buffer.from(svg) }]).png({ compressionLevel: 9 }).toFile(out);
}
await icon("public/brand/icon-512.png", 512, `${OUT}/icon-512.png`, [272, 106]);
await icon("public/brand/icon-512.png", 192, `${OUT}/icon-192.png`, [272, 106]);
await icon("public/brand/icon-512.png", 48, `${OUT}/favicon-48.png`, [272, 112]);
await icon("public/brand/icon-512.png", 32, `${OUT}/favicon-32.png`, [272, 112]);
await icon("public/brand/apple-touch-icon.png", 180, `${OUT}/apple-touch-icon.png`, [272 * (180 / 512) * (512 / 180), 106]);
console.log("ok");
