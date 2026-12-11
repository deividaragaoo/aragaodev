// Gerador de dashboards (SVG) usado pelos scripts de capas.
const F = "font-family=\"Inter, 'DejaVu Sans', sans-serif\"";

export function dashboard({ bg, panel, line, text, sub, a1, a2, brand, brandSub, nav, kpis, chartTitle, bars, listTitle, rows, side, sideTitle }) {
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

