# Reconstrução visual — Ciclo 1 (inventário)

**Rota pública:** `/` (home), `/privacidade` (PT/EN). `/admin/*` e `/api/*` não são afetados.
**Conteúdo preservado (fonte única):** `src/lib/data.ts` (7 projetos: ARGO PDV, Partiu Pizza, Pizzaria Carioca, Pierre Onassis, Bruno Toquinho, Mana Pizzaria, Sistema Concessionárias), `src/components/home/copy.ts` (PT/EN: hero, sobre, 7 serviços, portfólio, ARGO com 7 módulos, diferenciais, fechamento), `src/lib/whatsapp.ts` (WhatsApp), `src/lib/site.ts` + `json-ld.tsx` (SEO).
**Funcionalidades:** tela de seleção (EntryGate), painel de contato → WhatsApp, assistente virtual, banner de consentimento/GA4, idioma PT/EN, tema sazonal (Natal), link ARGO PDV.
**Assets:** logomarca oficial, personagem (full/bust/torso/face/shoes), logo ARGO, `screen.webp` real do ARGO; **não existem** modelo 3D, nem capturas reais dos demais projetos.
**Ciclos 3–4 já entregues nesta branch:** Hero recomposto (título centralizado em escala grande, personagem de corpo inteiro no centro, painéis em profundidade, CTA no primeiro viewport); Serviços reconstruídos como seletor de módulos com palco 3D (hover, foco, toque; no mobile o conteúdo abre inline).
**Também entregue:** Portfólio como vitrine (aparelho em perspectiva + seletor, inline no mobile) e Sobre com close do rosto. **Pendente:** refinamento do ARGO/Contato, auditoria Lighthouse final e gravações.
