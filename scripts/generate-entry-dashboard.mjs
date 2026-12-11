// Interface do sistema administrativo AragãoDev exibida no notebook da tela de entrada.
// Uso: node scripts/generate-entry-dashboard.mjs
import sharp from "sharp";
import { dashboard } from "./lib/dashboard.mjs";

const svg = dashboard({
  bg: "#0a0a0a", panel: "#131110", line: "rgba(255,255,255,.08)", text: "#fff6ee", sub: "#a89a8e",
  a1: "#e5560f", a2: "#ff9a4a", brand: "AragãoDev", brandSub: "ADMIN",
  nav: ["Dashboard", "Vendas", "Estoque", "Clientes", "Relatórios", "Financeiro", "Ajustes"],
  kpis: Object.assign([
    { l: "VENDAS", v: "R$ 86.400", d: "+12% no mês" },
    { l: "PEDIDOS", v: "1.284", d: "32 em aberto" },
    { l: "CLIENTES", v: "412", d: "28 novos" },
    { l: "CRESCIMENTO", v: "38%", d: "vs. mês anterior" },
  ], { title: "Visão geral", subtitle: "Vendas, pedidos, clientes e indicadores em tempo real.", badge: "DEZEMBRO" }),
  chartTitle: "Vendas por período", bars: [42, 58, 50, 74, 66, 92, 100],
  listTitle: "Últimos pedidos",
  rows: [["Pedido #4821", "R$ 1.280", "Pago"], ["Pedido #4820", "R$ 640", "Pago"], ["Pedido #4819", "R$ 2.150", "Aberto", 100], ["Pedido #4818", "R$ 390", "Pago"], ["Pedido #4817", "R$ 980", "Pago"]],
  sideTitle: ["Resumo comercial", "Metas do mês"],
  side: [
    { n: "Receita", nv: "R$ 86.400", l: "Vendas", v: "86%", p: 0.86 },
    { n: "Ticket médio", nv: "R$ 412", l: "Clientes", v: "64%", p: 0.64 },
    { n: "Margem", nv: "38%", l: "Entregas", v: "92%", p: 0.92 },
  ],
});
await sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile("public/entry/admin-dashboard.webp");
console.log("ok");
