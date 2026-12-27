import {
  Code2,
  Globe,
  Layers,
  LineChart,
  Palette,
  Smartphone,
} from "lucide-react";

export const navLinks = [
  { label: "Projetos", href: "#projetos" },
  { label: "Serviços", href: "#servicos" },
];

export const contact = {
  email: "contato@aragaodev.com",
  whatsapp: {
    url: "https://wa.me/5571981579082",
    display: "(71) 98157-9082",
  },
  instagram: {
    url: "https://www.instagram.com/aragao_Dev/",
    display: "@aragao_Dev",
  },
};

export const stats = [
  { value: 120, suffix: "+", label: "Projetos entregues", description: "Soluções digitais de alto impacto" },
  { value: 99, suffix: "%", label: "Performance", description: "Core Web Vitals otimizados" },
  { value: 100, suffix: "%", label: "Responsividade", description: "Experiência perfeita em qualquer tela" },
  { value: 24, suffix: "/7", label: "Suporte", description: "Acompanhamento contínuo e dedicado" },
];

export type ProjectGalleryItem = {
  src: string;
  alt: string;
  caption?: string;
  fit?: "cover" | "contain";
  bg?: string;
  aspect?: "3/2" | "16/10" | "16/9";
  padding?: boolean;
};

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  gradient: string;
  image: string;
  url: string;
  metrics: Record<string, string>;
  imageFit?: "cover" | "contain";
  imageBg?: string;
  heroImage?: string;
  heroImageAspect?: "square" | "wide";
  /** Tela padronizada (16:10) exibida nos mockups do portfólio. */
  screen: string;
  /** Cor de acento da marca (usada apenas como brilho sutil). */
  accent: string;
  /** Logomarca oficial (opcional) e nome em duas partes: [branco, laranja]. */
  logo?: string;
  wordmark?: [string, string];
  gallery: ProjectGalleryItem[];
};

export const projects: Project[] = [
  {
    id: "argo-pdv",
    screen: "/projects/argo-pdv/screen-real.webp",
    accent: "#ff6a00",
    logo: "/projects/argo-pdv/logo.webp",
    wordmark: ["ARGO", "PDV"],
    title: "ARGO PDV",
    category: "Sistema de Gestão",
    description:
      "Sistema completo de gestão comercial, com PDV, controle de estoque, vendas, financeiro e relatórios em um único ambiente.",
    tags: ["Next.js", "PDV", "Gestão"],
    gradient: "from-orange-500/30 via-orange-700/20 to-stone-900/20",
    image: "/projects/argo-pdv/logo.webp",
    imageFit: "contain",
    imageBg: "#0e0c0a",
    heroImage: "/projects/argo-pdv/logo.webp",
    url: "https://argopdv.com.br",
    metrics: { Módulos: "7", Tipo: "Gestão", Foco: "Operação" },
    gallery: [
      {
        src: "/projects/argo-pdv/screen-real.webp",
        alt: "Dashboard do ARGO PDV, sistema de gestão comercial",
        caption: "Painel de gestão",
        fit: "cover",
        bg: "#0e0c0a",
        aspect: "16/10",
        padding: false,
      },
    ],
  },
  {
    id: "sou-dono-marcas",
    screen: "/projects/sou-dono-marcas/screen.webp",
    accent: "#9bd324",
    title: "Sou Dono Marcas",
    category: "Site Institucional",
    description:
      "Site institucional para registro de marcas e patentes, com apresentação dos serviços, etapas do processo, equipe, perguntas frequentes, versão em inglês e contato direto por WhatsApp.",
    tags: ["Next.js", "Site Institucional", "UI/UX"],
    gradient: "from-lime-400/30 via-sky-700/30 to-blue-950/20",
    image: "/projects/sou-dono-marcas-logo.webp",
    imageFit: "contain",
    imageBg: "#0b2a4a",
    url: "https://www.soudonomarcas.com/",
    metrics: { Idiomas: "PT / EN", Tipo: "Institucional", Foco: "Contato" },
    gallery: [
      {
        src: "/projects/sou-dono-marcas/screen.webp",
        alt: "Site Sou Dono Marcas",
        caption: "Site institucional",
        fit: "cover",
        bg: "#0b2a4a",
        aspect: "16/10",
        padding: false,
      },
    ],
  },
  {
    id: "geraldo-guerra",
    screen: "/projects/geraldo-guerra/screen.webp",
    accent: "#c9b08a",
    title: "Geraldo Guerra",
    category: "Site Institucional",
    description:
      "Site institucional para escritório de advocacia, com áreas de atuação, equipe, valores, versão em inglês e canal de contato, em uma identidade sóbria e sofisticada.",
    tags: ["Next.js", "Site Institucional", "UI/UX"],
    gradient: "from-amber-700/30 via-stone-700/30 to-black/20",
    image: "/projects/geraldo-guerra-logo.webp",
    imageFit: "contain",
    imageBg: "#1a120d",
    url: "https://www.geraldoguerra.com/",
    metrics: { Idiomas: "PT / EN", Tipo: "Institucional", Foco: "Contato" },
    gallery: [
      {
        src: "/projects/geraldo-guerra/screen.webp",
        alt: "Site Geraldo Guerra",
        caption: "Site institucional",
        fit: "cover",
        bg: "#1a120d",
        aspect: "16/10",
        padding: false,
      },
    ],
  },
  {
    id: "filmae-rec",
    screen: "/projects/filmae-rec/screen-2.webp",
    accent: "#c9a97a",
    title: "FILMAÊ REC",
    category: "Site Institucional",
    description:
      "Site institucional para produtora audiovisual, com apresentação em vídeo, manifesto, trabalhos, serviços de filmagem, fotografia e captação com drone, e canal de contato.",
    tags: ["Next.js", "Site Institucional", "UI/UX"],
    gradient: "from-amber-700/30 via-stone-800/30 to-black/30",
    image: "/projects/filmae-rec-logo.webp",
    imageFit: "contain",
    imageBg: "#0b0908",
    url: "https://filmae-rec.vercel.app/",
    metrics: { Tipo: "Institucional", Segmento: "Audiovisual", Foco: "Contato" },
    gallery: [
      {
        src: "/projects/filmae-rec/screen-2.webp",
        alt: "Site FILMAÊ REC",
        caption: "Site institucional",
        fit: "cover",
        bg: "#0b0908",
        aspect: "16/10",
        padding: false,
      },
    ],
  },
  {
    id: "realeza-do-sertao",
    screen: "/projects/realeza-do-sertao/screen.webp",
    accent: "#c4622d",
    title: "Realeza do Sertão",
    category: "E-commerce",
    description:
      "Loja virtual de moda feminina, com coleções, categorias de produtos, busca, lista de desejos, carrinho e identidade visual inspirada na essência do sertão.",
    tags: ["Next.js", "E-commerce", "UI/UX"],
    gradient: "from-orange-600/40 via-amber-500/30 to-stone-700/20",
    image: "/projects/realeza-do-sertao-logo.webp",
    imageFit: "contain",
    imageBg: "#f9f3ea",
    url: "https://www.realezadosertao.com.br/",
    metrics: { Tipo: "Loja virtual", Segmento: "Moda", Foco: "Vendas" },
    gallery: [
      {
        src: "/projects/realeza-do-sertao/screen.webp",
        alt: "Loja virtual Realeza do Sertão",
        caption: "Loja virtual",
        fit: "cover",
        bg: "#f9f3ea",
        aspect: "16/10",
        padding: false,
      },
    ],
  },
  {
    id: "meowe",
    screen: "/projects/meowe/screen.webp",
    accent: "#2f6fe0",
    title: "MEOWE",
    category: "E-commerce",
    description:
      "Loja virtual de marca de bonés, com página de produto, escolha de cores, carrinho, acompanhamento de pedido e assistente na página.",
    tags: ["Next.js", "E-commerce", "UI/UX"],
    gradient: "from-sky-400/40 via-blue-500/30 to-indigo-400/20",
    image: "/projects/meowe-logo.webp",
    imageFit: "contain",
    imageBg: "#e6f0ff",
    url: "https://meowe-jade.vercel.app/",
    metrics: { Tipo: "Loja virtual", Segmento: "Moda", Foco: "Vendas" },
    gallery: [
      {
        src: "/projects/meowe/screen.webp",
        alt: "Loja virtual MEOWE",
        caption: "Loja virtual",
        fit: "cover",
        bg: "#e6f0ff",
        aspect: "16/10",
        padding: false,
      },
    ],
  },
  {
    id: "pierre-onassis",
    screen: "/projects/pierre-onassis/screen.webp",
    accent: "#aeb4c4",
    title: "Pierre Onassis",
    category: "Landing Page",
    description:
      "Landing page premium de contato para produtor musical, com portfólio de produções, serviços, integração WhatsApp e identidade visual cinematográfica.",
    tags: ["Next.js", "Landing Page", "UI/UX"],
    gradient: "from-violet-500/40 via-purple-600/30 to-amber-500/20",
    image: "/projects/pierre-onassis-logo-hero.png",
    heroImage: "/projects/pierre-onassis-logo-hero.png",
    heroImageAspect: "wide",
    imageFit: "contain",
    imageBg: "#000000",
    url: "https://www.pierreonassis.com/",
    metrics: { Experiência: "10+ anos", Tipo: "Landing", Foco: "Contato" },
    gallery: [
      {
        src: "/projects/pierre-onassis/01-landing.png",
        alt: "Landing page Pierre Onassis",
        caption: "Landing page premium",
        fit: "cover",
        bg: "#0a0a0a",
        aspect: "3/2",
        padding: false,
      },
    ],
  },
  {
    id: "bruno-toquinho",
    screen: "/projects/bruno-toquinho/screen.webp",
    accent: "#4f6bff",
    title: "Bruno Toquinho",
    category: "Landing Page",
    description:
      "Landing page premium de contato para compositor e produtor musical, com sucessos, portfólio de artistas, estilos musicais e integração WhatsApp.",
    tags: ["Next.js", "Landing Page", "UI/UX"],
    gradient: "from-amber-500/40 via-orange-500/30 to-red-500/20",
    image: "/projects/bruno-toquinho-logo.svg",
    imageFit: "contain",
    imageBg: "#0a0a0a",
    url: "https://brunotoquinho.vercel.app/",
    metrics: { Músicas: "100+", Carreira: "20+ anos", Foco: "Contato" },
    gallery: [
      {
        src: "/projects/bruno-toquinho/01-landing.jpg",
        alt: "Landing page Bruno Toquinho",
        caption: "Landing page premium",
        fit: "cover",
        bg: "#0a0a0a",
        aspect: "3/2",
        padding: false,
      },
    ],
  },
  {
    id: "mana-pizzaria",
    screen: "/projects/mana-pizzaria/screen.webp",
    accent: "#2fb36d",
    title: "Mana Pizzaria",
    category: "Sistema Administrativo",
    description:
      "Painel administrativo interno para gestão de pedidos, produtos, estoque, financeiro e relatórios — com dashboard em tempo real e operação centralizada.",
    tags: ["Next.js", "Dashboard", "SaaS"],
    gradient: "from-green-500/40 via-yellow-500/30 to-red-500/20",
    image: "/projects/mana-pizzaria-logo.webp",
    imageFit: "contain",
    imageBg: "#030303",
    url: "https://manapizzaria.vercel.app/",
    metrics: { Módulos: "6+", Tipo: "Admin", Foco: "Gestão" },
    gallery: [
      {
        src: "/projects/mana-pizzaria/02-admin.jpg",
        alt: "Painel administrativo Mana Pizzaria",
        caption: "Painel administrativo",
        fit: "cover",
        bg: "#0a0a0a",
        aspect: "3/2",
        padding: false,
      },
    ],
  },
  {
    id: "sistema-concessionarias",
    screen: "/projects/sistema-concessionarias/cover.webp",
    accent: "#3b82c4",
    title: "Sistema para Concessionárias",
    category: "Sistema Automotivo",
    description:
      "Solução digital para concessionárias, com gerenciamento de veículos, controle de estoque, gestão de interessados e acompanhamento de negociações comerciais.",
    tags: ["Next.js", "Dashboard", "CRM"],
    gradient: "from-slate-400/30 via-zinc-600/20 to-black/20",
    image: "/projects/sistema-concessionarias/cover.webp",
    imageFit: "cover",
    imageBg: "#0a0d12",
    heroImage: "/projects/sistema-concessionarias/icon.webp",
    url: "",
    metrics: { Módulos: "6", Tipo: "Comercial", Foco: "Vendas" },
    gallery: [
      {
        src: "/projects/sistema-concessionarias/cover.webp",
        alt: "Dashboard do sistema para concessionárias",
        caption: "Painel comercial",
        fit: "cover",
        bg: "#0a0d12",
        aspect: "16/10",
        padding: false,
      },
    ],
  },
  {
    id: "partiu-pizza",
    screen: "/projects/partiu-pizza/screen.webp",
    accent: "#ff7a18",
    title: "#PartiuPizza",
    category: "Delivery",
    description:
      "Plataforma de delivery de pizzas com cardápio digital, produtos em destaque, carrinho e pedidos — tudo otimizado para mobile.",
    tags: ["React", "Delivery", "PWA"],
    gradient: "from-orange-500/40 via-red-500/30 to-rose-500/20",
    image: "/projects/partiu-pizza-logo.png",
    imageFit: "contain",
    imageBg: "#FF8A16",
    url: "https://partiu-pizza.vercel.app/",
    metrics: { Entrega: "45 min", Nota: "4.8", Tipo: "Delivery" },
    gallery: [
      {
        src: "/projects/partiu-pizza/02-admin.png",
        alt: "Painel administrativo Partiu Pizza",
        caption: "Painel administrativo",
        fit: "cover",
        bg: "#0a0a0a",
        aspect: "3/2",
        padding: false,
      },
    ],
  },
  {
    id: "pizzaria-carioca",
    screen: "/projects/pizzaria-carioca/screen.webp",
    accent: "#e53935",
    title: "Pizzaria Carioca",
    category: "Cardápio Digital",
    description:
      "Cardápio digital premium para pizzaria tradicional, com destaques, formas de pagamento, endereço integrado e experiência completa de pedido.",
    tags: ["Next.js", "Cardápio", "Mobile First"],
    gradient: "from-amber-500/40 via-orange-600/30 to-red-600/20",
    image: "/projects/pizzaria-carioca-logo.webp",
    imageFit: "contain",
    imageBg: "#F2F4F3",
    url: "https://pizzariacarioca.vercel.app/",
    metrics: { Entrega: "60 min", Nota: "4.8", Desde: "2015" },
    gallery: [
      {
        src: "/projects/pizzaria-carioca/02-admin.png",
        alt: "Painel administrativo Pizzaria Carioca",
        caption: "Painel administrativo",
        fit: "cover",
        bg: "#0a0a0a",
        aspect: "3/2",
        padding: false,
      },
    ],
  },
];

export const services = [
  {
    icon: Code2,
    title: "Desenvolvimento Web",
    description:
      "Aplicações web de alta performance com arquitetura escalável, código limpo e as melhores práticas do mercado.",
  },
  {
    icon: Smartphone,
    title: "Apps Mobile",
    description:
      "Experiências mobile nativas e híbridas com UX impecável, performance otimizada e integração completa.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Interfaces premium que convertem. Design systems consistentes, prototipagem e testes de usabilidade.",
  },
  {
    icon: Layers,
    title: "Sistemas SaaS",
    description:
      "Plataformas completas do MVP ao scale-up, com multi-tenancy, billing e dashboards administrativos.",
  },
  {
    icon: Globe,
    title: "E-commerce",
    description:
      "Lojas virtuais otimizadas para conversão, com checkout fluido, SEO avançado e integrações de pagamento.",
  },
  {
    icon: LineChart,
    title: "Consultoria Tech",
    description:
      "Auditoria de código, otimização de performance, arquitetura de sistemas e estratégia digital.",
  },
];


export const footerLinks = {
  company: [
    { label: "Projetos", href: "#projetos" },
    { label: "Serviços", href: "#servicos" },
  ],
  services: [
    { label: "Desenvolvimento Web", href: "#servicos" },
    { label: "Apps Mobile", href: "#servicos" },
    { label: "UI/UX Design", href: "#servicos" },
    { label: "Consultoria", href: "#servicos" },
  ],
  contact: [
    { label: contact.email, href: `mailto:${contact.email}` },
    { label: contact.whatsapp.display, href: contact.whatsapp.url },
    { label: contact.instagram.display, href: contact.instagram.url },
  ],
};
