// Gera as capas dos projetos "Sistema para Adegas" e "Sistema para Concessionárias".
// Uso: node scripts/generate-covers.mjs
import sharp from "sharp";

import { dashboard } from "./lib/dashboard.mjs";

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
