import { Code2, Globe, Layers, Smartphone, Workflow, type LucideIcon } from "lucide-react";
import { contact } from "@/lib/data";

/** Campanha temporária. Desative sem alterar código com NEXT_PUBLIC_CAMPAIGN=off. */
export const BLACK_NATAL_ACTIVE = process.env.NEXT_PUBLIC_CAMPAIGN !== "off";

export const CAMPAIGN_NAME = "BLACK DE NATAL ARAGÃODEV";
export const CAMPAIGN_ID = "black-natal";
export const CAMPAIGN_SERVICES_ID = "black-natal-servicos";

type Locale = "pt" | "en";

export const campaignServices: {
  id: string;
  icon: LucideIcon;
  pt: { name: string; text: string };
  en: { name: string; text: string };
}[] = [
  {
    id: "sites",
    icon: Globe,
    pt: { name: "Desenvolvimento de sites", text: "Sites profissionais, institucionais, comerciais e landing pages." },
    en: { name: "Website development", text: "Professional, institutional and commercial websites, plus landing pages." },
  },
  {
    id: "sistemas",
    icon: Code2,
    pt: { name: "Sistemas personalizados", text: "Soluções sob medida para empresas, com painéis administrativos, gestão e automações." },
    en: { name: "Custom systems", text: "Tailor-made business solutions with admin panels, management and automations." },
  },
  {
    id: "apps",
    icon: Smartphone,
    pt: { name: "Aplicativos", text: "Desenvolvimento de aplicativos e plataformas digitais." },
    en: { name: "Apps", text: "Development of apps and digital platforms." },
  },
  {
    id: "automacoes",
    icon: Workflow,
    pt: { name: "Automações empresariais", text: "Automatização de processos, integrações e tarefas operacionais." },
    en: { name: "Business automation", text: "Process automation, integrations and operational tasks." },
  },
  {
    id: "saas",
    icon: Layers,
    pt: { name: "Plataformas SaaS", text: "Desenvolvimento de plataformas digitais e soluções por assinatura." },
    en: { name: "SaaS platforms", text: "Development of digital platforms and subscription-based solutions." },
  },
];

/** WhatsApp oficial (número já configurado no projeto) com mensagem da campanha. */
export function buildCampaignWhatsAppUrl(locale: Locale, serviceName?: string) {
  const pt = serviceName
    ? `Olá! Vi a campanha ${CAMPAIGN_NAME} no site e tenho interesse em: ${serviceName}.`
    : `Olá! Vi a campanha ${CAMPAIGN_NAME} no site e gostaria de falar com um especialista.`;
  const en = serviceName
    ? `Hi! I saw the ${CAMPAIGN_NAME} campaign on the website and I'm interested in: ${serviceName}.`
    : `Hi! I saw the ${CAMPAIGN_NAME} campaign on the website and would like to talk to a specialist.`;
  return `${contact.whatsapp.url}?text=${encodeURIComponent(locale === "en" ? en : pt)}`;
}

export const campaignCopy = {
  pt: {
    kicker: "Campanha de fim de ano",
    subtitle: "Seu próximo projeto pode começar com uma oportunidade especial.",
    text: "Transforme sua ideia em um site, sistema ou aplicativo profissional.",
    primary: "QUERO APROVEITAR",
    secondary: "FALAR COM ESPECIALISTA",
    sectionLabel: "Serviços participantes",
    sectionTitle: "Escolha por onde começar.",
    sectionText: "Cinco frentes da AragãoDev reunidas na campanha. Fale com um especialista e conheça as condições.",
    serviceCta: "Falar sobre este serviço",
    badge: "Black de Natal",
    badgeCta: "Conheça a campanha",
  },
  en: {
    kicker: "Year-end campaign",
    subtitle: "Your next project can start with a special opportunity.",
    text: "Turn your idea into a professional website, system or app.",
    primary: "I WANT IN",
    secondary: "TALK TO A SPECIALIST",
    sectionLabel: "Participating services",
    sectionTitle: "Choose where to start.",
    sectionText: "Five AragãoDev fronts gathered in the campaign. Talk to a specialist and learn the terms.",
    serviceCta: "Talk about this service",
    badge: "Black de Natal",
    badgeCta: "See the campaign",
  },
} as const;
