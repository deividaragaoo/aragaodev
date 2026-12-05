// Gera as capas dos projetos "Sistema para Adegas" e "Sistema para Concessionárias".
// Uso: node scripts/generate-covers.mjs
import sharp from "sharp";

const F = "font-family=\"Inter, 'DejaVu Sans', sans-serif\"";

function dashboard({ bg, panel, line, text, sub, a1, a2, brand, brandSub, nav, kpis, chartTitle, bars, listTitle, rows, side, sideTitle }) {
  const W = 1600, H = 1000;
  const navItems = nav.map((n, i) => {
    const y = 150 + i * 52;
    const active = i === 0;
    return `${active ? `<rect x="22" y="${y - 28}" width="216" height="42" rx="12" fill="${a1}" fill-opacity=".16"/>` : ""}
      <text x="44" y="${y}" ${F} font-size="18" font-weight="${active ? 700 : 500}" fill="${active ? a2 : sub}">${n}</text>`;
  }).join("");
  const kpiCards = kpis.map((k, i) => {
    const x = 290 + i * 320;
    return `<rect x="${x}" y="130" width="296" height="130" rx="20" fill="${panel}" stroke="${line}"/>
      <text x="${x + 24}" y="168" ${F} font-size="14" font-weight="600" letter-spacing="2" fill="${sub}">${k.l}</text>
      <text x="${x + 24}" y="218" ${F} font-size="40" font-weight="800" fill="${text}">${k.v}</text>
      <text x="${x + 24}" y="244" ${F} font-size="15" font-weight="600" fill="${a2}">${k.d}</text>`;
  }).join("");
  const max = Math.max(...bars);
  const barEls = bars.map((b, i) => {
    const h = (b / max) * 250, x = 326 + i * 80, y = 640 - h;
    return `<rect x="${x}" y="${y}" width="52" height="${h}" rx="10" fill="url(#bar)"/>`;
  }).join("");
  const pts = bars.map((b, i) => `${352 + i * 80},${600 - (b / max) * 220 - 10}`).join(" ");
  const rowEls = rows.map((r, i) => {
    const y = 360 + 60 + i * 62;
    return `<line x1="940" x2="1550" y1="${y - 36}" y2="${y - 36}" stroke="${line}"/>
      <text x="962" y="${y}" ${F} font-size="18" font-weight="600" fill="${text}">${r[0]}</text>
      <text x="1250" y="${y}" ${F} font-size="18" fill="${sub}">${r[1]}</text>
      <rect x="1380" y="${y - 22}" width="${r[3] ?? 92}" height="32" rx="16" fill="${a1}" fill-opacity=".16"/>
      <text x="${1380 + (r[3] ?? 92) / 2}" y="${y}" text-anchor="middle" ${F} font-size="15" font-weight="700" fill="${a2}">${r[2]}</text>`;
  }).join("");
  const sideBars = side.map((s, i) => {
    const y = 760 + i * 52;
    return `<text x="962" y="${y}" ${F} font-size="16" fill="${sub}">${s.l}</text>
      <rect x="1130" y="${y - 16}" width="330" height="14" rx="7" fill="${line}"/>
      <rect x="1130" y="${y - 16}" width="${330 * s.p}" height="14" rx="7" fill="url(#bar)"/>
      <text x="1520" y="${y}" text-anchor="end" ${F} font-size="16" font-weight="700" fill="${text}">${s.v}</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a2}"/><stop offset="1" stop-color="${a1}"/></linearGradient>
    <linearGradient id="logo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a2}"/><stop offset="1" stop-color="${a1}"/></linearGradient>
    <radialGradient id="glow" cx=".85" cy=".05" r=".7"><stop offset="0" stop-color="${a1}" stop-opacity=".22"/><stop offset="1" stop-color="${a1}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="${bg}"/><rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect width="260" height="${H}" fill="${panel}"/><line x1="260" x2="260" y1="0" y2="${H}" stroke="${line}"/>
  <rect x="24" y="30" width="48" height="48" rx="14" fill="url(#logo)"/>
  <text x="86" y="52" ${F} font-size="22" font-weight="800" fill="${text}">${brand}</text>
  <text x="86" y="72" ${F} font-size="12" font-weight="600" letter-spacing="3" fill="${sub}">${brandSub}</text>
  ${navItems}
  <text x="290" y="70" ${F} font-size="38" font-weight="800" fill="${text}">${kpis.title}</text>
  <text x="290" y="100" ${F} font-size="17" fill="${sub}">${kpis.subtitle}</text>
  <rect x="1380" y="44" width="170" height="44" rx="22" fill="none" stroke="${a1}" stroke-opacity=".6"/>
  <text x="1465" y="72" text-anchor="middle" ${F} font-size="15" font-weight="700" letter-spacing="2" fill="${a2}">${kpis.badge}</text>
  ${kpiCards}
  <rect x="290" y="290" width="620" height="420" rx="22" fill="${panel}" stroke="${line}"/>
  <text x="318" y="334" ${F} font-size="20" font-weight="700" fill="${text}">${chartTitle}</text>
  <line x1="318" x2="882" y1="640" y2="640" stroke="${line}"/>
  ${barEls}
  <polyline points="${pts}" fill="none" stroke="${text}" stroke-opacity=".75" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <rect x="930" y="290" width="620" height="420" rx="22" fill="${panel}" stroke="${line}"/>
  <text x="962" y="334" ${F} font-size="20" font-weight="700" fill="${text}">${listTitle}</text>
  ${rowEls}
  <rect x="290" y="738" width="1260" height="226" rx="22" fill="${panel}" stroke="${line}"/>
  <text x="318" y="782" ${F} font-size="20" font-weight="700" fill="${text}">${sideTitle[0]}</text>
  <text x="962" y="782" ${F} font-size="20" font-weight="700" fill="${text}">${sideTitle[1]}</text>
  ${side.map((s, i) => `<text x="318" y="${830 + i * 40}" ${F} font-size="17" fill="${sub}">${s.n}</text><text x="600" y="${830 + i * 40}" ${F} font-size="17" font-weight="700" fill="${text}">${s.nv}</text>`).join("")}
  ${sideBars.replace(/y="(\d+)"/g, (m, y) => `y="${+y + 80}"`).replace(/y="(\d+)" width="330"/g, '$&')}
</svg>`;
}

const adegas = dashboard({
  bg: "#0e0c0a", panel: "#181410", line: "rgba(255,255,255,.08)", text: "#fbf4e8", sub: "#a89a82",
  a1: "#a9743a", a2: "#e8c382", brand: "Adega", brandSub: "GESTÃO",
  nav: ["Dashboard", "Estoque", "Vendas", "Pedidos", "Produtos", "Financeiro", "Relatórios"],
  kpis: Object.assign([
    { l: "VENDAS", v: "R$ 86,4 mil", d: "+12% no mês" },
    { l: "PEDIDOS", v: "148", d: "32 em aberto" },
    { l: "ESTOQUE", v: "1.284", d: "unidades ativas" },
    { l: "MARGEM", v: "38%", d: "resultado líquido" },
  ], { title: "Visão da adega", subtitle: "Estoque, vendas, produtos e financeiro em um único ambiente.", badge: "NOVEMBRO" }),
  chartTitle: "Desempenho de vendas", bars: [48, 66, 54, 82, 70, 96, 88],
  listTitle: "Produtos em destaque",
  rows: [["Reserva Tinto 2018", "86 un.", "Ativo"], ["Espumante Brut", "42 un.", "Baixo"], ["Malte 12 anos", "19 un.", "Repor"], ["Branco Seco", "110 un.", "Ativo"], ["Gin Premium", "64 un.", "Ativo"]],
  sideTitle: ["Resumo financeiro", "Estoque por categoria"],
  side: [
    { n: "Receita do mês", nv: "R$ 86.400", l: "Vinhos", v: "46%", p: 0.46 },
    { n: "Custos", nv: "R$ 53.560", l: "Destilados", v: "28%", p: 0.28 },
    { n: "Lucro líquido", nv: "R$ 32.840", l: "Espumantes", v: "18%", p: 0.18 },
  ],
});

const conc = dashboard({
  bg: "#0a0d12", panel: "#10151d", line: "rgba(255,255,255,.08)", text: "#f2f6fb", sub: "#8d9bb0",
  a1: "#3b82c4", a2: "#8cc4f5", brand: "Concessionária", brandSub: "GESTÃO",
  nav: ["Painel", "Veículos", "Estoque", "Leads", "Negociações", "Vendas", "Relatórios"],
  kpis: Object.assign([
    { l: "VENDAS", v: "R$ 1,2 mi", d: "+9% no mês" },
    { l: "VEÍCULOS", v: "86", d: "em estoque" },
    { l: "LEADS", v: "214", d: "37 novos hoje" },
    { l: "CONVERSÃO", v: "18%", d: "negociações fechadas" },
  ], { title: "Visão comercial", subtitle: "Veículos, estoque, leads e negociações em um só painel.", badge: "NOVEMBRO" }),
  chartTitle: "Vendas por semana", bars: [40, 58, 52, 74, 66, 90, 84],
  listTitle: "Veículos em destaque",
  rows: [["SUV Premium 2024", "R$ 189 mil", "Novo"], ["Sedan Executivo", "R$ 142 mil", "Novo", 80], ["Hatch Turbo 2022", "R$ 96 mil", "Semi", 80], ["Picape Diesel 4x4", "R$ 248 mil", "Novo"], ["Esportivo Coupé", "R$ 310 mil", "Raro"]],
  sideTitle: ["Funil de negociações", "Estoque por tipo"],
  side: [
    { n: "Leads qualificados", nv: "128", l: "SUVs", v: "42%", p: 0.42 },
    { n: "Propostas enviadas", nv: "64", l: "Sedãs", v: "31%", p: 0.31 },
    { n: "Vendas fechadas", nv: "39", l: "Picapes", v: "19%", p: 0.19 },
  ],
});

async function out(svg, path) {
  await sharp(Buffer.from(svg)).webp({ quality: 86 }).toFile(path);
  console.log("ok", path);
}
await out(adegas, "public/projects/sistema-adegas/cover.webp");
await out(conc, "public/projects/sistema-concessionarias/cover.webp");

// Miniaturas (ícone) usadas na faixa de projetos do hero
const wine = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8c382"/><stop offset="1" stop-color="#a9743a"/></linearGradient></defs><rect width="256" height="256" rx="56" fill="#16120e"/><g fill="none" stroke="url(#g)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><path d="M92 52h72c0 52-10 86-36 96-26-10-36-44-36-96z"/><path d="M128 148v56M96 206h64"/><path d="M96 92h64" stroke-opacity=".6"/></g></svg>`;
const car = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8cc4f5"/><stop offset="1" stop-color="#3b82c4"/></linearGradient></defs><rect width="256" height="256" rx="56" fill="#0e131a"/><g fill="none" stroke="url(#g)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><path d="M52 158l14-44c3-9 11-14 20-14h84c9 0 17 5 20 14l14 44"/><rect x="44" y="154" width="168" height="40" rx="14"/><path d="M78 124h100" stroke-opacity=".6"/></g><circle cx="86" cy="174" r="8" fill="url(#g)"/><circle cx="170" cy="174" r="8" fill="url(#g)"/></svg>`;
await out(wine, "public/projects/sistema-adegas/icon.webp");
await out(car, "public/projects/sistema-concessionarias/icon.webp");
