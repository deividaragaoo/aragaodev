# Etapa 03 — 3D Cinematic Tech Experience: auditoria e plano técnico

Branch `claude/elegant-euler-6pz6lf`. Nada publicado; sem merge em `main`.

## 1. Auditoria do estado atual
- Home da Etapa 02 (no ar): Hero com personagem 2D, rolagem com reveal/parallax leve, seções claras empilhadas.
- Dependências de animação: apenas `framer-motion` 12 (LazyMotion `m`). Sem three, R3F, GSAP.
- **Modelo 3D do personagem: não existe** (busca por `.glb .gltf .obj .fbx .usdz .blend` e vídeos: nenhum). Só existe a imagem oficial 1024×1536 (WebP com transparência) e seus recortes.
- Outros ativos reais: logo oficial, logo ARGO, 1 captura do dashboard ARGO (1600×1000), 1 captura por projeto do portfólio.

## 2. Decisão sobre o personagem (fidelidade primeiro)
Sem modelo 3D, **não finjo 3D com PNG**. Diferentes "ângulos" só são possíveis como **enquadramentos reais da imagem original** (recortes sem alterar pixel nenhum) e movimento de câmera/profundidade por camadas:

| Enquadramento | Arquivo | Uso |
|---|---|---|
| Corpo inteiro | `aragaodev-character-full.webp` | Hero, encerramento |
| Meio corpo | `…-bust.webp` | Sobre, mobile |
| Close do rosto/fones | `…-face.webp` (320×420 do original) | cena "mais próxima" |
| Torso + símbolo A | `…-torso.webp` (470×550) | Central tecnológica, ARGO |
| Tênis | `…-shoes.webp` | detalhe decorativo |

Não há como obter: vista lateral, vista frontal pura, costas, poses apontando/interagindo. Isso exigiria novos ativos (ver §7). Não espelho a imagem (inverteria o símbolo A) nem deformo.

## 3. Tecnologia escolhida
| Opção | Custo aproximado (gzip) | Decisão |
|---|---|---|
| three.js + R3F | ~150–200 KB+ de JS e GPU | **Não agora**: sem modelo real não há o que renderizar; cena só com anéis/partículas não justifica o peso. Reavaliar quando houver GLB. |
| GSAP + ScrollTrigger | ~40–50 KB | **Não**: o framer-motion já instalado cobre scroll-linked (`useScroll`/`useTransform`) e sticky é CSS. |
| CSS 3D (perspective, rotateX/Y, translateZ) + SVG | 0 KB | **Sim**: anéis, planos, painéis holográficos, piso em perspectiva. |
| Canvas 2D (partículas/linhas) | ~2 KB, código próprio | **Sim**, só desktop, pausa fora da tela e com movimento reduzido. |
| framer-motion (`useScroll`, `useSpring`, `useTransform`) | já incluso | **Sim**: câmera por ponteiro e animações ligadas à rolagem (transform/opacity). |

Zero novas dependências.

## 4. Cenas e comportamento da rolagem
Alternância intencional claro ↔ escuro:
1. **Cena 01 · Hero (claro)** — palco 3D: piso em perspectiva com linhas laranja, anéis inclinados com órbitas, painéis holográficos de vidro com HUD, linhas de conexão animadas, partículas, personagem corpo inteiro com câmera reagindo ao mouse. Abertura em 8 etapas (ambiente → linhas/partículas → HUD → logo → título → personagem → movimentos sutis → botões), toda a sequência em ~3,2 s, conteúdo já interativo desde o início.
2. **Transição T1 (sticky ~220 vh)** — o fundo claro escurece conforme a rolagem; a câmera "entra" (zoom do corpo inteiro para o torso); painéis vêm do fundo (translateZ); linhas se desenham.
3. **Cena 02 · Central tecnológica (escuro)** — painéis translúcidos (DEVELOPMENT SYSTEM: ACTIVE, DIGITAL SOLUTIONS, AUTOMATION ENGINE, SYSTEM ARCHITECTURE, PERFORMANCE: OPTIMIZED) com gráficos animados puramente ilustrativos, personagem torso no centro.
4. **Cena 03 · Sobre (claro)** — aparição próxima (close do rosto/fones) + texto que acende com a rolagem.
5. **Serviços (escuro)** — ecossistema: 7 módulos ao redor de um hub, cada módulo com mini-visual e hover próprios; linhas de conexão.
6. **Portfólio (claro)** — vitrine com notebooks em perspectiva, telas reais, inclinação por ponteiro.
7. **Cena 04 · ARGO PDV (escuro, sticky curto)** — dashboard em perspectiva + painéis flutuantes recortados da captura real, módulos reais, personagem torso.
8. **Diferenciais (claro)** → **Cena 05 · Encerramento (laranja)**.
Sticky só na T1/Central e no ARGO; todo o resto rola normalmente. Nenhuma seção prende o usuário por mais de ~1,2 tela de rolagem.

## 5. Mobile
Sem inclinação por ponteiro, sem canvas de partículas, anéis/painéis reduzidos (2 painéis por vez), sticky mais curto, personagem em recorte busto/torso. `prefers-reduced-motion`: cenas estáticas, sem sticky de longa duração.

## 6. Organização
`src/components/scene/` (primitivas: `Stage`, `HoloPanel`, `Particles`, `hud` widgets, `CharacterShot`), `src/components/home/` (seções). Textos HUD são estéticos e marcados como ilustrativos (não são métricas).

## 7. Ativos a produzir (não substituídos por imagens genéricas)
1. **Modelo 3D real do personagem** (GLB, rig humanoide, ≤ 6 MB com Draco + texturas KTX2 ≤ 2048², decal do símbolo A e fones emissivos) — habilita R3F, giro real, vista lateral/costas.
2. **Turnaround renderizado** (PNG/WebP transparente, 2048 px de altura, mesma iluminação): frente, 3/4 esquerda, 3/4 direita, lateral, costas.
3. **Poses**: apontando para a direita/esquerda, interagindo com painel holográfico, polegar, segurando notebook, sentado ao notebook.
4. **Close do rosto** em alta (≥ 1600 px de altura) — o recorte atual tem 420 px.
5. **ARGO PDV**: capturas 1600×1000 de PDV, Estoque, Vendas, Compras, Cadastros e Controle operacional (hoje há só o dashboard).
6. **Portfólio**: capturas desktop (1600×1000) e mobile (390×844) de cada projeto, mesmo tema/zoom.
7. (Opcional) vídeo curto ou Lottie da interface ARGO para a transição entre telas.
