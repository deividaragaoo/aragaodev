import { contact } from "@/lib/data";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const ORG_ID = `${SITE_URL}/#organization`;

/** Serviços exatamente como apresentados na página (seção Black de Natal / Serviços). */
const SERVICES = [
  { name: "Desenvolvimento de sites", description: "Sites e landing pages profissionais, rápidos e responsivos." },
  { name: "Sistemas personalizados", description: "Sistemas de gestão e ferramentas sob medida para a operação da empresa." },
  { name: "Aplicativos", description: "Aplicativos web e mobile para negócios." },
  { name: "Automações empresariais", description: "Automação de processos e integrações para empresas." },
  { name: "Plataformas SaaS", description: "Plataformas SaaS e sistemas multiusuário." },
];

export function JsonLd() {
  const graph = [
    {
      "@type": ["ProfessionalService", "Organization"],
      "@id": ORG_ID,
      name: SITE_NAME,
      alternateName: "Aragão Dev",
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/brand/icon-512.png`,
        width: 512,
        height: 512,
      },
      image: `${SITE_URL}/opengraph-image.png`,
      description: SITE_DESCRIPTION,
      slogan: "Tecnologia que transforma negócios.",
      email: contact.email,
      telephone: "+55-71-98157-9082",
      // Sem endereço de rua: apenas a localização comercial (cidade/estado/país).
      address: {
        "@type": "PostalAddress",
        addressLocality: "Feira de Santana",
        addressRegion: "BA",
        addressCountry: "BR",
      },
      areaServed: [
        { "@type": "City", name: "Feira de Santana" },
        { "@type": "AdministrativeArea", name: "Bahia" },
        { "@type": "Country", name: "Brasil" },
      ],
      knowsAbout: [
        "Desenvolvimento de software",
        "Soluções digitais",
        "Desenvolvimento de sites",
        "Desenvolvimento de sistemas",
        "Desenvolvimento de aplicativos",
        "Plataformas SaaS",
        "Automação empresarial",
        "Integração de sistemas",
      ],
      sameAs: [contact.instagram.url],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços da AragãoDev",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, description: s.description, provider: { "@id": ORG_ID } },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: "pt-BR",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#argo-pdv`,
      name: "ARGO PDV",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Sistema completo de gestão comercial, com PDV, controle de estoque, vendas, financeiro e relatórios em um único ambiente.",
      url: "https://argopdv.com.br",
      publisher: { "@id": ORG_ID },
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }}
    />
  );
}
