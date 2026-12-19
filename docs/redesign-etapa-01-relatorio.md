# Redesign Oficial — Etapa 01: Fundação visual, identidade e personagem

Status: **NÃO publicado em produção** (aguardando aprovação). Branch: `claude/elegant-euler-6pz6lf`.

## Arquivos analisados
`src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/components/**` (Hero, EntryGate, portfólio, footer, banners),
`src/lib/site.ts`, `next.config.ts`, `public/brand/*`, `public/aragaodev-logo.png`, `public/seasonal/christmas/*`, `public/projects/*`.

## Personagem identificado
Imagem oficial enviada (WebP 1024×1536, fundo transparente). Preservada sem alteração em
`public/brand/character/aragaodev-character.original.webp`. Variantes só por recorte/escala:
`-full.webp`, `-full-640.webp`, `-bust.webp` (recorte cabeça→cintura).

## Logo identificado
`public/brand/aragaodev-logo.png` (508×120, wordmark branco), `public/aragaodev-logo.png`, `public/seasonal/christmas/aragaodev-logo-natal.png`,
ícones `icon-512.png` e `apple-touch-icon.png`. Originais intactos. Criada versão derivada para fundo claro
(`aragaodev-logo-on-light.png`, só recolor do wordmark; **precisa da sua aprovação**).
Não existe arquivo com a assinatura "Soluções Digitais"; hoje é texto na tela de entrada.

## Paleta e tipografia
Ver `docs/design-system.md` (laranja #ff6a00, off-white #f7f5f1, grafite #16171a, contrastes WCAG calculados).
Fontes: Manrope (display), Geist (texto), Geist Mono (rótulos) — nenhuma fonte nova.

## Componentes criados
`src/components/ds/`: Button, TextLink, Card, Badge, Container, Section, Divider, Typography (Display, Heading1-3, Lead, Body,
Small, Eyebrow, Label, Metric, Highlight, Accent), Orbit, Character, Reveal. Motion tokens em `src/lib/motion.ts`.

## Arquivos alterados/criados
- Alterado: `src/app/globals.css` (apenas 1 `@import`).
- Novos: `src/styles/design-system.css`, `src/lib/motion.ts`, `src/components/ds/*`, `src/app/design-system/page.tsx`,
  `public/brand/character/*`, `public/brand/aragaodev-logo-on-light.png`, `docs/*`.

## Testes executados
- `tsc --noEmit`: OK. `next build`: OK (rota `/design-system` listada).
- ESLint nos arquivos novos: limpo (erros antigos em outros arquivos permanecem, não tocados).
- Playwright (1440/1180/820/390 px) em `/design-system`: 0 imagens quebradas, sem scroll horizontal, 0 erros de console, `noindex`.
- Mobile: componente `Character` troca para o busto abaixo de 768 px (verificado visualmente).
- Site atual vs. produção (1440 e 390 px): visualmente idêntico; diferença de 0,005% / 0,03% dos pixels, só animação dos cards flutuantes do hero.
- Fluxos preservados (gate, contato, links ARGO PDV, 6 cards): OK em desktop e mobile.

## Pendências / decisões suas
1. Aprovar fundação (paleta, tipografia, componentes).
2. Aprovar a logo derivada para fundo claro.
3. A página `/design-system` é interna (noindex); deve ser removida/protegida antes de ir à produção.
4. Hero, portfólio e demais seções **não** foram refeitos (Etapa 02).
