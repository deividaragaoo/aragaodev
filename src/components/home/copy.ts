import type { Locale } from "@/lib/i18n";

/**
 * Textos da nova página inicial (Etapa 02). Somente informações já presentes no site:
 * serviços, módulos do ARGO PDV, "resposta em até 24 horas", atendimento nacional, Feira de Santana/BA.
 * Nenhum número, depoimento ou resultado foi inventado.
 */
export const homeCopy = {
  pt: {
    nav: {
      about: "Sobre",
      services: "Serviços",
      portfolio: "Portfólio",
      argo: "ARGO PDV",
      contact: "Contato",
      primary: "Principal",
      open: "Abrir menu",
      close: "Fechar menu",
    },
    hero: {
      badge: "Empresa de tecnologia · Feira de Santana, BA",
      lines: ["Transformamos ideias", "em experiências", "digitais"],
      accent: "extraordinárias.",
      lead: "Desenvolvimento de software e soluções digitais para empresas, com design refinado e engenharia sólida.",
      start: "Iniciar projeto",
      work: "Conhecer trabalhos",
      scroll: "Role para explorar",
      chips: ["Sites", "Sistemas", "Apps"],
      benefits: ["UX/UI de alto nível", "Performance otimizada", "Suporte próximo", "Entregas ágeis"],
    },
    about: {
      eyebrow: "Sobre a AragãoDev",
      title: ["Empresa de", "tecnologia."],
      statement:
        "Somos uma empresa de tecnologia especializada em desenvolvimento de software e soluções digitais, com design refinado, performance e atendimento próximo, em todo o Brasil.",
      pillars: [
        { k: "01", t: "Design com intenção", d: "Interfaces limpas, hierarquia clara e acabamento que reflete a qualidade da sua marca." },
        { k: "02", t: "Engenharia sólida", d: "Código organizado e arquitetura preparada para crescer junto com o seu negócio." },
        { k: "03", t: "Parceria de verdade", d: "Conversa direta, plano claro e acompanhamento do primeiro contato à entrega." },
      ],
    },
    services: {
      eyebrow: "Serviços",
      title: "Soluções digitais sob medida, do design ao deploy.",
      lead: "Plataformas, sistemas, aplicativos e automações pensados para o seu negócio, com tecnologia moderna e acabamento premium.",
      items: [
        { t: "Sites profissionais", d: "Sites institucionais, comerciais e landing pages rápidos, bonitos e preparados para o Google." },
        { t: "Sistemas personalizados", d: "Soluções sob medida, com painéis administrativos, gestão e regras do seu negócio." },
        { t: "Aplicativos", d: "Aplicativos e plataformas digitais com experiência fluida no celular." },
        { t: "Lojas virtuais", d: "E-commerce pensado para conversão, com checkout simples e pagamentos integrados." },
        { t: "Automações empresariais", d: "Processos e tarefas operacionais automatizados para ganhar tempo e reduzir erros." },
        { t: "Plataformas SaaS", d: "Produtos digitais completos, do MVP à operação, com dashboards e gestão de usuários." },
        { t: "Integrações e APIs", d: "Conexão entre sistemas, serviços e ferramentas para que tudo trabalhe junto." },
      ],
    },
    portfolio: {
      eyebrow: "Portfólio",
      title: "Projetos que dão presença e eficiência a cada negócio.",
      lead: "Uma seleção de trabalhos desenvolvidos para marcas e empresas reais.",
      shorts: {
        "partiu-pizza": "Delivery de pizzas com cardápio digital e pedidos no mobile.",
        "pizzaria-carioca": "Cardápio digital premium para pizzaria tradicional.",
        "pierre-onassis": "Landing page cinematográfica para produtor musical.",
        "bruno-toquinho": "Presença digital para compositor e produtor musical.",
        "mana-pizzaria": "Painel interno para gestão de pedidos e operação.",
        "sistema-concessionarias": "Gestão de veículos, estoque, interessados e negociações comerciais.",
      } as Record<string, string>,
    },
    argo: {
      eyebrow: "Produto próprio",
      brand: "da AragãoDev",
      lead: "Sistema completo de gestão comercial, com PDV, estoque, vendas, compras, cadastros e controle operacional em um único ambiente.",
      modules: [
        { t: "Gestão comercial", d: "A operação comercial organizada em um só lugar." },
        { t: "PDV", d: "Frente de caixa para vender com agilidade." },
        { t: "Estoque", d: "Controle dos produtos em um só lugar." },
        { t: "Vendas", d: "Acompanhamento das vendas da operação." },
        { t: "Compras", d: "Registro e organização das compras." },
        { t: "Cadastros", d: "Clientes, produtos e dados centralizados." },
        { t: "Controle operacional", d: "Visão do dia a dia para decidir com clareza." },
      ],
      floats: { kpi: "Indicadores", chart: "Desempenho", stock: "Estoque", flow: "Fluxo de vendas", note: "Interface real do sistema" },
      cta: "Conhecer o sistema",
      dashboard: "Painel de gestão",
      alt: "Dashboard do ARGO PDV, sistema de gestão comercial da AragãoDev",
    },
    why: {
      eyebrow: "Diferenciais",
      title: "O que você encontra ao trabalhar com a AragãoDev.",
      items: [
        { t: "UX/UI de alto nível", d: "Interfaces pensadas para encantar e facilitar cada ação do usuário." },
        { t: "Performance otimizada", d: "Sites e sistemas rápidos, com foco em Core Web Vitals." },
        { t: "Suporte próximo", d: "Atendimento direto, com acompanhamento durante e depois da entrega." },
        { t: "Entregas ágeis", d: "Processo organizado para tirar o seu projeto do papel sem enrolação." },
        { t: "Atendimento em todo o Brasil", d: "Base em Feira de Santana, Bahia, atendendo empresas de qualquer lugar." },
        { t: "Orçamento sem compromisso", d: "Você conta a ideia e recebe resposta em até 24 horas com um plano claro." },
      ],
    },
    closing: {
      eyebrow: "Vamos conversar",
      title: "Sua próxima grande ideia pode começar aqui.",
      body: "Conte o que você precisa. Respondemos em até 24 horas com um plano claro e orçamento sem compromisso.",
      start: "Iniciar projeto",
      whats: "Falar no WhatsApp",
    },
    footer: { links: "Navegação", services: "Serviços", contact: "Contato", blurb: "Empresa de tecnologia especializada em desenvolvimento de software e soluções digitais." },
  },
  en: {
    nav: {
      about: "About",
      services: "Services",
      portfolio: "Work",
      argo: "ARGO PDV",
      contact: "Contact",
      primary: "Main",
      open: "Open menu",
      close: "Close menu",
    },
    hero: {
      badge: "Technology company · Feira de Santana, Brazil",
      lines: ["We turn ideas into", "digital experiences", "that are"],
      accent: "extraordinary.",
      lead: "Software development and digital solutions for companies, with refined design and solid engineering.",
      start: "Start a project",
      work: "See our work",
      scroll: "Scroll to explore",
      chips: ["Websites", "Systems", "Apps"],
      benefits: ["High-end UX/UI", "Optimized performance", "Close support", "Agile delivery"],
    },
    about: {
      eyebrow: "About AragãoDev",
      title: ["Technology", "company."],
      statement:
        "We are a technology company specialized in software development and digital solutions, with refined design, performance and close support, across Brazil.",
      pillars: [
        { k: "01", t: "Design with intent", d: "Clean interfaces, clear hierarchy and a finish that reflects the quality of your brand." },
        { k: "02", t: "Solid engineering", d: "Organized code and an architecture ready to grow with your business." },
        { k: "03", t: "A real partnership", d: "Direct conversation, a clear plan and follow-up from first contact to delivery." },
      ],
    },
    services: {
      eyebrow: "Services",
      title: "Tailor-made digital solutions, from design to deploy.",
      lead: "Platforms, systems, apps and automations shaped around your business, with modern technology and a premium finish.",
      items: [
        { t: "Professional websites", d: "Institutional and commercial websites and landing pages that are fast, beautiful and search-ready." },
        { t: "Custom systems", d: "Tailor-made solutions with admin panels, management and your business rules." },
        { t: "Apps", d: "Apps and digital platforms with a smooth mobile experience." },
        { t: "Online stores", d: "E-commerce built to convert, with a simple checkout and integrated payments." },
        { t: "Business automation", d: "Automated processes and operational tasks to save time and reduce errors." },
        { t: "SaaS platforms", d: "Complete digital products, from MVP to operation, with dashboards and user management." },
        { t: "Integrations & APIs", d: "Connections between systems, services and tools so everything works together." },
      ],
    },
    portfolio: {
      eyebrow: "Work",
      title: "Projects that give every business presence and efficiency.",
      lead: "A selection of work built for real brands and companies.",
      shorts: {
        "partiu-pizza": "Pizza delivery with a digital menu and mobile ordering.",
        "pizzaria-carioca": "Premium digital menu for a traditional pizzeria.",
        "pierre-onassis": "Cinematic landing page for a music producer.",
        "bruno-toquinho": "Digital presence for a composer and music producer.",
        "mana-pizzaria": "Internal dashboard for orders and operations.",
        "sistema-concessionarias": "Vehicle inventory, leads, and commercial negotiation tracking.",
      } as Record<string, string>,
    },
    argo: {
      eyebrow: "In-house product",
      brand: "by AragãoDev",
      lead: "Complete business management system with POS, inventory, sales, purchasing, records and operational control in a single environment.",
      modules: [
        { t: "Commercial management", d: "Your commercial operation organized in one place." },
        { t: "POS", d: "A checkout front-end for fast selling." },
        { t: "Inventory", d: "Product control in one place." },
        { t: "Sales", d: "Track the sales of your operation." },
        { t: "Purchasing", d: "Record and organize your purchases." },
        { t: "Records", d: "Customers, products and data centralized." },
        { t: "Operational control", d: "A view of the daily routine to decide with clarity." },
      ],
      floats: { kpi: "Indicators", chart: "Performance", stock: "Inventory", flow: "Sales flow", note: "Actual system interface" },
      cta: "Discover the system",
      dashboard: "Management dashboard",
      alt: "ARGO PDV dashboard, AragãoDev's commercial management system",
    },
    why: {
      eyebrow: "Why us",
      title: "What you get when you work with AragãoDev.",
      items: [
        { t: "High-end UX/UI", d: "Interfaces designed to delight and to make every action easy." },
        { t: "Optimized performance", d: "Fast websites and systems, focused on Core Web Vitals." },
        { t: "Close support", d: "Direct service, with follow-up during and after delivery." },
        { t: "Agile delivery", d: "An organized process that takes your project off the paper without delay." },
        { t: "Service across Brazil", d: "Based in Feira de Santana, Bahia, serving companies anywhere." },
        { t: "No-obligation quote", d: "Share your idea and get a clear plan within 24 hours." },
      ],
    },
    closing: {
      eyebrow: "Let's talk",
      title: "Your next big idea can start right here.",
      body: "Tell us what you need. We reply within 24 hours with a clear plan and a no-obligation quote.",
      start: "Start a project",
      whats: "Chat on WhatsApp",
    },
    footer: { links: "Navigation", services: "Services", contact: "Contact", blurb: "Technology company specialized in software development and digital solutions." },
  },
} satisfies Record<Locale, unknown>;

export type HomeCopy = (typeof homeCopy)["pt"];
