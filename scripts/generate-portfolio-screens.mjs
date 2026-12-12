// Telas padronizadas (16:10) dos projetos, usadas nos mockups de notebook do portfólio.
// Partiu Pizza e Pizzaria Carioca: capturas reais das páginas publicadas (1440x900, topo da home),
//   informadas via CAPS_DIR (arquivos partiu.png e carioca.png).
// Pierre Onassis, Mana Pizzaria e Bruno Toquinho: a partir dos assets existentes em public/projects.
// Uso: CAPS_DIR=/caminho node scripts/generate-portfolio-screens.mjs
import sharp from "sharp";
import { existsSync } from "node:fs";

const W = 1120, H = 700;
const out = (id) => `public/projects/${id}/screen.webp`;
const save = (img, id) => img.webp({ quality: 86 }).toFile(out(id)).then(() => console.log("ok", id));

const caps = process.env.CAPS_DIR;
for (const [id, file] of [["partiu-pizza", "partiu.png"], ["pizzaria-carioca", "carioca.png"]]) {
  if (caps && existsSync(`${caps}/${file}`)) {
    await save(sharp(`${caps}/${file}`).extract({ left: 275, top: 0, width: 880, height: 550 }).resize(W, H), id);
  }
}

// Pierre Onassis — landing existente (logo sobre preto)
await save(sharp("public/projects/pierre-onassis/01-landing.png").resize(W, H, { fit: "cover", position: "centre" }), "pierre-onassis");

// Mana Pizzaria — painel existente, estendido com o mesmo fundo para 16:10
{
  const src = sharp("public/projects/mana-pizzaria/02-admin.jpg");
  const { data } = await sharp("public/projects/mana-pizzaria/02-admin.jpg").extract({ left: 2, top: 470, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true });
  const bg = { r: data[0], g: data[1], b: data[2] };
  const base = await src.extend({ bottom: 640 - 491, background: bg }).toBuffer();
  await save(sharp(base).resize(W, H, { fit: "fill" }), "mana-pizzaria");
}

// Bruno Toquinho — composição a partir da foto e da logo existentes
{
  const WW = 1600, HH = 1000, gold = "#d9b25f";
  const photo = await sharp("public/projects/bruno-toquinho/01-landing.jpg").resize(1000, 1000, { fit: "cover" }).toBuffer();
  const logo = await sharp("public/projects/bruno-toquinho-logo.svg", { density: 300 }).resize(210, 210).png().toBuffer();
  const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="${WW}" height="${HH}">
    <defs><linearGradient id="f" x1="0" x2="1"><stop offset=".3" stop-color="#0a0a0b"/><stop offset=".62" stop-color="#0a0a0b" stop-opacity="0"/></linearGradient></defs>
    <rect x="600" width="1000" height="${HH}" fill="url(#f)"/>
    <rect x="0" y="0" width="${WW}" height="72" fill="#0a0a0b" fill-opacity=".85"/>
    <rect x="140" y="30" width="90" height="10" rx="5" fill="#fff" fill-opacity=".35"/><rect x="260" y="30" width="70" height="10" rx="5" fill="#fff" fill-opacity=".2"/><rect x="360" y="30" width="80" height="10" rx="5" fill="#fff" fill-opacity=".2"/>
    <text x="140" y="560" font-family="Inter, 'DejaVu Sans', sans-serif" font-size="92" font-weight="800" fill="#fff" letter-spacing="-3">Bruno</text>
    <text x="140" y="660" font-family="Inter, 'DejaVu Sans', sans-serif" font-size="92" font-weight="800" fill="#fff" letter-spacing="-3">Toquinho</text>
    <rect x="144" y="700" width="64" height="4" rx="2" fill="${gold}"/>
    <text x="140" y="764" font-family="Inter, 'DejaVu Sans', sans-serif" font-size="30" font-weight="500" fill="${gold}">Compositor e produtor musical</text>
  </svg>`;
  const composed = await sharp({ create: { width: WW, height: HH, channels: 3, background: "#0a0a0b" } })
    .composite([{ input: photo, left: 600, top: 0 }, { input: Buffer.from(overlay) }, { input: logo, left: 140, top: 250 }])
    .png()
    .toBuffer();
  await save(sharp(composed).resize(W, H), "bruno-toquinho");
}
