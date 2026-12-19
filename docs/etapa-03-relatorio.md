# Etapa 03 — Relatório (branch `claude/elegant-euler-6pz6lf`, NÃO publicada)

## Entregue
- **Hero 3D**: palco CSS 3D (perspectiva, anéis girando, piso em grade, painéis holográficos em profundidade, linhas de conexão, partículas canvas só em desktop com mouse). Sequência: ambiente → linhas/partículas → HUD → logo → título → personagem → texto → botões (só inicia após o gate; não bloqueia navegação).
- **Transição 1 + Central tecnológica** (`CentralScene`): seção sticky (~250vh desktop / 210vh mobile) controlada por scroll: claro → grafite com luz laranja, título, 6 painéis HUD ilustrativos, linhas de conexão, personagem em recorte de torso (cena 02). Mobile: 1 painel por vez, personagem ampliado.
- **Serviços**: seção escura; 7 módulos com mini-visual próprio (wireframe, grafo, celular, sparkline, gauge, camadas, equalizador), tilt 3D com ponteiro, luz que segue o mouse, entradas com direções distintas.
- **Portfólio**: capas de marca (mantidas por pedido anterior) com tilt 3D, camadas em profundidade e luz controlada. Sem screenshots inventados.
- **ARGO PDV**: notebook em perspectiva com tilt, painéis flutuantes recortados da **captura real** (`screen.webp`), anel 3D, personagem (cena 04), 7 módulos: Gestão comercial, PDV, Estoque, Vendas, Compras, Cadastros, Controle operacional.
- **Fechamento** (cena 05): anéis 3D + personagem; **Sobre** (cena 03) como "cortina".
- Personagem: apenas recortes literais da arte original (`face`, `torso`, `shoes`, `bust`, `full`); sem espelhar/deformar.
- Sem novas dependências. `prefers-reduced-motion` respeitado (CSS + framer). Sem overflow horizontal em 320/390/768/1024/1440/1920.

## Rótulos HUD
Todos decorativos/ilustrativos (nota "Elementos visuais ilustrativos"); não representam métricas nem certificações.

## Testes
`tsc` ok · `eslint` (home/scene) ok · `next build` ok · overflow 6 larguras ok · console limpo em PT/EN/mobile.
Pré-existente (não causado pela Etapa 03): com `prefers-reduced-motion`, o `EntryGate` gera aviso de hidratação (opacity/transform inicial).
Não executados nesta rodada: Lighthouse/axe pós-Etapa 03, gravação em vídeo, teste real em iOS/Android.

## Pendências / decisões
- Portfólio: o pedido anterior removeu capturas de tela; mockups 3D com telas reais exigem capturas novas (lista em `etapa-03-plano-tecnico.md`).
- Não há modelo 3D real; ver plano para os assets a produzir (GLB, turnaround, poses, capturas do ARGO por módulo).
- Capturas: `docs/etapa-03-screens/`.
