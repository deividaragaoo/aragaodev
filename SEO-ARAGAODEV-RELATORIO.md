# SEO, Google e Performance — AragãoDev (relatório técnico)

Data: 2026-12-16 · Site: https://www.aragaodev.com/ · Framework: Next.js 16 (App Router), hospedagem Vercel.

## 1. Situação inicial (auditoria)

| Item | Achado |
|---|---|
| Rotas públicas | Apenas `/` (página única: início, portfólio `#projetos`, serviços `#servicos`, contato `#contato`). `/admin/*` é privado (login). |
| `robots.txt` | **Não existia** (retornava a página 404). |
| `sitemap.xml` | **Não existia** (404). |
| `llms.txt` | Não existia. |
| Canonical | **Ausente**. `og:url` apontava para `https://aragaodev.com` (sem www), divergente do domínio oficial. |
| Título/descrição | "Aragão Dev \| Software House Premium" — genérico, sem serviços nem localização. |
| Open Graph / Twitter | Sem imagem de compartilhamento. |
| Schema.org | Só `Organization` com texto desatualizado, sem localidade. |
| Domínio | `aragaodev.com` → `308` → `www.aragaodev.com` (correto). |
| Hierarquia de títulos | Tela de entrada (modal) usava `h2`/`h3` **antes** do `h1` da página. |
| ALT | Logo com `alt="Aragão Dev."`; capas de projeto com ALT descritivo (ok); imagens decorativas com `alt=""` (correto). |
| Localização no texto | Nenhuma menção a Feira de Santana / Bahia no conteúdo visível. |
| Conteúdo duplicado | Não encontrado (rota única). |

### Linha de base de performance (Lighthouse 13 local contra a produção, antes das mudanças)

| | Performance | Acessib. | Boas práticas | SEO | FCP | LCP | TBT | CLS | Speed Index | TTFB (documento) | Peso |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Mobile | 95 | 100 | 100 | 100 | 1,2 s | 1,6 s | 240 ms | 0 | 2,8 s | 30 ms | 488 KiB |
| Desktop | 100 | 100 | 100 | 100 | 0,3 s | 0,4 s | 10 ms | 0 | 0,9 s | 30 ms | 519 KiB |

O PageSpeed Insights público estava sem cota (HTTP 429) no momento; por isso usei o Lighthouse local. INP só existe com dados reais de usuários (campo) e não é medido em laboratório; o TBT é o substituto de laboratório.

## 2. Alterações implementadas

- **Metadados** (`src/app/layout.tsx`, `src/lib/site.ts`): `metadataBase` no domínio oficial `https://www.aragaodev.com`, título e descrição novos, `canonical: /`, Open Graph e Twitter Card completos, `robots` com `max-image-preview:large`, keywords de apoio e suporte opcional ao código de verificação do Search Console (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`).
- **Imagem de compartilhamento** 1200×630 (`src/app/opengraph-image.png`, `twitter-image.png`, com texto alternativo), gerada por `scripts/generate-og-image.mjs`.
- **robots.txt** (`src/app/robots.ts`): permite tudo, bloqueia `/admin` e `/api/`, não bloqueia CSS/JS/imagens, informa o sitemap.
- **sitemap.xml** (`src/app/sitemap.ts`): somente a URL real `https://www.aragaodev.com/` (seções por âncora `#` não são URLs distintas e não entram no sitemap).
- **llms.txt** e **llms-full.txt** (`public/`): somente informações reais já públicas no projeto (sem números de clientes, resultados ou depoimentos).
- **Schema.org** (`src/app/json-ld.tsx`): `@graph` com `ProfessionalService`+`Organization` (nome, URL, logo, descrição, e-mail, telefone públicos, Instagram, localidade Feira de Santana/BA/BR **sem endereço de rua**, `areaServed`, catálogo com os 5 serviços apresentados na página), `WebSite` e `SoftwareApplication` (ARGO PDV, sem avaliações). `BreadcrumbList` **não** foi aplicado: não há hierarquia de páginas.
- **Hierarquia de títulos**: o texto da tela de entrada deixou de ser `h2/h3` (visual idêntico); o primeiro título do documento agora é o `h1` do hero.
- **ALT**: logo passa a `AragãoDev`.
- **Texto com localização**: rodapé "Feira de Santana, Bahia — atendimento em todo o Brasil" e descrição da seção Serviços com os termos reais (sites, sistemas, aplicativos, automações empresariais).
- **Imagens** (`next.config.ts`): formatos AVIF/WebP habilitados no otimizador.
- Não foram alterados: hero, projetos, campanha, tela inicial, rotas, DNS ou configurações externas.

## 3. Metadados por página

Há **uma** página pública, então há um único conjunto de metadados (exclusivo por definição).

- Title: `AragãoDev | Sites, Sistemas e Tecnologia`
- Description: `A AragãoDev é uma empresa de tecnologia especializada em criar soluções digitais para empresas. Desenvolvemos sites profissionais, sistemas personalizados, aplicativos e plataformas SaaS, além de automações que simplificam processos e impulsionam negócios. Unimos tecnologia, estratégia e design para transformar ideias em soluções eficientes.` (definidos em `src/app/page.tsx` a partir de `src/lib/site.ts`; o layout raiz não define mais descrição/OG/canonical, para que nenhuma rota herde metadados de outra)
- Canonical: `https://www.aragaodev.com`
- OG/Twitter: mesmo título/descrição + imagem 1200×630.

> Os títulos de "Portfólio" e "Serviços" sugeridos **não foram criados como páginas**, porque isso exigiria novas rotas (você pediu para não alterar rotas e não criar páginas artificiais). Se quiser, o próximo passo é criar `/portfolio` e `/servicos` de fato, com conteúdo próprio, e então cada uma recebe título/descrição e entra no sitemap.

## 4. Estratégia de palavras-chave

| Termo | Serviço | Intenção | Local | Destino | Prioridade |
|---|---|---|---|---|---|
| desenvolvimento de sites / criação de sites profissionais | Sites | Comercial | Nacional | Home (título, descrição, Serviços) | Alta |
| criação de sites em Feira de Santana | Sites | Comercial local | Feira de Santana | Home (descrição, rodapé, schema) | Alta |
| desenvolvimento de sistemas / sistemas personalizados | Sistemas | Comercial | Nacional | Home (título, Serviços) | Alta |
| desenvolvimento de sistemas em Feira de Santana | Sistemas | Comercial local | Feira de Santana | Home; futura página `/servicos` | Alta |
| desenvolvimento de software / software sob medida | Software | Comercial | Nacional/BA | Home (schema, llms.txt) | Média |
| desenvolvimento de software na Bahia | Software | Comercial local | Bahia | Home (schema `areaServed`) | Média |
| empresa de tecnologia em Feira de Santana | Institucional | Navegacional/local | Feira de Santana | Perfil da Empresa + rodapé | Alta |
| desenvolvimento de aplicativos | Apps | Comercial | Nacional | Home | Média |
| desenvolvimento SaaS / plataforma web | SaaS | Comercial | Nacional | Home | Média |
| automação empresarial / de processos | Automação | Comercial | Nacional | Home (descrição, schema) | Média |
| sistema de gestão comercial / sistema PDV | Produto ARGO PDV | Comercial | Nacional | Seção ARGO PDV + argopdv.com.br | Média |
| sistemas de gestão empresarial na Bahia | Sistemas | Comercial local | Bahia | Futura página `/servicos` | Baixa |
| landing page profissional | Sites | Comercial | Nacional | Portfólio (Pierre/Bruno) | Baixa |

Os termos entram em título, descrição, seção Serviços, rodapé e schema, sem repetição forçada. Volume de busca real depende do Google Search Console (aba Desempenho) e do Planejador de Palavras-chave — não estimei volumes para não inventar números.

## 5. Resultados dos testes

Ver seção "Resultados pós-publicação" ao final.

## 6. Dependem de você (contas Google e DNS)

### Google Search Console — passo a passo
Não tenho acesso à sua conta Google, então **nada foi verificado** por mim.
1. Acesse https://search.google.com/search-console → "Adicionar propriedade" → **Domínio** → `aragaodev.com`.
2. O Google mostrará um registro **TXT** (`google-site-verification=...`). Adicione-o no DNS do domínio (no painel onde o DNS é gerenciado — Vercel, se o domínio usa os nameservers da Vercel, ou o registrador). Adicione **sem alterar os registros existentes**; Host: `@`; Tipo: `TXT`.
3. Clique em "Verificar" (pode levar de minutos a horas).
4. Em **Sitemaps**, envie `https://www.aragaodev.com/sitemap.xml`.
5. Em **Inspeção de URL**, inspecione `https://www.aragaodev.com/` e clique em "Solicitar indexação".
6. Acompanhe **Páginas**, **Experiência** e **Core Web Vitals** nos dias seguintes.
Alternativa: propriedade "Prefixo do URL" `https://www.aragaodev.com/` com o código de meta tag — se usar, defina a variável `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` na Vercel com o código (o site já suporta).

### Perfil da Empresa no Google
Uma busca pública por "AragãoDev Feira de Santana" não retornou perfil da empresa; confirme pesquisando por conta própria em https://business.google.com.
- **Nome:** AragãoDev · **Categoria principal sugerida:** "Empresa de desenvolvimento de software" (confirme no seletor, pois a lista muda por país) · **Secundárias a avaliar:** "Desenvolvedor de sites", "Consultor de TI"/"Serviço de TI" e "Desenvolvedor de software".
- **Endereço:** informe a verdade. Se você **não** recebe clientes no endereço, configure como empresa de **área de cobertura** e **oculte o endereço** (regras do Google: só para quem visita/atende o cliente em campo; não use endereço residencial sem confirmação nem escritório virtual sem atendimento). Se atende presencialmente, informe o endereço comercial. **Decisão e dados sua** — eu não preencho endereço, telefone ou horário.
- **Contato público já existente no site:** (71) 98157-9082, contato@aragaodev.com, site https://www.aragaodev.com/ — use o mesmo nome/telefone em todos os lugares (consistência NAP).
- **Descrição (até 750 caracteres):** "A AragãoDev desenvolve sites profissionais, sistemas personalizados, aplicativos, plataformas SaaS e automações empresariais, com sede em Feira de Santana, Bahia, e atendimento a empresas de todo o Brasil. Também é criadora do ARGO PDV, sistema de gestão comercial com PDV, estoque, vendas, financeiro e relatórios."
- **Serviços para cadastrar:** criação de sites profissionais; landing pages; sistemas personalizados; sistemas de gestão comercial; aplicativos; plataformas SaaS; automações empresariais; integrações.
- **Fotos:** logo (quadrado 512 px), capa com a identidade laranja/preta, capturas do portfólio e do ARGO PDV (arquivos em `public/projects/` e `public/brand/`).
- **Verificação:** siga o método oferecido pelo Google (vídeo/código/telefone). Não há atalho.

## 7. Pendências e recomendações
- Criar páginas reais `/portfolio`, `/servicos` e páginas por projeto, se quiser ranquear por termos específicos (hoje o conteúdo é uma página só).
- Adicionar um endereço/telefone confirmado ao schema só depois de confirmados no Perfil da Empresa.
- Os números exibidos no site (120+ projetos, etc.) não foram usados no `llms.txt`/schema por não estarem verificados; confirme-os.
- Manter `sitemap.ts` e `CONTENT_LAST_MODIFIED` (`src/lib/site.ts`) atualizados ao criar/alterar rotas.
- Dois logos PNG antigos (Mana, Carioca; ~300–400 KB) continuam no repositório mas não são mais carregados pela página.

## 8. Checklist de publicação e validação
- [x] `npm run build` sem erros
- [x] `/robots.txt` 200, aponta o sitemap
- [x] `/sitemap.xml` 200 com URLs absolutas
- [x] `/llms.txt` e `/llms-full.txt` 200
- [x] `<link rel="canonical">`, Open Graph, Twitter e JSON-LD presentes
- [x] Imagem OG 1200×630 acessível
- [ ] Verificar propriedade no Search Console (DNS TXT) — **você**
- [ ] Enviar sitemap — **você**
- [ ] Solicitar indexação da home — **você**
- [ ] Criar/reivindicar Perfil da Empresa — **você**
- [ ] Testar compartilhamento no WhatsApp/LinkedIn (cache de pré-visualização)

## 9. Resultados pós-publicação (commit `b9cf019`, produção)

Validado diretamente em https://www.aragaodev.com/ :
- `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/opengraph-image.png` → HTTP 200.
- `<title>` e `<link rel="canonical">` corretos; `aragaodev.com` → 308 → `www`.
- Tela de entrada abre/fecha normalmente, 1 único `h1`, sem erros de console; portfólio sem imagens quebradas em 1440/1024/820/390 px.

Lighthouse 13 (local, contra produção):

| | Performance | Acess. | Boas práticas | SEO | FCP | LCP | TBT | CLS | Peso |
|---|---|---|---|---|---|---|---|---|---|
| Mobile antes → depois | 95 → 100 | 100 → 100 | 100 → 100 | 100 → 100 | 1,2 → 1,1 s | 1,6 → 1,4 s | 240 → 90 ms | 0 → 0 | 488 → 475 KiB |
| Desktop antes → depois | 100 → 100 | 100 → 100 | 100 → 100 | 100 → 100 | 0,3 → 0,3 s | 0,4 → 0,4 s | 10 → 10 ms | 0 → 0 | 519 → 501 KiB |

Observação: nenhuma otimização de código de performance foi necessária (já estava em 95–100). A melhora no mobile está dentro da variação normal entre execuções; não a atribuo às mudanças de SEO. INP depende de dados reais de usuários (Search Console → Core Web Vitals).
Não validado: o teste de dados estruturados do Google (Rich Results Test) exige acesso à ferramenta; o JSON-LD foi verificado apenas como JSON válido com tipos schema.org corretos.

## 10. Google Analytics 4

- Componente `src/components/analytics/GoogleAnalytics.tsx`, carregado no layout raiz com `next/script` (`afterInteractive`).
- ID de métricas **G-6CD0NKDDVS** definido no código (é público); `NEXT_PUBLIC_GA_MEASUREMENT_ID`, se existir, tem prioridade. Nunca carrega em `/admin`.
- Eventos: pageview automático + `click_whatsapp`, `click_email`, `click_argo_pdv`.
- Testado: script e `dataLayer` presentes na home, ausentes no `/admin/login`. O recebimento dos dados no GA4 não pôde ser testado daqui (rede do ambiente bloqueia o Google Tag Manager): confirme em GA4 → Relatórios → Tempo real.
- **LGPD / consentimento (implementado):** o GA4 agora só carrega **depois que o visitante clica em "Aceitar"** no aviso de cookies (`CookieBanner.tsx`); "Recusar" não carrega nada. A escolha fica no navegador (`localStorage`, chave `aragao-consent`) e pode ser alterada em `/privacidade`. O aviso aparece depois da tela de entrada, em PT/EN, e não aparece em `/admin`.
- **Política de Privacidade:** nova página pública `/privacidade` (no sitemap, link no rodapé). Texto baseado só nos dados reais tratados (GA4, contato por WhatsApp/e-mail, preferências); **é um modelo que deve ser revisado por um profissional jurídico** — não informa CNPJ nem endereço por não estarem confirmados. Disponível em português e inglês (segue o idioma escolhido no site, na mesma URL).
- Consequência esperada: visitantes que recusam (ou ignoram) o aviso não aparecem no GA4; os números serão menores que o tráfego real.
