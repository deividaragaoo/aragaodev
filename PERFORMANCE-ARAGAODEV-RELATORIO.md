# Otimização de performance — AragãoDev (relatório técnico)

Data: 2026-12-17 · Commit publicado: `546c639` · Medições: Lighthouse 13 (simulação de rede/CPU móvel padrão), contra a produção, mediana de 3 execuções (mobile) e 2 (desktop). O PageSpeed Insights público estava sem cota (HTTP 429) e INP exige dados reais de usuários (Search Console), por isso não há INP.

## 1. Auditoria inicial (antes de alterar)

| Item | Situação |
|---|---|
| Framework | Next.js 16.2 (App Router), React 19, Tailwind 4, framer-motion 12, lucide-react |
| Carregamento da home (mobile) | 36 requisições, ~460 KB transferidos; JS 238 KB (gzip, 13 arquivos), CSS ~21 KB, imagens ~96 KB, fontes ~76 KB |
| Imagens da página | já em WebP/SVG e pequenas: `entry/admin-dashboard.webp` 58 KB, capa ARGO via `next/image` 12 KB, decoração SVG 13 KB. Nenhuma imagem acima de ~60 KB é carregada pela página |
| Fontes | Geist, Geist Mono e Manrope via `next/font` (variáveis, woff2, ~29/24/23 KB, `display: swap`) |
| Terceiros | só o Google Analytics, e apenas após consentimento do visitante |
| DOM | ~850 nós; 31 animações CSS ativas (neve, luzes, partículas), todas em `transform/opacity` |
| Lab (mobile) | nota 91–99, LCP 1,4–1,6 s, CLS 0, TBT 100–370 ms (varia entre execuções) |
| Cache | arquivos de `public/` (imagens, artes) saíam com `max-age=0, must-revalidate` (revalidação a cada visita) |

## 2. Alterações implementadas

1. **framer-motion enxuto** (`LazyMotion` + `domAnimation`, componentes `m`): carrega só animate/hover/tap/inView/exit. 18 arquivos trocaram o import; nenhum recurso de animação foi removido. `src/components/providers/MotionProvider.tsx`.
2. **Carregamento sob demanda**: o assistente virtual (`next/dynamic`, sem SSR — ele só aparece após ~2 s) e o painel de contato (só é baixado na primeira abertura) saíram do pacote inicial. O conteúdo principal continua renderizado no servidor (SEO intacto).
3. **Animações pausadas sob a tela de entrada**: com a tela de entrada (opaca) aberta, as animações contínuas do hero e da campanha ficam em pausa (seletor `[inert]`) e retomam ao entrar no site. Visualmente nada muda.
4. **Cache de arquivos estáticos** (`next.config.ts`): `/projects`, `/entry`, `/seasonal`, `/brand` com `Cache-Control: public, max-age=86400, stale-while-revalidate=604800` (1 dia + revalidação em segundo plano). Arquivos com hash em `/_next/static` já eram imutáveis. HTML e rotas dinâmicas não foram alterados. Verificado em produção.
5. **Geist Mono sem preload** (usada só em rótulos pequenos), para não competir com as fontes críticas.

## 3. Resultados (produção)

| | Antes | Depois |
|---|---|---|
| JS transferido (gzip) | 242,6 KB | 236,7 KB (−6 KB) |
| Peso total mobile | 491,8 KB | 485,8 KB |
| Mobile — nota Performance | 91 | 92 |
| Mobile — FCP / LCP | 1,08 s / 1,53 s | 1,21 s / 1,61 s |
| Mobile — TBT | 368 ms | 312 ms |
| Mobile — CLS | 0 | 0 |
| Desktop — nota / LCP / TBT | 100 / 0,43 s / 8 ms | 100 / 0,41 s / 7 ms |

**Leitura honesta:** as diferenças de FCP, LCP e TBT estão **dentro da variação entre execuções** do Lighthouse neste ambiente (as próprias execuções de "antes" variaram de 91 a 99 em notas e de 98 a 368 ms em TBT). Não há ganho de lab comprovado além da redução de ~6 KB de JavaScript. O site já estava perto do teto do teste de laboratório; os ganhos reais desta rodada estão em **visitas repetidas (cache)**, no **trabalho adiado** (assistente/painel) e na **menor atividade sob a tela de entrada**, que o Lighthouse não captura bem.

Verificação visual: capturas de página inteira em 1440 px e 390 px, produção antes × depois, com animações reduzidas: mesma altura de página e 0,10 % / 0,02 % de pixels diferentes (ruído de partículas). Layout e identidade preservados.

## 4. Testado e descartado

- `experimental.inlineCss` (CSS dentro do HTML): HTML subiu para ~470 KB, nota móvel caiu para 92 e TBT subiu para 334 ms. **Revertido.**
- `content-visibility: auto` nas seções abaixo da dobra: sem ganho mensurável e com risco de cortar brilhos/sombras e de erro de posição em links de âncora. **Revertido.**
- Recompressão sem perda dos ícones PNG 512 px: o resultado não ficou idêntico pixel a pixel; **não aplicado**, para não arriscar a logomarca.

## 5. Não alterado / observações

- Imagens: já otimizadas e com `width/height` (CLS 0). Os PNGs antigos `mana-pizzaria-logo.png` (392 KB) e `pizzaria-carioca-logo.png` (295 KB) existem no repositório mas **não são carregados pela página**; podem ser removidos ou convertidos quando você quiser.
- Fontes: mantidas (Geist, Manrope), sem troca.
- Dependências: nenhuma adicionada ou removida.
- Pendente: INP e Core Web Vitals de campo só aparecem no Search Console (aba Core Web Vitals) depois de dias de tráfego real.

## 6. Arquivos alterados

`next.config.ts`, `src/app/layout.tsx`, `src/app/globals.css`, `src/components/HomeContent.tsx`, `src/components/providers/MotionProvider.tsx` (novo) e imports de animação em 18 componentes (`entry/EntryGate`, `layout/{Navbar,LoadingScreen}`, `portfolio/{FeaturedProject,PortfolioHeader,ProjectCard}`, `sections/{Hero,Services,Stats,FinalCTA}`, `sections/hero/{HeroClients,HeroDashboard}`, `ui/{Button,SectionHeader,VirtualAgent,ContactNamePanel}`, `campaign/black-natal/{BlackNatalBanner,BlackNatalServices}`).
