# AragãoDev — Reconstrução, Fase A: auditoria e diagnóstico

Data: 2026-12-21 · Base auditada: `main` @ `4af1226` (build de produção local, `next start`).
Nenhum arquivo de código foi alterado nesta fase. Nada foi publicado.

## 1. Estrutura atual
- Next.js 16.2.9 (App Router), React 19, Tailwind 4, framer-motion 12, lucide-react. Sem three/R3F/GSAP.
- Páginas públicas: `/` (home única, PT/EN por cookie/toggle), `/privacidade`, `sitemap.xml`, `robots.txt`, OG/Twitter images. `/admin/*` e `/api/*` são separados (sem relação com a home).
- Home (`HomeContent.tsx`): EntryScene (hero + transição) → AboutSection → EngineScene → EcosystemScene (serviços) → WorksScene (portfólio) → ArgoScene → DifferentialsSection → ClosingSection → Footer. Cena pinada (`position: sticky`) em 5 seções; as demais rolam normalmente.
- Funcionalidades: painel de contato, WhatsApp (`wa.me`), assistente virtual, banner de consentimento + GA4, toggle PT/EN, tema, modo "leve" automático (`PerfMode`).

## 2. Conteúdo a preservar
Serviços (7), projetos (Adegas, #PartiuPizza, Pizzaria Carioca, Pierre Onassis, Bruno Toquinho, Mana Pizzaria, Concessionárias, ARGO PDV), ARGO (logo, 7 módulos, `screen.webp`, link argopdv.com.br), textos institucionais PT/EN, JSON-LD, metadados, sitemap/robots, GA4 `G-6CD0NKDDVS` com consentimento, WhatsApp, assistente virtual, personagem oficial (recortes `full`/`bust`; nunca `torso`, que corta a cabeça).

## 3. Medições (build de produção local, Lighthouse 13, 2 a 3 execuções)
| Métrica | Mobile | Desktop |
|---|---|---|
| Performance | **64 a 85** (oscila) | 99 |
| LCP | **4,2 s** (meta 2,5 s) | 0,9 s |
| TBT | 110 a 550 ms | 0 ms |
| CLS | 0 a **0,171** (oscila) | 0 |
| Acessibilidade / Boas práticas / SEO | 98 / 100 / 100 | 98 / 100 / 100 |
| Transferido | 443 KiB | 510 KiB |

Referência anterior (antes de remover a tela de seleção): mobile 98, LCP 1,4 s. **Houve regressão real no mobile**, ver problema 1.

Rolagem (Chromium, rolagem contínua de ponta a ponta):
- Desktop: p50 16,7 ms, p95 33 ms, p99 167 ms, 7 quadros > 100 ms, 1 long task (75 ms).
- Mobile (CPU 4x mais lenta): p50 16,7 ms, p95 16,8 ms, 5 quadros > 50 ms, 0 > 100 ms, 4 long tasks (máx. 127 ms, total 369 ms).
- JS da home: 16 chunks, 872 KB brutos / ~272 KB gzip. Maior chunk: 72 KB gzip (framework). CSS: ~30 KB gzip. Peso das imagens iniciais é baixo (WebP via `next/image`).
- Medições em Chromium headless, sem dispositivo real: não representam um celular de verdade.

## 4. Problemas identificados (causas reais)
1. **LCP mobile 4,2 s.** O elemento LCP é o texto do banner de consentimento (`div.fixed > p`), que só aparece após hidratar o JS. O título do hero começa com opacidade 0 e é liberado por JS (`ready`), então o navegador só considera como LCP o que aparece primeiro. Antes, a tela de seleção (SSR) fazia esse papel. Correção: título/lead do hero visíveis no HTML (animação só de transform), banner de consentimento menor e fora do LCP.
2. **CLS até 0,171 em uma das execuções mobile**, provável deslocamento causado pelo banner de consentimento/assistente entrando. Reservar espaço ou posicionar sem empurrar layout.
3. **Preload duplicado de imagens do personagem**: `full` e `bust` são pré-carregados juntos, com `srcset` até 3840 px. Em cada dispositivo só um é usado. Correção: pré-carregar só o que a viewport usa e limitar `sizes`.
4. **Quadros longos na rolagem desktop (p99 167 ms)** ao entrar nas cenas pinadas, compatível com decodificação de imagem e criação de camadas 3D. Correção: `decoding="async"`, pré-decodificar a próxima cena, reduzir camadas com `preserve-3d`.
5. **JS evitável**: framer-motion carregado por inteiro em cenas com `useScroll`; efeitos de partículas em canvas próprios. Margem de ~23 KiB de JS não usado segundo o Lighthouse.
6. **Imagens fora do caminho crítico, mas pesadas**: `mana-pizzaria-logo.png` (402 KB), `pizzaria-carioca-logo.png` (303 KB), `icon-512.png` (357 KB). Converter para WebP/AVIF e dimensionar.
7. **Cenas pinadas longas** (300 a 620 vh) dependem de scroll-linked; funcionam, mas o briefing pede rolagem sem "scroll controlado". Decisão de design pendente (seção 6).
8. Já corrigido antes e a manter: modo leve (`data-perf`), pausa de animações fora da viewport, `content-visibility` apenas em seções não pinadas.

## 5. O que pode ser removido
Imagens PNG pesadas acima (após conversão), `public/seasonal/christmas/*` (tema desligado, ~190 KB só no ícone), preload duplicado, partículas na versão "leve", camadas 3D decorativas em telas pequenas. Dependências do `package.json` ligadas só ao admin (`@react-pdf`, `drizzle`, etc.) não entram no bundle da home.

## 6. Proposta e decisão necessária
**Importante:** o site já passou por duas reconstruções ("Reconstrução visual" e "Digital Dimension", 8 cenas). O briefing atual repete boa parte do escopo. Antes de gastar uma terceira reescrita, preciso de uma direção:

- **Opção A, correção cirúrgica (recomendada):** manter a identidade atual, corrigir os itens 1 a 6 (LCP, CLS, preloads, imagens, quadros longos) e substituir as cenas pinadas de maior duração por rolagem nativa com reveals por IntersectionObserver (esquerda/direita/máscara). Risco baixo, ganho mensurável.
- **Opção B, nova direção visual completa:** novo hero editorial, novas composições de seção, rolagem 100% nativa, protótipos das cenas antes de implementar (Fase B com wireframes para sua aprovação), seguida das Fases C a G. Mais demorada e com mais risco de regressão de desempenho.

Estratégia de performance (vale para as duas): hero legível sem JS, animação só com transform/opacity, sem filtros contínuos, preload apenas do essencial, imagens WebP/AVIF responsivas, pausa fora da viewport, respeito a `prefers-reduced-motion`, e medição com Lighthouse antes e depois (mobile, 3 execuções).

## 7. Pendências desta fase
Sem testes em aparelhos reais; sem Core Web Vitals de campo (INP só medível em campo); sem gravação de vídeo da rolagem (ambiente sem captura de vídeo).
