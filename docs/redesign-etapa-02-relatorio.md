# Redesign Oficial — Etapa 02: reconstrução da experiência visual da home

Status: **NÃO publicado.** Branch `claude/elegant-euler-6pz6lf`. `main` e produção intactos. Aguardando aprovação visual.

## O que mudou na página inicial (ordem das seções)
1. **Header** (`SiteHeader`): transparente no topo, vidro + sombra após rolar (IntersectionObserver), link ativo por seção, barra de progresso de leitura, menu mobile em tela cheia com revelação circular. Mantém PT/EN e o botão Contato (abre o painel de contato existente). O alternador de tema foi removido do header da home porque a direção aprovada é claro/branco e laranja; a preferência continua existindo nas demais páginas.
2. **Hero** (`HeroSection`): sequência cinematográfica iniciada quando a tela de seleção fecha (fundo → logomarca → selo → título palavra a palavra → texto → personagem → botões e chips). Personagem oficial em corpo inteiro (desktop) ou busto (mobile), anéis orbitais, chips flutuantes e parallax por camada.
3. Campanha **BLACK DE NATAL** (mantida, mesma posição de antes).
4. **Sobre** (`AboutSection`): painel com o personagem (busto) e texto editorial cujas palavras acendem conforme a rolagem; 3 pilares.
5. **Serviços** (`ServicesSection`): os 7 serviços pedidos em grade assimétrica (12 colunas), cards claros e escuros, motivo gráfico próprio por card, brilho que segue o cursor, entrada em direções diferentes.
6. **Portfólio** (`PortfolioSection`): 6 projetos com capa de marca padronizada (monograma, nome grande, cor e padrão gráfico de cada marca, número fantasma), sem capturas de tela; colunas escalonadas. Continua estático (sem links). *Revisado após feedback: as telas dos clientes foram substituídas por capas de marca.*
7. **ARGO PDV** (`ArgoSection`): seção escura cinematográfica, logomarca oficial da ARGO, notebook com o dashboard real que se "abre" com a rolagem, os 5 módulos já descritos no site (PDV, estoque, vendas, financeiro, relatórios) e botão para argopdv.com.br.
8. **Diferenciais** (`DifferentialsSection`): 6 itens, todos já presentes no site (UX/UI, performance, suporte, entregas, atendimento nacional, orçamento sem compromisso com resposta em até 24 h).
9. **Encerramento** (`ClosingSection`): painel laranja com o personagem em outra composição (busto grande, rotação/parallax), "Sua próxima grande ideia pode começar aqui.", botão Iniciar projeto (fluxo existente: nome → WhatsApp) e botão direto para o WhatsApp configurado.
10. **Rodapé**: mesmo conteúdo e contatos, novo logo e links.

Nenhum número, depoimento, estatística ou funcionalidade foi inventado. Os textos novos estão em `src/components/home/copy.ts` (PT e EN).

## Arquivos
**Novos:** `src/components/home/` (`SiteHeader`, `HeroSection`, `AboutSection`, `ServicesSection`, `PortfolioSection`, `ArgoSection`, `DifferentialsSection`, `ClosingSection`, `HomeLogo`, `motion-bits`, `copy.ts`, `home.css`).
**Alterados:** `src/components/HomeContent.tsx`, `src/components/layout/Footer.tsx`, `src/components/layout/SiteControls.tsx` (prop `showTheme`), `src/campaign/black-natal/BlackNatalServices.tsx` (cor do rótulo, contraste sobre fundo claro).
**Removidos (substituídos, recuperáveis pelo git):** `layout/Navbar.tsx`, `layout/LoadingScreen.tsx`, `sections/*` (Hero, Projects, Services, FinalCTA, Stats, hero/*), `portfolio/*`.
**Preservados:** tela de seleção inicial, assistente virtual, painel de contato, i18n, SEO/metadados/JSON-LD, GA/consentimento, campanha, camada sazonal, admin, privacidade.

## Animação e desempenho
- Só `transform` e `opacity`; framer-motion já instalado (LazyMotion `m`); nenhuma biblioteca nova.
- Sem listeners de scroll próprios: `useScroll`/`useInView` do framer-motion e IntersectionObserver.
- `prefers-reduced-motion`: textos e cards só aparecem, sem deslocamento, parallax e animações contínuas desligados (verificado: `animation-name: none`).
- Animações contínuas pausam sob `[inert]` (tela de seleção aberta).
- Imagens via `next/image` com `sizes`; personagem com `priority` apenas no Hero; demais imagens lazy.

## Testes executados (build de produção local)
- `tsc --noEmit` ✔ · `eslint` nos arquivos novos/alterados ✔ · `next build` ✔
- Larguras 320, 360, 390, 430, 640, 768, 820, 1024, 1180, 1280, 1440, 1920: sem rolagem horizontal, 0 imagens quebradas, 1 `<h1>`, 0 erros de console.
- Capturas desktop (1440) e mobile (390) de todas as seções; tablet (820) e notebook (1180) do Hero.
- Sequência do Hero capturada em 0,5 s / 1,2 s / 2,0 s; modo movimento reduzido capturado.
- Inglês: `h1` e `html lang` trocam corretamente.
- Fluxo "Iniciar projeto" → painel → nome → abre nova aba do WhatsApp (URL gerada pelo código existente). O host `wa.me` é bloqueado neste ambiente, então a página final do WhatsApp não carregou aqui; o link direto do encerramento aponta para `https://wa.me/5571981579082?text=…`.
- axe-core (WCAG A/AA + boas práticas): um único erro real de contraste (rótulo da campanha), corrigido; `aria-label` em parágrafo corrigido. Os demais avisos do axe eram da camada existente (landmarks do assistente/toast).
- Lighthouse (build local, página inicial com a tela de seleção aberta): mobile 99 / acessibilidade 100 / boas práticas 100 / SEO 100; desktop 100/100/100/100. Observação: essa medição não inclui o Hero animado, que só aparece depois do clique na tela de seleção.

## Pontos de atenção
- A camada de Natal (guirlanda, aviso "Boas Festas") continua ativa e aparece sobre a nova identidade; é reversível por configuração.
- O alternador claro/escuro não aparece no header da home.
- Hover e foco foram implementados em CSS, mas não foram capturados em imagem.
- Não testado em dispositivos físicos nem em Safari/Firefox.
- `/design-system` continua público (noindex) e deve ser removido antes da publicação final.
