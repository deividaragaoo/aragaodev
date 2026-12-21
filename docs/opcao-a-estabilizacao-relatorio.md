# Opção A — estabilização técnica (base rápida e fluida)

Preparação técnica. **Não** é a aprovação do visual atual como definitivo: a Opção B (nova direção de arte) vem depois, sobre esta base.
Branch: `claude/elegant-euler-6pz6lf`. Nada foi mesclado em `main` nem publicado.

## Antes x depois (build de produção local, Lighthouse, 3 execuções mobile, 1 a 2 desktop)
| Métrica | Antes (auditoria) | Depois |
|---|---|---|
| Mobile, Performance | 64 a 85 | **96 a 100** |
| Mobile, LCP | 4,2 s | **1,5 s** (uma execução com 2,7 s) |
| Mobile, CLS | 0 a 0,171 | **0** |
| Mobile, TBT | 110 a 550 ms | 90 a 160 ms |
| Desktop, Performance / LCP / CLS | 99 / 0,9 s / 0 | **100 / 0,4 s / 0** |
| Acessibilidade / Boas práticas / SEO (mobile e desktop) | 98 / 100 / 100 | 98 / 100 / 100 |
| Altura da página (desktop) | 23 545 px | 8 431 px |
| Rolagem desktop (p99 de quadro) | 167 ms, 7 quadros > 100 ms | **33 ms, 0 quadros > 50 ms** |
| Rolagem mobile (CPU 4x), quadros > 50 ms | 5 | **0** (long tasks: 3, máx. 166 ms) |
| JS da home (gzip) | ~272 KB | ~272 KB (sem mudança) |

Medições de laboratório (Chromium headless). INP é métrica de campo e não foi medido. Sem aparelho real.

## Correções
1. **Hero sem depender de JS**: título, lead, botões e logo agora estão no HTML (verificado com JavaScript desligado). Animação de entrada por CSS, só `transform`.
2. **LCP mobile**: a causa era dupla. (a) Título escondido até o JS rodar; (b) animar `opacity` a partir de 0 faz o Chrome não registrar o elemento como candidato a LCP (medido: sem candidato algum). Agora a animação é só de transform e o LCP é a imagem do personagem (~0,2 a 0,3 s). O banner de consentimento deixou de ser o LCP.
3. **Personagem**: `CharacterArt` usa `<picture>` com um único `<img>` por tela. Medido: 390 px baixa só `bust`; 1440 px baixa só `full` no hero. Preloads duplicados de 3840 px removidos.
4. **Imagens**: `mana-pizzaria-logo.png` 402 KB → WebP 121 KB (alfa preservado); `pizzaria-carioca-logo.png` 303 KB → WebP 45 KB. PNGs da marca recomprimidos sem perda (pixels idênticos): `icon-512` 357 KB → 104 KB, `icon-192` 68 → 21 KB, `apple-touch-icon` 52 → 19 KB, logos 47–51 → 15 KB, favicons menores. Caminhos atualizados em `src/lib/data.ts`; PNGs antigos removidos.
5. **Cenas pinadas**: todas removidas (tabela abaixo).
6. **Fluidez**: entradas por `IntersectionObserver` + CSS (`Reveal`), sem cálculo por quadro de rolagem; `useScroll` não é mais usado nas cenas.
7. **CLS**: 0 em todas as execuções; imagens com largura/altura, banner `fixed`, nenhuma animação de layout.

## Cenas pinadas
| Cena | Antes | Agora |
|---|---|---|
| Abertura + "mundo digital" (`EntryScene`) | sticky 300 vh | hero de 100 svh + seção escura normal, frases entrando por esquerda/direita |
| Engine | sticky 380 vh | seção normal; camadas acendem em sequência por CSS; 6 conceitos sempre visíveis |
| Serviços (desktop) | sticky 620 vh | seção normal: lista completa dos 7 serviços + mapa orbital (destaque por hover/foco); mobile já era linha do tempo |
| Portfólio | sticky horizontal (n×85+100 svh) | carrossel horizontal nativo (`scroll-snap`), setas e teclado; a rolagem vertical nunca é sequestrada |
| ARGO PDV (lg) | sticky 360 vh | seção normal; camadas "explodem" por transição CSS ao entrar; 7 módulos com descrição sempre visível |

## Mudanças visuais (inevitáveis ao tirar o scroll controlado)
Túnel do hero e personagem ficam estáticos (só parallax de cursor); a saída do personagem ao rolar e a câmera atravessando as molduras deixaram de existir. Transição claro→escuro agora é uma borda reta. Todo o restante foi mantido.

## Testes
- Overflow horizontal: nenhum em 1440, 1280, 1024, 768, 430, 390 e 360 px (a galeria rola dentro do próprio contêiner). Capturas rolando a página inteira em 1440 e 390 px. Não testados: 375 e 1920 px, nem aparelhos reais.
- Funcional (build de produção): painel de contato abre; PT/EN troca o h1 e `lang`; links `argopdv.com.br` e `wa.me` presentes; setas do carrossel rolam; sem erros de console; com `prefers-reduced-motion` e com JS desligado nenhum conteúdo fica escondido.
- `tsc` limpo; `eslint` limpo nas pastas alteradas; `next build` OK.

## Arquivos
`src/components/home/scenes/{EntryScene,EngineScene,EcosystemScene,WorksScene,ArgoScene}.tsx`, `scenes/scenes.css`, `src/components/home/motion-bits.tsx` (novo `Reveal`), `src/components/scene/{CharacterShot,PerfMode}.tsx`, `src/components/HomeContent.tsx`, `src/lib/data.ts`, `public/projects/*.webp`, `public/brand/*.png` (recomprimidos).

## Pendências
INP e teste em aparelhos reais; vídeo da rolagem; `framer-motion` ainda no bundle (~mesmo JS); animações infinitas decorativas (`h3d-float`, `EqBars`) seguem ativas; ainda a validar visualmente 375/1920 px.
