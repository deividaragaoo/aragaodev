// Gera a imagem de compartilhamento (Open Graph / Twitter) 1200x630.
import sharp from "sharp";
const W = 1200, H = 630;
const logo = await sharp("public/brand/aragaodev-logo.png").resize({ width: 380 }).png().toBuffer();
const screen = await sharp("public/projects/argo-pdv/screen.webp")
  .resize(560, 350).composite([{ input: Buffer.from(`<svg width="560" height="350"><rect width="560" height="350" rx="18" fill="#fff"/></svg>`), blend: "dest-in" }]).png().toBuffer();
const F = `font-family="Inter, 'DejaVu Sans', sans-serif"`;
const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs><radialGradient id="a" cx=".12" cy="1.05" r=".7"><stop offset="0" stop-color="#ff6a00" stop-opacity=".55"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></radialGradient>
<radialGradient id="b" cx="1" cy="0" r=".6"><stop offset="0" stop-color="#ff6a00" stop-opacity=".3"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="#070606"/><rect width="${W}" height="${H}" fill="url(#a)"/><rect width="${W}" height="${H}" fill="url(#b)"/>
<rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="26" fill="none" stroke="#ff7a18" stroke-opacity=".55" stroke-width="3"/>
<text x="70" y="268" ${F} font-size="52" font-weight="800" fill="#fff">Sites, sistemas</text>
<text x="70" y="332" ${F} font-size="52" font-weight="800" fill="#fff">e <tspan fill="#ff7a18">soluções digitais</tspan></text>
<text x="70" y="400" ${F} font-size="26" fill="#c9c9cf">Feira de Santana · Bahia · Brasil</text>
<text x="70" y="540" ${F} font-size="26" font-weight="600" fill="#ff7a18">www.aragaodev.com</text>
<rect x="598" y="140" width="566" height="356" rx="22" fill="#0b0a09" stroke="#ff7a18" stroke-opacity=".5" stroke-width="2"/>
</svg>`);
await sharp(bg).composite([
  { input: logo, left: 70, top: 78 },
  { input: screen, left: 601, top: 143 },
]).png({ compressionLevel: 9 }).toFile("src/app/opengraph-image.png");
await sharp("src/app/opengraph-image.png").toFile("src/app/twitter-image.png");
console.log("ok");
