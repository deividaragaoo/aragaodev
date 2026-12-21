import type { Locale } from "@/lib/i18n";

/** Textos das cenas. Tudo reaproveita informações já existentes no site (serviços, pilares, módulos). */
export const sceneCopy = {
  pt: {
    entry: {
      title: ["Não desenvolvemos", "apenas tecnologia."],
      accent: "Construímos o próximo passo do seu negócio.",
      world: ["Tecnologia complexa,", "entregue com simplicidade."],
      worldTag: "O mundo digital",
    },
    engine: {
      eyebrow: "Digital engine",
      title: "Arquitetura digital, camada por camada.",
      note: "Representação ilustrativa",
      layers: [
        { k: "Development", d: "Sites, sistemas e aplicativos sob medida para o seu negócio." },
        { k: "Software Architecture", d: "Código organizado e arquitetura preparada para crescer junto com o negócio." },
        { k: "Automation", d: "Processos e tarefas operacionais automatizados para ganhar tempo e reduzir erros." },
        { k: "Digital Products", d: "Plataformas SaaS completas, do MVP à operação, com dashboards e gestão de usuários." },
        { k: "Performance", d: "Sites e sistemas rápidos, com foco em Core Web Vitals." },
        { k: "Integration", d: "Conexão entre sistemas, serviços e ferramentas para que tudo trabalhe junto." },
      ],
    },
    eco: { eyebrow: "Serviços", title: ["Serviços como", "um ecossistema."], core: "AragãoDev" },
    works: { eyebrow: "Selected works", hint: "Role para navegar" },
    final: { title: ["Vamos construir", "algo", "extraordinário?"], start: "Iniciar projeto", whats: "Falar no WhatsApp" },
    launch: { title: ["Seu próximo projeto", "começa aqui."] },
  },
  en: {
    entry: {
      title: ["We don't just develop", "technology."],
      accent: "We build your business's next step.",
      world: ["Complex technology,", "delivered with simplicity."],
      worldTag: "The digital world",
    },
    engine: {
      eyebrow: "Digital engine",
      title: "Digital architecture, layer by layer.",
      note: "Illustrative representation",
      layers: [
        { k: "Development", d: "Custom websites, systems and apps built for your business." },
        { k: "Software Architecture", d: "Organized code and an architecture ready to grow with your business." },
        { k: "Automation", d: "Operational processes and tasks automated to save time and reduce errors." },
        { k: "Digital Products", d: "Complete SaaS platforms, from MVP to operation, with dashboards and user management." },
        { k: "Performance", d: "Fast websites and systems, focused on Core Web Vitals." },
        { k: "Integration", d: "Connecting systems, services and tools so everything works together." },
      ],
    },
    eco: { eyebrow: "Services", title: ["Services as", "an ecosystem."], core: "AragãoDev" },
    works: { eyebrow: "Selected works", hint: "Scroll to navigate" },
    final: { title: ["Let's build", "something", "extraordinary?"], start: "Start a project", whats: "Chat on WhatsApp" },
    launch: { title: ["Your next project", "starts here."] },
  },
} satisfies Record<Locale, unknown>;
