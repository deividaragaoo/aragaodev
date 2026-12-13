// Gera os recursos do ARGO PDV: logomarca (a partir do arquivo original) e tela do dashboard.
// Uso: ARGO_LOGO=/caminho/logo-original.png node scripts/generate-argo-pdv.mjs
import sharp from "sharp";
import fs from "node:fs";

const SRC = process.env.ARGO_LOGO;
if (!SRC) throw new Error("Defina ARGO_LOGO com o caminho do arquivo original da logomarca.");
const OUT = "public/projects/argo-pdv";
fs.mkdirSync(OUT, { recursive: true });

// 1) Logomarca original: apenas remove o fundo claro dos cantos (máscara arredondada). Símbolo intacto.
const R = 236;
const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080"><rect x="1.5" y="1.5" width="1077" height="1077" rx="${R}" fill="#fff"/></svg>`);
const logo = await sharp(SRC).resize(1080, 1080).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
await sharp(logo).resize(512, 512).webp({ quality: 92, alphaQuality: 100 }).toFile(`${OUT}/logo.webp`);
const logoB64 = (await sharp(logo).resize(256, 256).png().toBuffer()).toString("base64");

// 2) Tela do dashboard (representação da interface, conforme o banner oficial)
const F = `font-family="Inter, 'DejaVu Sans', sans-serif"`;
const W = 1600, H = 1000;
const O1 = "#ff6a00", O2 = "#ff9a3c", TXT = "#f4f4f5", SUB = "#8c8c93", PANEL = "#17171a", LINE = "#2a2a2f";
const nav = ["Dashboard", "Vendas", "Produtos", "Estoque", "Clientes", "Pedidos", "Financeiro", "Relatórios", "Configurações"];
const navEls = nav.map((n, i) => {
  const y = 200 + i * 62;
  return `${i === 0 ? `<rect x="24" y="${y - 34}" width="238" height="52" rx="12" fill="url(#act)"/>` : ""}
  <rect x="46" y="${y - 16}" width="22" height="22" rx="6" fill="none" stroke="${i === 0 ? "#fff" : SUB}" stroke-width="2.4"/>
  <text x="86" y="${y + 2}" ${F} font-size="21" font-weight="${i === 0 ? 700 : 500}" fill="${i === 0 ? "#fff" : "#b4b4bb"}">${n}</text>`;
}).join("");
const kpis = [
  { l: "Vendas (hoje)", v: "R$ 12.480,00", d: "+18,2%" },
  { l: "Pedidos", v: "256", d: "+12,5%" },
  { l: "Ticket médio", v: "R$ 48,75", d: "+7,4%" },
];
const kw = [420, 380, 394];
let kx = 316;
const kpiEls = kpis.map((k, i) => {
  const x = kx; kx += kw[i] + 20;
  return `<rect x="${x}" y="150" width="${kw[i]}" height="150" rx="20" fill="${PANEL}" stroke="${LINE}"/>
  <text x="${x + 26}" y="192" ${F} font-size="20" font-weight="700" fill="${TXT}">${k.l}</text>
  <text x="${x + 26}" y="250" ${F} font-size="46" font-weight="800" fill="${TXT}">${k.v}</text>
  <text x="${x + 26}" y="284" ${F} font-size="19" font-weight="700" fill="${O2}">${k.d}</text>`;
}).join("");
const bars = [34, 52, 44, 70, 58, 84, 76, 100, 92, 118].map((b) => b);
const bmax = Math.max(...bars);
const barEls = bars.map((b, i) => {
  const h = (b / bmax) * 380, x = 350 + i * 55, y = 880 - h;
  return `<rect x="${x}" y="${y}" width="38" height="${h}" rx="7" fill="url(#bar)"/>`;
}).join("");
const grid = [0, 1, 2, 3].map((i) => `<line x1="330" x2="880" y1="${520 + i * 90}" y2="${520 + i * 90}" stroke="${LINE}" stroke-dasharray="2 8"/>`).join("");
const flow = [["Dinheiro", 0.62], ["Cartão", 0.8], ["PIX", 0.45], ["Outros", 0.3]];
const flowEls = flow.map((f, i) => {
  const y = 730 + i * 52;
  return `<text x="962" y="${y}" ${F} font-size="18" fill="#b4b4bb">${f[0]}</text>
  <rect x="1090" y="${y - 12}" width="380" height="10" rx="5" fill="${LINE}"/>
  <rect x="1090" y="${y - 12}" width="${380 * f[1]}" height="10" rx="5" fill="url(#bar2)"/>`;
}).join("");
const circ = 2 * Math.PI * 62;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
  <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${O2}"/><stop offset="1" stop-color="${O1}"/></linearGradient>
  <linearGradient id="bar2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${O1}"/><stop offset="1" stop-color="${O2}"/></linearGradient>
  <linearGradient id="act" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8590a"/><stop offset="1" stop-color="#ff8a2a"/></linearGradient>
  <radialGradient id="glow" cx=".9" cy=".02" r=".7"><stop offset="0" stop-color="${O1}" stop-opacity=".16"/><stop offset="1" stop-color="${O1}" stop-opacity="0"/></radialGradient>
</defs>
<rect width="${W}" height="${H}" fill="#0c0c0e"/><rect width="${W}" height="${H}" fill="url(#glow)"/>
<rect width="290" height="${H}" fill="#121214"/><line x1="290" x2="290" y1="0" y2="${H}" stroke="${LINE}"/>
<image href="data:image/png;base64,${logoB64}" x="26" y="34" width="54" height="54"/>
<text x="94" y="72" ${F} font-size="26" font-weight="800" fill="${TXT}">ARGO PDV</text>
${navEls}
<text x="316" y="76" ${F} font-size="42" font-weight="800" fill="${TXT}">Visão Geral</text>
<text x="316" y="112" ${F} font-size="19" fill="${SUB}">Acompanhe as principais informações do seu negócio em tempo real.</text>
${kpiEls}
<rect x="316" y="330" width="590" height="610" rx="22" fill="${PANEL}" stroke="${LINE}"/>
<text x="346" y="382" ${F} font-size="24" font-weight="700" fill="${TXT}">Desempenho de vendas</text>
${grid}${barEls}
<rect x="930" y="330" width="620" height="260" rx="22" fill="${PANEL}" stroke="${LINE}"/>
<text x="962" y="382" ${F} font-size="24" font-weight="700" fill="${TXT}">Produtos em estoque</text>
<g transform="translate(1110 480)"><circle r="62" fill="none" stroke="${LINE}" stroke-width="18"/>
<circle r="62" fill="none" stroke="url(#bar2)" stroke-width="18" stroke-linecap="round" stroke-dasharray="${circ * 0.92} ${circ}" transform="rotate(-90)"/></g>
<text x="1214" y="488" ${F} font-size="44" font-weight="800" fill="${TXT}">92%</text>
<text x="1214" y="520" ${F} font-size="19" fill="${SUB}">Estoque saudável</text>
<rect x="930" y="614" width="620" height="326" rx="22" fill="${PANEL}" stroke="${LINE}"/>
<text x="962" y="666" ${F} font-size="24" font-weight="700" fill="${TXT}">Fluxo de vendas</text>
${flowEls}
</svg>`;
await sharp(Buffer.from(svg)).webp({ quality: 90 }).toFile(`${OUT}/screen.webp`);
console.log("ok");
