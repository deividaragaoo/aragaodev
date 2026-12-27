export const LOCALES = ["pt", "en"] as const;
export const THEMES = ["dark", "light"] as const;

export type Locale = (typeof LOCALES)[number];
export type Theme = (typeof THEMES)[number];

export const LOCALE_COOKIE = "aragao-lang";
export const THEME_COOKIE = "aragao-theme";

export function isLocale(value: unknown): value is Locale {
  return value === "pt" || value === "en";
}

export function isTheme(value: unknown): value is Theme {
  return value === "dark" || value === "light";
}

export function parseLocale(value: unknown): Locale {
  return isLocale(value) ? value : "pt";
}

export function parseTheme(value: unknown): Theme {
  return isTheme(value) ? value : "dark";
}

export function htmlLang(locale: Locale) {
  return locale === "en" ? "en" : "pt-BR";
}

const metricLabels = {
  pt: {
    Pedidos: "Pedidos",
    Entrega: "Entrega",
    Desde: "Desde",
    Nota: "Nota",
    Tipo: "Tipo",
    Experiência: "Experiência",
    Foco: "Foco",
    Músicas: "Músicas",
    Carreira: "Carreira",
    Módulos: "Módulos",
    Segmento: "Segmento",
    Local: "Local",
  },
  en: {
    Pedidos: "Orders",
    Entrega: "Delivery",
    Desde: "Since",
    Nota: "Rating",
    Tipo: "Type",
    Experiência: "Experience",
    Foco: "Focus",
    Músicas: "Songs",
    Carreira: "Career",
    Módulos: "Modules",
    Segmento: "Segment",
    Local: "Location",
  },
} as const;

const projectCopy = {
  "argo-pdv": {
    pt: {
      category: "Sistema de Gestão",
      description:
        "Sistema completo de gestão comercial, com PDV, controle de estoque, vendas, financeiro e relatórios em um único ambiente.",
      caption: "Painel de gestão",
    },
    en: {
      category: "Management System",
      description:
        "Complete business management system with POS, inventory control, sales, finance and reports in a single environment.",
      caption: "Management dashboard",
    },
  },
  "partiu-pizza": {
    pt: {
      category: "Delivery",
      description:
        "Plataforma de delivery de pizzas com cardápio digital, produtos em destaque, carrinho e pedidos — tudo otimizado para mobile.",
      caption: "Painel administrativo",
    },
    en: {
      category: "Delivery",
      description:
        "Pizza delivery platform with a digital menu, featured products, cart, and orders — fully optimized for mobile.",
      caption: "Admin dashboard",
    },
  },
  "pizzaria-carioca": {
    pt: {
      category: "Cardápio Digital",
      description:
        "Cardápio digital premium para pizzaria tradicional, com destaques, formas de pagamento, endereço integrado e experiência completa de pedido.",
      caption: "Painel administrativo",
    },
    en: {
      category: "Digital Menu",
      description:
        "Premium digital menu for a traditional pizzeria, with highlights, payment methods, integrated address, and a complete ordering experience.",
      caption: "Admin dashboard",
    },
  },
  "sou-dono-marcas": {
    pt: {
      category: "Site Institucional",
      description:
        "Site institucional para registro de marcas e patentes, com apresentação dos serviços, etapas do processo, equipe, perguntas frequentes, versão em inglês e contato direto por WhatsApp.",
      caption: "Site institucional",
    },
    en: {
      category: "Corporate Website",
      description:
        "Corporate website for trademark and patent registration, with services, process steps, team, FAQ, an English version and direct WhatsApp contact.",
      caption: "Corporate website",
    },
  },
  "geraldo-guerra": {
    pt: {
      category: "Site Institucional",
      description:
        "Site institucional para escritório de advocacia, com áreas de atuação, equipe, valores, versão em inglês e canal de contato, em uma identidade sóbria e sofisticada.",
      caption: "Site institucional",
    },
    en: {
      category: "Corporate Website",
      description:
        "Corporate website for a law firm, with practice areas, team, values, an English version and a contact channel, in a sober and sophisticated identity.",
      caption: "Corporate website",
    },
  },
  "filmae-rec": {
    pt: {
      category: "Site Institucional",
      description:
        "Site institucional para produtora audiovisual, com apresentação em vídeo, manifesto, trabalhos, serviços de filmagem, fotografia e captação com drone, e canal de contato.",
      caption: "Site institucional",
    },
    en: {
      category: "Corporate Website",
      description:
        "Corporate website for an audiovisual production company, with a video intro, manifesto, work, filming, photography and drone services, and a contact channel.",
      caption: "Corporate website",
    },
  },
  "realeza-do-sertao": {
    pt: {
      category: "E-commerce",
      description:
        "Loja virtual de moda feminina, com coleções, categorias de produtos, busca, lista de desejos, carrinho e identidade visual inspirada na essência do sertão.",
      caption: "Loja virtual",
    },
    en: {
      category: "E-commerce",
      description:
        "Women's fashion online store, with collections, product categories, search, wishlist, cart and a visual identity inspired by the essence of the sertão.",
      caption: "Online store",
    },
  },
  "meowe": {
    pt: {
      category: "E-commerce",
      description:
        "Loja virtual de marca de bonés, com página de produto, escolha de cores, carrinho, acompanhamento de pedido e assistente na página.",
      caption: "Loja virtual",
    },
    en: {
      category: "E-commerce",
      description:
        "Online store for a cap brand, with a product page, color selection, cart, order tracking and an on-page assistant.",
      caption: "Online store",
    },
  },
  "pierre-onassis": {
    pt: {
      category: "Landing Page",
      description:
        "Landing page premium de contato para produtor musical, com portfólio de produções, serviços, integração WhatsApp e identidade visual cinematográfica.",
      caption: "Landing page premium",
    },
    en: {
      category: "Landing Page",
      description:
        "Premium contact landing page for a music producer, with a production portfolio, services, WhatsApp integration, and a cinematic visual identity.",
      caption: "Premium landing page",
    },
  },
  "bruno-toquinho": {
    pt: {
      category: "Landing Page",
      description:
        "Landing page premium de contato para compositor e produtor musical, com sucessos, portfólio de artistas, estilos musicais e integração WhatsApp.",
      caption: "Landing page premium",
    },
    en: {
      category: "Landing Page",
      description:
        "Premium contact landing page for a composer and music producer, with hits, artist portfolio, music styles, and WhatsApp integration.",
      caption: "Premium landing page",
    },
  },
  "mana-pizzaria": {
    pt: {
      category: "Sistema Administrativo",
      description:
        "Painel administrativo interno para gestão de pedidos, produtos, estoque, financeiro e relatórios — com dashboard em tempo real e operação centralizada.",
      caption: "Painel administrativo",
    },
    en: {
      category: "Admin System",
      description:
        "Internal admin panel for orders, products, inventory, finance, and reports — with a real-time dashboard and centralized operations.",
      caption: "Admin dashboard",
    },
  },
  "sistema-concessionarias": {
    pt: {
      category: "Sistema Automotivo",
      description:
        "Solução digital para concessionárias, com gerenciamento de veículos, controle de estoque, gestão de interessados e acompanhamento de negociações comerciais.",
      caption: "Painel comercial",
    },
    en: {
      category: "Automotive System",
      description:
        "Digital solution for dealerships, with vehicle management, inventory control, lead handling, and commercial negotiation tracking.",
      caption: "Commercial dashboard",
    },
  },
} as const;

export const dictionary = {
  pt: {
    nav: {
      projects: "Projetos",
      services: "Serviços",
      contact: "Contato",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      primary: "Principal",
    },
    controls: {
      language: "Idioma",
      portuguese: "Português",
      english: "Inglês",
      theme: "Aparência",
      dark: "Modo escuro",
      light: "Modo claro",
    },
    hero: {
      badge: "Empresa de Tecnologia • Atendimento em todo o Brasil",
      titleLead: "Produtos digitais",
      titleMid: "com padrão ",
      titleAccent: "premium",
      subtitle:
        "Desenvolvemos sites, sistemas e plataformas digitais para empresas — com design refinado e performance de elite.",
      startProject: "Iniciar projeto",
      seeWork: "Ver trabalhos",
      benefits: [
        "UX/UI de Alto Nível",
        "Performance Otimizada",
        "Suporte Próximo",
        "Entregas Ágeis",
      ],
    },
    dashboard: {
      nav: ["Projetos", "Serviços", "Sobre", "Contato"],
      contact: "Contato",
      title: "Desempenho ",
      titleAccent: "em cada detalhe",
      body: "Design refinado, engenharia sólida e resultados mensuráveis em cada entrega.",
      cta: "Iniciar projeto",
      tech: "Tecnologias modernas",
      cards: [
        {
          label: "Performance",
          description: "Core Web Vitals otimizados",
        },
        {
          label: "Segurança",
          description: "Proteção em cada camada",
        },
        {
          label: "Escalabilidade",
          description: "Arquitetura preparada",
        },
      ],
    },
    clients: {
      label: "Experiência que gera resultados",
      prev: "Cliente anterior",
      next: "Próximo cliente",
      viewProject: "Ver detalhes do projeto",
    },
    projects: {
      label: "Trabalhos",
      title: "Alguns dos meus projetos selecionados",
      description:
        "Experiências digitais reais entregues para marcas que exigem excelência.",
      viewDetails: "Ver galeria e detalhes →",
    },
    services: {
      label: "Serviços",
      title: "O que fazemos",
      description:
        "Desenvolvimento de sites, sistemas, aplicativos e automações empresariais sob medida, do design ao deploy.",
      items: [
        {
          title: "Desenvolvimento Web",
          description:
            "Aplicações web de alta performance com arquitetura escalável, código limpo e as melhores práticas do mercado.",
        },
        {
          title: "Apps Mobile",
          description:
            "Experiências mobile nativas e híbridas com UX impecável, performance otimizada e integração completa.",
        },
        {
          title: "UI/UX Design",
          description:
            "Interfaces premium que convertem. Design systems consistentes, prototipagem e testes de usabilidade.",
        },
        {
          title: "Sistemas SaaS",
          description:
            "Plataformas completas do MVP ao scale-up, com multi-tenancy, billing e dashboards administrativos.",
        },
        {
          title: "E-commerce",
          description:
            "Lojas virtuais otimizadas para conversão, com checkout fluido, SEO avançado e integrações de pagamento.",
        },
        {
          title: "Consultoria Tech",
          description:
            "Auditoria de código, otimização de performance, arquitetura de sistemas e estratégia digital.",
        },
      ],
    },
    cta: {
      label: "03 — Contato",
      title: "Vamos construir algo",
      titleAccent: "extraordinário",
      body: "Conte sua ideia. Respondemos em até 24 horas com um plano claro e orçamento sem compromisso.",
      schedule: "Agendar conversa",
      portfolio: "Ver portfólio",
    },
    footer: {
      blurb: "Empresa de tecnologia especializada em desenvolvimento de software e soluções digitais.",
      links: "Links",
      services: "Serviços",
      contact: "Contato",
      email: "E-mail",
      nationwide: "Feira de Santana, Bahia — atendimento em todo o Brasil",
      serviceItems: [
        "Desenvolvimento Web",
        "Apps Mobile",
        "UI/UX Design",
        "Consultoria",
      ],
    },
    contactPanel: {
      kicker: "Contato",
      title: "Como podemos te chamar?",
      body: "Informe seu nome para iniciarmos a conversa no WhatsApp com sua mensagem personalizada.",
      name: "Nome",
      placeholder: "Seu nome",
      submit: "Entrar em contato",
      close: "Fechar",
      closePanel: "Fechar painel de contato",
    },
    modal: {
      close: "Fechar modal",
      viewMobile: "Ver site no celular",
      contact: "Entrar em contato",
    },
    preview: {
      loading: "Carregando site...",
      failed: "Não foi possível exibir o preview aqui.",
      openTab: "Abrir site em nova aba",
      close: "Fechar preview",
      back: "Voltar",
      newTab: "Nova aba",
      backPortfolio: "Voltar ao portfólio",
      openNewTab: "Abrir em nova aba",
    },
    agent: {
      title: "Assistente virtual",
      minimize: "Minimizar assistente",
      open: "Abrir assistente virtual",
      close: "Minimizar assistente virtual",
      whatsapp: "Chamar no WhatsApp",
      messages: [
        "Vamos fechar um projeto?",
        "Posso te ajudar a tirar sua ideia do papel.",
        "Respondo rápido no WhatsApp.",
        "Tecnologia que transforma negócios.",
      ],
      whatsappMessage:
        "Olá! Vi o site da Aragão Dev e gostaria de fechar um projeto.",
    },
  },
  en: {
    nav: {
      projects: "Work",
      services: "Services",
      contact: "Contact",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      primary: "Primary",
    },
    controls: {
      language: "Language",
      portuguese: "Portuguese",
      english: "English",
      theme: "Appearance",
      dark: "Dark mode",
      light: "Light mode",
    },
    hero: {
      badge: "Technology Company • Serving companies across Brazil",
      titleLead: "Digital products",
      titleMid: "with a ",
      titleAccent: "premium",
      subtitle:
        "We build websites, systems, and digital platforms for companies — with refined design and elite performance.",
      startProject: "Start a project",
      seeWork: "See our work",
      benefits: [
        "High-end UX/UI",
        "Optimized performance",
        "Close support",
        "Agile delivery",
      ],
    },
    dashboard: {
      nav: ["Work", "Services", "About", "Contact"],
      contact: "Contact",
      title: "Performance ",
      titleAccent: "in every detail",
      body: "Refined design, solid engineering, and measurable results in every delivery.",
      cta: "Start a project",
      tech: "Modern stack",
      cards: [
        {
          label: "Performance",
          description: "Optimized Core Web Vitals",
        },
        {
          label: "Security",
          description: "Protection at every layer",
        },
        {
          label: "Scale",
          description: "Architecture built to grow",
        },
      ],
    },
    clients: {
      label: "Experience that drives results",
      prev: "Previous client",
      next: "Next client",
      viewProject: "View project details",
    },
    projects: {
      label: "Work",
      title: "A selection of my projects",
      description:
        "Real digital experiences delivered for brands that demand excellence.",
      viewDetails: "View gallery and details →",
    },
    services: {
      label: "Services",
      title: "What we do",
      description:
        "Custom websites, systems, apps and business automation, from design to deploy.",
      items: [
        {
          title: "Web Development",
          description:
            "High-performance web applications with scalable architecture, clean code, and industry best practices.",
        },
        {
          title: "Mobile Apps",
          description:
            "Native and hybrid mobile experiences with polished UX, optimized performance, and full integration.",
        },
        {
          title: "UI/UX Design",
          description:
            "Premium interfaces that convert. Consistent design systems, prototyping, and usability testing.",
        },
        {
          title: "SaaS Platforms",
          description:
            "Complete platforms from MVP to scale-up, with multi-tenancy, billing, and admin dashboards.",
        },
        {
          title: "E-commerce",
          description:
            "Conversion-optimized stores with a fluid checkout, advanced SEO, and payment integrations.",
        },
        {
          title: "Tech Consulting",
          description:
            "Code audits, performance optimization, systems architecture, and digital strategy.",
        },
      ],
    },
    cta: {
      label: "03 — Contact",
      title: "Let's build something",
      titleAccent: "extraordinary",
      body: "Tell us your idea. We reply within 24 hours with a clear plan and a no-obligation quote.",
      schedule: "Book a call",
      portfolio: "View portfolio",
    },
    footer: {
      blurb: "Technology company specialized in software development and digital solutions.",
      links: "Links",
      services: "Services",
      contact: "Contact",
      email: "Email",
      nationwide: "Feira de Santana, Bahia — serving companies across Brazil",
      serviceItems: [
        "Web Development",
        "Mobile Apps",
        "UI/UX Design",
        "Consulting",
      ],
    },
    contactPanel: {
      kicker: "Contact",
      title: "What should we call you?",
      body: "Enter your name so we can start the WhatsApp conversation with a personalized message.",
      name: "Name",
      placeholder: "Your name",
      submit: "Get in touch",
      close: "Close",
      closePanel: "Close contact panel",
    },
    modal: {
      close: "Close modal",
      viewMobile: "View site on mobile",
      contact: "Get in touch",
    },
    preview: {
      loading: "Loading site...",
      failed: "Couldn't display the preview here.",
      openTab: "Open site in a new tab",
      close: "Close preview",
      back: "Back",
      newTab: "New tab",
      backPortfolio: "Back to portfolio",
      openNewTab: "Open in a new tab",
    },
    agent: {
      title: "Virtual assistant",
      minimize: "Minimize assistant",
      open: "Open virtual assistant",
      close: "Minimize virtual assistant",
      whatsapp: "Chat on WhatsApp",
      messages: [
        "Shall we start a project?",
        "I can help you take your idea off the page.",
        "I reply quickly on WhatsApp.",
        "Technology that transforms businesses.",
      ],
      whatsappMessage:
        "Hi! I saw the Aragão Dev website and I'd like to start a project.",
    },
  },
} as const;

export type Dictionary = (typeof dictionary)[Locale];

export function getDictionary(locale: Locale): Dictionary {
  return dictionary[locale];
}

export function translateMetric(locale: Locale, label: string) {
  const table = metricLabels[locale];
  return table[label as keyof typeof table] ?? label;
}

export function getProjectCopy(id: string, locale: Locale) {
  const entry = projectCopy[id as keyof typeof projectCopy];
  if (!entry) return null;
  return entry[locale];
}
