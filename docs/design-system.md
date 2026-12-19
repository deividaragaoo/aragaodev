# AragãoDev — Design System "White & Orange · Futuristic Premium"

Fundação da Etapa 01 do redesign. **Tudo é aditivo**: tokens com prefixo `ds` e classes `.ds-*`.
As páginas atuais não usam esses estilos até serem migradas nas próximas etapas.

- Tokens e componentes CSS: `src/styles/design-system.css` (importado em `src/app/globals.css`)
- Componentes React: `src/components/ds/` (barrel `index.ts`)
- Motion: `src/lib/motion.ts` + `src/components/ds/Reveal.tsx`
- Página de revisão interna: `/design-system` (noindex, fora do sitemap)

## 1. Paleta

| Token | Hex | Uso |
|---|---|---|
| `ds-white` | `#ffffff` | Superfícies elevadas, cards |
| `ds-paper` | `#f7f5f1` | Fundo principal (off-white quente) |
| `ds-sand` | `#efebe4` | Superfícies suaves, divisórias |
| `ds-orange-50/100` | `#fff4ea` / `#ffe9d6` | Fundos laranja suaves |
| `ds-orange-300/400` | `#ffb27a` / `#ff8a2a` | Gradientes, texto laranja sobre escuro |
| `ds-orange-500` | `#ff6a00` | Laranja de assinatura (botões, ícones, gráficos) |
| `ds-orange-600` | `#e2520a` | Laranja profundo (apenas textos grandes) |
| `ds-orange-700` | `#b83d06` | Texto laranja pequeno sobre claro |
| `ds-ink` | `#0e0e10` | Preto suave (texto sobre laranja) |
| `ds-graphite-900…100` | `#16171a` … `#f1f2f4` | Texto, superfícies escuras, bordas |

### Contraste (WCAG, calculado)

| Par | Razão | Uso permitido |
|---|---|---|
| graphite-900 / branco | 17,92 | qualquer texto |
| graphite-500 / branco | 5,02 (4,61 sobre paper) | texto secundário |
| orange-700 / branco | 5,66 (5,20 sobre paper) | texto pequeno laranja |
| orange-600 / branco | 3,86 | só texto grande (≥ 24 px) |
| orange-500 / branco | 2,87 | só gráficos/UI, nunca texto |
| ink / orange-500 | 6,72 | texto do botão primário |
| orange-400 / graphite-900 | 7,61 | texto laranja sobre escuro |

## 2. Tipografia

Nenhuma fonte nova: Manrope (display, `--font-display`), Geist (texto), Geist Mono (rótulos).

`ds-display`, `ds-h1`, `ds-h2`, `ds-h3`, `ds-lead`, `ds-body`, `ds-small`, `ds-eyebrow`, `ds-label`,
`ds-metric`, `ds-accent`, `ds-accent-large`. Tamanhos fluidos com `clamp()`.

## 3. Tokens semânticos

Escopo `.ds` (claro) e `.ds-tone-dark` (escuro): `--ds-bg`, `--ds-bg-raised`, `--ds-bg-soft`, `--ds-text`,
`--ds-text-muted`, `--ds-text-soft`, `--ds-border(-strong)`, `--ds-accent`, `--ds-accent-text`;
gradientes `--ds-grad-*`; espaçamento `--ds-space-*`, `--ds-section-y`, `--ds-gutter`; containers
`--ds-container-*`; motion `--ds-ease-*`, `--ds-dur-*`; z-index `--ds-z-*`.
Raios `ds-sm/md/lg/xl`, sombras `ds-xs/sm/md/lg/glow`.

## 4. Componentes

```tsx
import { Button, TextLink, Card, Badge, Container, Section, Divider,
  Display, Heading1, Heading2, Heading3, Lead, Body, Small, Eyebrow, Label,
  Metric, Highlight, Accent, Orbit, Character, Reveal } from "@/components/ds";
```

- `Button` — `variant` primary | dark | outline | ghost; `size` sm | md | lg; `href` vira link.
- `TextLink`, `Badge`, `Card` (`variant` soft | outline | dark | glow; `interactive`).
- `Container` (`size`), `Section` (`tone` white | soft | orange | dark; `space`), `Divider`.
- `Orbit` — arco decorativo genérico (**não** é o logo).
- `Character` — personagem oficial (ver §5). `Reveal` — entrada com scroll.

## 5. Personagem oficial

Arquivos em `public/brand/character/`:

- `aragaodev-character.original.webp` — cópia byte a byte do arquivo enviado (referência, não usar no site)
- `aragaodev-character-full.webp` (1024×1536) e `-full-640.webp` — corpo inteiro
- `aragaodev-character-bust.webp` — recorte da cabeça à cintura (850×820)

**Regras:** nunca alterar rosto, cabelo, barba, proporções, roupa ou símbolo "A". Sem poses novas por
distorção. Apenas recorte e escala proporcionais. `<Character />` usa corpo inteiro a partir de 768 px e
busto abaixo disso, via `<picture>`. Props: `desktop`, `mobile`, `glow`, `priority`, `alt`, `sizes`.

## 6. Logo

Originais preservados e intocados: `public/brand/aragaodev-logo.png` (wordmark branco, para fundos escuros),
`public/aragaodev-logo.png`, `public/seasonal/christmas/aragaodev-logo-natal.png`.
`public/brand/aragaodev-logo-on-light.png` é uma **versão derivada** (wordmark em grafite, geometria
idêntica) para fundos claros — pendente de aprovação.

## 7. Responsivo

Breakpoints: sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536. Gutter fluido, seções com `--ds-section-y`.
Personagem: corpo inteiro ≥ 768 px, busto no celular.

## 8. Animação

Framer Motion já faz parte do projeto (LazyMotion; `MotionProvider` deve envolver quem usa `Reveal`).
Tokens em `src/lib/motion.ts` (`ease`, `duration`, `distance`, `stagger`, `viewportOnce`, `revealOffset`).
Anima apenas `transform` e `opacity`; respeita `prefers-reduced-motion`. Nenhuma lib nova instalada.
