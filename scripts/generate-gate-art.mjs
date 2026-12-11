// Gera os elementos gráficos da tela de entrada (SVG, leves e escaláveis).
// Natal -> public/seasonal/christmas/gate/*   |  Núcleo -> public/entry/*
// Uso: node scripts/generate-gate-art.mjs
import { writeFileSync } from "node:fs";

function prng(seed) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n) => Math.round(n * 10) / 10;
const bez = (P, t) => {
  const u = 1 - t;
  const x = u*u*u*P[0][0] + 3*u*u*t*P[1][0] + 3*u*t*t*P[2][0] + t*t*t*P[3][0];
  const y = u*u*u*P[0][1] + 3*u*u*t*P[1][1] + 3*u*t*t*P[2][1] + t*t*t*P[3][1];
  const dx = 3*u*u*(P[1][0]-P[0][0]) + 6*u*t*(P[2][0]-P[1][0]) + 3*t*t*(P[3][0]-P[2][0]);
  const dy = 3*u*u*(P[1][1]-P[0][1]) + 6*u*t*(P[2][1]-P[1][1]) + 3*t*t*(P[3][1]-P[2][1]);
  return { x, y, a: Math.atan2(dy, dx) };
};

/* ---------- Ornamento (esfera metálica laranja com glitter) ---------- */
function ornament(cx, cy, r, id, stringTop) {
  return `
  <line x1="${f(cx)}" y1="${f(stringTop)}" x2="${f(cx)}" y2="${f(cy - r - r * 0.28)}" stroke="#d9a441" stroke-opacity=".85" stroke-width="1.6"/>
  <circle cx="${f(cx)}" cy="${f(cy - r - r * 0.3)}" r="${f(r * 0.1)}" fill="none" stroke="#e8b95a" stroke-width="1.6"/>
  <rect x="${f(cx - r * 0.2)}" y="${f(cy - r - r * 0.2)}" width="${f(r * 0.4)}" height="${f(r * 0.26)}" rx="${f(r * 0.05)}" fill="url(#gold)"/>
  <circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="url(#orb${id})"/>
  <circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="#fff" filter="url(#glit)" opacity=".85"/>
  <circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r - 0.8)}" fill="none" stroke="#ffb066" stroke-opacity=".5" stroke-width="1.6"/>
  <ellipse cx="${f(cx - r * 0.3)}" cy="${f(cy - r * 0.38)}" rx="${f(r * 0.3)}" ry="${f(r * 0.17)}" fill="#fff" opacity=".4" transform="rotate(-30 ${f(cx - r * 0.3)} ${f(cy - r * 0.38)})"/>`;
}
const orbGrad = (id) => `<radialGradient id="orb${id}" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#ffd9a6"/><stop offset=".22" stop-color="#ff9a3c"/><stop offset=".6" stop-color="#b8480f"/><stop offset="1" stop-color="#3d1505"/></radialGradient>`;
const commonDefs = `
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe3a0"/><stop offset=".5" stop-color="#d4a23a"/><stop offset="1" stop-color="#8a5f14"/></linearGradient>
<filter id="glit" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .86  0 0 0 0 .6  0 0 0 11 -6.6"/><feComposite in2="SourceAlpha" operator="in"/></filter>`;

/* ---------- Pinheiro + ornamentos (canto superior esquerdo) ---------- */
function leftDecor() {
  const rnd = prng(11);
  const W = 640, H = 600;
  const stem = [[-40, 30], [170, 50], [300, 150], [590, 310]];
  const cols = ["#06190f", "#0a2a1b", "#10402a", "#17593a", "#1f7048"];
  const buckets = cols.map(() => []);
  const warm = [];
  const needles = (px, py, ang, len, count, spread, back) => {
    for (let i = 0; i < count; i++) {
      const side = i % 2 ? 1 : -1;
      const a = ang + side * (0.45 + rnd() * 0.85) * (spread / 1.2);
      const l = len * (0.55 + rnd() * 0.6);
      const t0 = i / count;
      const bx = px + Math.cos(ang) * len * t0 * 0.9, by = py + Math.sin(ang) * len * t0 * 0.9;
      const ex = bx + Math.cos(a) * l * 0.55, ey = by + Math.sin(a) * l * 0.55;
      const ci = Math.min(4, Math.floor((back ? rnd() * 2.4 : 1.4 + rnd() * 3.4)));
      buckets[ci].push(`M${f(bx)} ${f(by)}L${f(ex)} ${f(ey)}`);
      if (Math.cos(a) > 0.2 && Math.sin(a) < 0.5 && rnd() > 0.7) warm.push(`M${f(ex - Math.cos(a) * 5)} ${f(ey - Math.sin(a) * 5)}L${f(ex)} ${f(ey)}`);
    }
  };
  // ramos secundários (fundo), depois principal
  for (let t = 0.08; t < 0.95; t += 0.075) {
    const p = bez(stem, t);
    for (const s of [-1, 1]) {
      const ang = p.a + s * (0.95 + rnd() * 0.3);
      const len = (150 - t * 80) * (0.7 + rnd() * 0.5);
      needles(p.x, p.y, ang, len, 26, 1.3, true);
    }
  }
  for (let t = 0; t <= 1; t += 0.012) {
    const p = bez(stem, t);
    needles(p.x, p.y, p.a, 70 - t * 25, 6, 1.5, false);
  }
  const strokes = buckets.map((b, i) => `<path d="${b.join("")}" stroke="${cols[i]}" stroke-width="${f(2.6 + i * 0.12)}" stroke-linecap="round" fill="none"/>`).join("");
  const warmPath = `<path d="${warm.join("")}" stroke="#d9823a" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round" fill="none"/>`;
  const stemPath = `<path d="M${stem[0]} C${stem[1]} ${stem[2]} ${stem[3]}" stroke="#2a1608" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  // luzes quentes
  let lights = "";
  for (const t of [0.14, 0.27, 0.42, 0.58, 0.74, 0.88]) {
    const p = bez(stem, t);
    const x = p.x + Math.cos(p.a + 1.6) * (14 + rnd() * 18), y = p.y + Math.sin(p.a + 1.6) * (14 + rnd() * 18);
    lights += `<circle cx="${f(x)}" cy="${f(y)}" r="14" fill="url(#lg)"/><circle cx="${f(x)}" cy="${f(y)}" r="2.6" fill="#fff3d0"/>`;
  }
  const A = bez(stem, 0.3), B = bez(stem, 0.52);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>${commonDefs}${orbGrad("A")}${orbGrad("B")}<radialGradient id="lg"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".9"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient></defs>
${stemPath}${strokes}${warmPath}${lights}
${ornament(A.x + 8, A.y + 160, 66, "A", A.y)}
${ornament(B.x + 12, B.y + 90, 46, "B", B.y)}
</svg>`;
}

/* ---------- Presente (cubo escuro com fita laranja e laço) ---------- */
function gift(seed, rot) {
  const W = 400, H = 380;
  const rib = `url(#rib)`;
  const band = (pts) => `<polygon points="${pts}" fill="${rib}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
<linearGradient id="rib" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb066"/><stop offset=".45" stop-color="#ee6a1a"/><stop offset="1" stop-color="#8f2e05"/></linearGradient>
<linearGradient id="top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a4a52"/><stop offset="1" stop-color="#202024"/></linearGradient>
<linearGradient id="lf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2b30"/><stop offset="1" stop-color="#0c0c0e"/></linearGradient>
<linearGradient id="rf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2a30"/><stop offset="1" stop-color="#101013"/></linearGradient>
<radialGradient id="bowg" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#ffc58a"/><stop offset=".5" stop-color="#ee6a1a"/><stop offset="1" stop-color="#7a2603"/></radialGradient>
</defs>
<g transform="rotate(${rot} 200 200)">
<polygon points="60,110 200,170 200,340 60,270" fill="url(#lf)"/>
<polygon points="200,170 340,110 340,270 200,340" fill="url(#rf)"/>
<polygon points="200,50 340,110 200,170 60,110" fill="url(#top)"/>
<polyline points="60,110 200,170 340,110" fill="none" stroke="#ff9a4a" stroke-opacity=".55" stroke-width="1.4"/>
<polyline points="200,170 200,340" fill="none" stroke="#ff7a18" stroke-opacity=".3" stroke-width="1.4"/><polyline points="340,110 340,270 200,340" fill="none" stroke="#ff7a18" stroke-opacity=".35" stroke-width="1.4"/>
${band("120,81 150,94 150,300 120,287")}
${band("250,94 280,81 280,287 250,300")}
${band("186,56 214,56 144,136 116,116")}
${band("214,164 186,164 256,84 284,104")}
<g transform="translate(200 106)">
<path d="M0 0C-70-62-120-20-80 20C-50 46-14 22 0 0Z" fill="url(#bowg)"/>
<path d="M0 0C70-62 120-20 80 20C50 46 14 22 0 0Z" fill="url(#bowg)"/>
<path d="M-66-18C-48-34-30-22-16-6" stroke="#ffd9a6" stroke-opacity=".55" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M66-18C48-34 30-22 16-6" stroke="#ffd9a6" stroke-opacity=".55" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M-6 6L-34 52L-14 46L-4 62Z" fill="url(#bowg)"/><path d="M6 6L34 52L14 46L4 62Z" fill="url(#bowg)"/>
<ellipse cx="0" cy="2" rx="17" ry="14" fill="url(#bowg)"/><ellipse cx="-4" cy="-3" rx="7" ry="4" fill="#fff" opacity=".35"/>
</g></g></svg>`;
}

/* ---------- Gorro de Papai Noel ---------- */
function hat() {
  const rnd = prng(5);
  let fur = "";
  for (let i = 0; i < 15; i++) fur += `<circle cx="${f(18 + i * 11.4 + rnd() * 3)}" cy="${f(150 + rnd() * 6 - 3)}" r="${f(12 + rnd() * 3)}" fill="url(#fur)"/>`;
  let pom = "";
  for (let i = 0; i < 12; i++) pom += `<circle cx="${f(212 + Math.cos(i) * 8 + rnd() * 3)}" cy="${f(118 + Math.sin(i * 1.7) * 8 + rnd() * 3)}" r="${f(11 + rnd() * 3)}" fill="url(#fur)"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="190" viewBox="0 0 260 190">
<defs>
<linearGradient id="red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4a4a"/><stop offset=".55" stop-color="#d4122d"/><stop offset="1" stop-color="#7d0014"/></linearGradient>
<radialGradient id="fur" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#ece8ee"/><stop offset="1" stop-color="#b9b4c0"/></radialGradient>
</defs>
<path d="M22 150C20 70 84 14 150 22C186 27 206 60 218 108C196 104 188 124 184 150Z" fill="url(#red)"/>
<path d="M60 140C58 90 96 46 140 38" stroke="#ff8a90" stroke-opacity=".55" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M150 22C186 27 206 60 218 108C204 110 196 104 190 96C176 60 160 40 150 22Z" fill="#6e000f" opacity=".35"/>
${fur}${pom}</svg>`;
}

/* ---------- Balão de conversa 3D (vidro + metal) sobre base luminosa ---------- */
function chat() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="420" viewBox="0 0 460 420">
<defs>
<linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".24"/><stop offset=".5" stop-color="#ff9a4a" stop-opacity=".12"/><stop offset="1" stop-color="#ff5b1f" stop-opacity=".22"/></linearGradient>
<linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe0bd"/><stop offset=".45" stop-color="#ff8a2a"/><stop offset="1" stop-color="#b83c07"/></linearGradient>
<radialGradient id="dot" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#ffd2a0"/><stop offset="1" stop-color="#e8741f"/></radialGradient>
<linearGradient id="slab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a2e"/><stop offset="1" stop-color="#09090a"/></linearGradient>
<radialGradient id="pool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff7a18" stop-opacity=".75"/><stop offset="1" stop-color="#ff7a18" stop-opacity="0"/></radialGradient>
<filter id="blur"><feGaussianBlur stdDeviation="7"/></filter>
</defs>
<ellipse cx="230" cy="336" rx="205" ry="48" fill="url(#pool)"/>
<ellipse cx="230" cy="352" rx="176" ry="34" fill="url(#slab)"/>
<ellipse cx="230" cy="338" rx="176" ry="34" fill="#111114"/>
<ellipse cx="230" cy="334" rx="168" ry="30" fill="url(#slab)" stroke="#ff7a18" stroke-width="3" stroke-opacity=".95"/>
<ellipse cx="230" cy="334" rx="168" ry="30" fill="none" stroke="#ff9a4a" stroke-width="8" stroke-opacity=".35" filter="url(#blur)"/>
<ellipse cx="230" cy="326" rx="120" ry="17" fill="none" stroke="#ff7a18" stroke-opacity=".45"/>
<g>
<path d="M104 88C104 62 124 46 150 46H318C344 46 364 62 364 88V206C364 232 344 248 318 248H210L150 296L160 248H150C124 248 104 232 104 206Z" fill="none" stroke="#ff5b1f" stroke-width="10" stroke-opacity=".55" filter="url(#blur)"/>
<path d="M104 88C104 62 124 46 150 46H318C344 46 364 62 364 88V206C364 232 344 248 318 248H210L150 296L160 248H150C124 248 104 232 104 206Z" fill="url(#glass)" stroke="url(#rim)" stroke-width="7" stroke-linejoin="round"/>
<path d="M118 92C118 72 132 60 152 60H316" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>
<path d="M350 100V200" fill="none" stroke="#ffb066" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>
<circle cx="176" cy="148" r="22" fill="url(#dot)"/><circle cx="234" cy="148" r="22" fill="url(#dot)"/><circle cx="292" cy="148" r="22" fill="url(#dot)"/>
</g></svg>`;
}

writeFileSync("public/seasonal/christmas/gate/left-decor.svg", leftDecor());
writeFileSync("public/seasonal/christmas/gate/gift-right.svg", gift(3, 8));
writeFileSync("public/seasonal/christmas/gate/gift-left.svg", gift(9, -10));
writeFileSync("public/seasonal/christmas/gate/hat.svg", hat());
writeFileSync("public/entry/chat-3d.svg", chat());
console.log("ok");
