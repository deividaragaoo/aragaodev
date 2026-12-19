import type { Metadata } from "next";
import Image from "next/image";
import { MotionProvider } from "@/components/providers/MotionProvider";
import {
  Accent, Badge, Body, Button, Card, Character, Container, Display, Divider, Eyebrow, Heading1, Heading2, Heading3,
  Highlight, Label, Lead, Metric, Orbit, Reveal, Section, Small, TextLink,
} from "@/components/ds";

// Página de revisão interna da Etapa 01: fora do índice de busca e do sitemap.
export const metadata: Metadata = {
  title: "Design System",
  robots: { index: false, follow: false },
  alternates: { canonical: "/design-system" },
};

function luminance(hex: string) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

const palette = [
  { group: "Brancos", items: [
    { name: "White", token: "ds-white", hex: "#ffffff" },
    { name: "Paper (off-white)", token: "ds-paper", hex: "#f7f5f1" },
    { name: "Sand", token: "ds-sand", hex: "#efebe4" },
  ] },
  { group: "Laranja", items: [
    { name: "Orange 50", token: "ds-orange-50", hex: "#fff4ea" },
    { name: "Orange 100", token: "ds-orange-100", hex: "#ffe9d6" },
    { name: "Orange 300", token: "ds-orange-300", hex: "#ffb27a" },
    { name: "Orange 400", token: "ds-orange-400", hex: "#ff8a2a" },
    { name: "Orange 500 · vibrante", token: "ds-orange-500", hex: "#ff6a00" },
    { name: "Orange 600 · profundo", token: "ds-orange-600", hex: "#e2520a" },
    { name: "Orange 700 · texto", token: "ds-orange-700", hex: "#b83d06" },
  ] },
  { group: "Grafite e preto suave", items: [
    { name: "Ink (preto suave)", token: "ds-ink", hex: "#0e0e10" },
    { name: "Graphite 900", token: "ds-graphite-900", hex: "#16171a" },
    { name: "Graphite 700", token: "ds-graphite-700", hex: "#2b2d33" },
    { name: "Graphite 600", token: "ds-graphite-600", hex: "#43464f" },
    { name: "Graphite 500", token: "ds-graphite-500", hex: "#6b6f7a" },
    { name: "Graphite 300", token: "ds-graphite-300", hex: "#c9ccd3" },
    { name: "Graphite 100", token: "ds-graphite-100", hex: "#f1f2f4" },
  ] },
];

const pairs = [
  { label: "Texto principal", fg: "#16171a", bg: "#ffffff" },
  { label: "Texto secundário", fg: "#6b6f7a", bg: "#f7f5f1" },
  { label: "Laranja p/ texto pequeno (Orange 700)", fg: "#b83d06", bg: "#f7f5f1" },
  { label: "Laranja profundo (só texto grande)", fg: "#e2520a", bg: "#ffffff" },
  { label: "Laranja vibrante sobre branco (só gráficos/UI)", fg: "#ff6a00", bg: "#ffffff" },
  { label: "Botão primário (Ink sobre Orange 500)", fg: "#0e0e10", bg: "#ff6a00" },
  { label: "Botão escuro (branco sobre Graphite 900)", fg: "#ffffff", bg: "#16171a" },
  { label: "Laranja sobre fundo escuro (Orange 400)", fg: "#ff8a2a", bg: "#16171a" },
];

export default function DesignSystemPage() {
  return (
    <MotionProvider>
      <main className="ds">
        {/* Capa */}
        <Section space="sm" className="overflow-hidden">
          <Orbit className="-right-40 -top-24 h-[34rem] w-[34rem]" />
          <Container>
            <Badge dot>Etapa 01 · Fundação visual</Badge>
            <Display as="h1" className="mt-6 max-w-4xl">
              White &amp; Orange.<br />
              <Accent>Futuristic</Accent> Premium.
            </Display>
            <Lead className="mt-6 max-w-2xl">
              Fundação do redesign da AragãoDev: identidade, tipografia, tokens, componentes-base e o personagem oficial.
              Esta página é de revisão interna (fora do Google e do sitemap) e não faz parte do site público.
            </Lead>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg">Botão primário</Button>
              <Button size="lg" variant="outline">Secundário</Button>
            </div>
          </Container>
        </Section>

        {/* Paleta */}
        <Section tone="white">
          <Container>
            <Eyebrow>01 · Paleta</Eyebrow>
            <Heading2 className="mt-4">O laranja é assinatura, não preenchimento.</Heading2>
            <Body className="mt-3 max-w-2xl">Fundos claros, textos em grafite e laranja só em pontos de atenção: botões, destaques, números e linhas gráficas.</Body>
            <div className="mt-10 space-y-8">
              {palette.map((g) => (
                <div key={g.group}>
                  <Label>{g.group}</Label>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                    {g.items.map((c) => (
                      <div key={c.token} className="overflow-hidden rounded-ds-md border border-black/10 bg-white shadow-ds-xs">
                        <div className="h-20" style={{ background: c.hex }} />
                        <div className="p-3">
                          <p className="text-[13px] font-semibold leading-tight">{c.name}</p>
                          <p className="mt-1 font-mono text-[11px] text-ds-graphite-500">{c.hex}</p>
                          <p className="font-mono text-[10px] text-ds-graphite-400">{c.token}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <Divider className="my-10" />
            <Heading3>Contraste (WCAG)</Heading3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {pairs.map((p) => {
                const r = contrast(p.fg, p.bg);
                const verdict = r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "Somente texto grande/UI" : "Insuficiente";
                return (
                  <div key={p.label} className="flex items-center gap-4 rounded-ds-md border border-black/10 p-3" style={{ background: p.bg }}>
                    <span className="text-2xl font-bold" style={{ color: p.fg }}>Aa</span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold" style={{ color: p.fg }}>{p.label}</p>
                      <p className="font-mono text-[11px]" style={{ color: p.fg }}>{r.toFixed(2)}:1 · {verdict}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Container>
        </Section>

        {/* Tipografia */}
        <Section>
          <Container>
            <Eyebrow>02 · Tipografia</Eyebrow>
            <Heading2 className="mt-4">Três vozes, nenhuma fonte nova.</Heading2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <Card><Label>Display · títulos</Label><p className="mt-2 font-display text-4xl font-extrabold tracking-tight">Manrope</p><Small className="mt-2">Títulos, botões e números (700–800).</Small></Card>
              <Card><Label>Texto · interface</Label><p className="mt-2 text-4xl font-semibold tracking-tight">Geist</p><Small className="mt-2">Parágrafos, listas, formulários (400–600).</Small></Card>
              <Card><Label>Etiquetas · indicadores</Label><p className="mt-2 font-mono text-3xl tracking-tight">Geist Mono</p><Small className="mt-2">Eyebrows, badges e rótulos em caixa-alta.</Small></Card>
            </div>
            <div className="mt-10 divide-y divide-black/10 rounded-ds-lg border border-black/10 bg-white">
              {[
                ["Display", <Display key="a" as="p">Produtos digitais</Display>, "clamp 2,6–5,75 rem · 800 · −0,045em"],
                ["H1", <Heading1 key="b" as="p">Título principal</Heading1>, "clamp 2,2–4 rem · 800"],
                ["H2", <Heading2 key="c" as="p">Título de seção</Heading2>, "clamp 1,75–3 rem · 700"],
                ["H3", <Heading3 key="d" as="p">Subtítulo de card</Heading3>, "clamp 1,25–1,75 rem · 700"],
                ["Lead", <Lead key="e">Parágrafo de abertura, com mais respiro e leitura confortável.</Lead>, "1,06–1,31 rem · Geist"],
                ["Body", <Body key="f">Texto corrido para descrições, com altura de linha de 1,65.</Body>, "1 rem · Geist"],
                ["Small", <Small key="g">Apoio, legendas e notas.</Small>, "0,875 rem · Geist"],
                ["Eyebrow", <Eyebrow key="h">Etiqueta de seção</Eyebrow>, "0,75 rem · Geist Mono · +0,2em"],
                ["Métrica", <Metric key="i">24/7</Metric>, "clamp 2,25–3,5 rem · Manrope 800"],
              ].map(([name, node, spec]) => (
                <div key={name as string} className="grid items-center gap-2 p-5 md:grid-cols-[8rem_1fr_16rem]">
                  <Label>{name}</Label>
                  <div className="min-w-0">{node}</div>
                  <p className="font-mono text-[11px] text-ds-graphite-500">{spec}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* Componentes */}
        <Section tone="white">
          <Container>
            <Eyebrow>03 · Componentes-base</Eyebrow>
            <Heading2 className="mt-4">Botões, links, badges e cards.</Heading2>
            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <Card>
                <Label>Botões</Label>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Button>Primário</Button>
                  <Button variant="dark">Escuro</Button>
                  <Button variant="outline">Contorno</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button disabled>Desabilitado</Button>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Button size="sm">Pequeno</Button>
                  <Button size="md">Médio</Button>
                  <Button size="lg">Grande</Button>
                  <Button href="https://argopdv.com.br" variant="outline">Link externo ↗</Button>
                </div>
                <Small className="mt-4">Estados: hover (elevação e brilho), foco por teclado (anel laranja), active, desabilitado.</Small>
              </Card>
              <Card>
                <Label>Links e badges</Label>
                <p className="mt-4 text-[15px] text-ds-graphite-600">
                  Texto com <TextLink href="/">link de texto</TextLink> e com <Highlight>destaque marcado</Highlight> em uma palavra.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge dot>Novo</Badge>
                  <Badge variant="neutral">Neutro</Badge>
                  <Badge variant="outline">Contorno</Badge>
                  <Badge variant="dark">Escuro</Badge>
                </div>
                <Divider />
                <Divider variant="gradient" />
              </Card>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card interactive><Label>default · interativo</Label><Heading3 as="p" className="mt-3">Card padrão</Heading3><Small className="mt-2">Branco, borda fina e sombra suave. Eleva no hover.</Small></Card>
              <Card variant="soft"><Label>soft</Label><Heading3 as="p" className="mt-3">Card suave</Heading3><Small className="mt-2">Superfície sand, sem sombra.</Small></Card>
              <Card variant="glow"><Label>glow</Label><Heading3 as="p" className="mt-3">Card destaque</Heading3><Small className="mt-2">Borda em gradiente laranja.</Small></Card>
              <Card variant="dark"><Label className="!text-ds-graphite-300">dark</Label><Heading3 as="p" className="mt-3">Card escuro</Heading3><p className="ds-small mt-2">Momento cinematográfico.</p></Card>
            </div>
          </Container>
        </Section>

        {/* Personagem */}
        <Section>
          <Container>
            <Eyebrow>04 · Personagem oficial</Eyebrow>
            <Heading2 className="mt-4">Mesmo personagem, enquadramentos diferentes.</Heading2>
            <Body className="mt-3 max-w-2xl">
              Arquivo de referência preservado sem alterações: <code className="font-mono text-[13px]">public/brand/character/aragaodev-character.original.webp</code> (1024×1536, fundo transparente).
              Os enquadramentos são recortes proporcionais, sem deformação; no celular o componente troca automaticamente para o busto.
            </Body>
            <div className="mt-10 grid items-end gap-6 md:grid-cols-3">
              <div className="relative overflow-hidden rounded-ds-xl bg-white p-6 shadow-ds-md">
                <Label>Claro · corpo inteiro</Label>
                <Character desktop="full" mobile="full" glow className="mx-auto mt-4 max-w-[260px]" />
              </div>
              <div className="relative overflow-hidden rounded-ds-xl bg-ds-orange-50 p-6">
                <Label>Laranja suave · busto</Label>
                <Character desktop="bust" mobile="bust" glow className="mx-auto mt-4 max-w-[340px]" />
              </div>
              <div className="ds-tone-dark relative overflow-hidden rounded-ds-xl p-6" style={{ background: "var(--ds-grad-dark)" }}>
                <div className="ds-glow-bg" />
                <Label>Escuro · corpo inteiro</Label>
                <Character desktop="full" mobile="full" className="relative mx-auto mt-4 max-w-[260px]" />
              </div>
            </div>
            <div className="mt-6 grid items-center gap-6 rounded-ds-xl border border-black/10 bg-white p-6 md:grid-cols-[1fr_1.2fr]">
              <div>
                <Label>Uso padrão (responsivo)</Label>
                <Heading3 as="p" className="mt-3">Corpo inteiro a partir de 768 px, busto no celular.</Heading3>
                <Small className="mt-2">É o comportamento do componente <code className="font-mono">&lt;Character glow /&gt;</code> sem configuração. Redimensione a janela para ver a troca.</Small>
              </div>
              <Character glow className="mx-auto w-full max-w-[420px] md:max-w-[300px]" />
            </div>
            <Divider className="my-10" />
            <Heading3>Logomarca</Heading3>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              <div className="flex items-center justify-center rounded-ds-lg border border-black/10 bg-ds-paper p-10">
                <Image src="/brand/aragaodev-logo-on-light.png" alt="Logomarca AragãoDev para fundos claros" width={508} height={120} className="h-14 w-auto" />
              </div>
              <div className="flex items-center justify-center rounded-ds-lg bg-ds-graphite-900 p-10">
                <Image src="/brand/aragaodev-logo.png" alt="Logomarca AragãoDev para fundos escuros" width={508} height={120} className="h-14 w-auto" />
              </div>
            </div>
            <Small className="mt-3">
              A versão para fundo claro é um recolorido da original (wordmark branco → grafite), mantendo símbolo, geometria e proporções. Aguarda sua aprovação; a original não foi alterada.
            </Small>
          </Container>
        </Section>

        {/* Movimento */}
        <Section tone="dark" className="overflow-hidden">
          <div className="ds-glow-bg" />
          <Container className="relative">
            <Eyebrow>05 · Preparação para animações</Eyebrow>
            <Heading2 className="mt-4">Entrada por rolagem, uma vez, só transform e opacity.</Heading2>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {["Reveal · up", "Reveal · atraso 0,1 s", "Reveal · atraso 0,2 s"].map((t, i) => (
                <Reveal key={t} delay={i * 0.1}>
                  <Card variant="dark"><Label>{t}</Label><Heading3 as="p" className="mt-3">Elemento animado</Heading3></Card>
                </Reveal>
              ))}
            </div>
            <Small className="mt-6 !text-ds-graphite-300">Tokens em src/lib/motion.ts · framer-motion já instalado (LazyMotion) · prefers-reduced-motion respeitado.</Small>
          </Container>
        </Section>
      </main>
    </MotionProvider>
  );
}
