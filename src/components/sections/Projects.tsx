"use client";

import { projects, type Project } from "@/lib/data";
import { usePreferences } from "@/components/providers/SitePreferences";
import { getProjectCopy, type Locale } from "@/lib/i18n";
import { PortfolioHeader } from "@/components/portfolio/PortfolioHeader";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { FeaturedProject } from "@/components/portfolio/FeaturedProject";
import "@/components/portfolio/portfolio.css";

interface ProjectsProps {
  onProjectSelect: (project: Project) => void;
}

const FEATURED_ID = "sistema-adegas";

const copy = {
  pt: {
    eyebrow: "PORTFÓLIO / SELEÇÃO DE PROJETOS",
    title: "Projetos que transformam",
    accent: "negócios.",
    subtitle:
      "Experiências digitais desenvolvidas para marcas e empresas reais, com foco em performance, gestão e resultados.",
    viewProject: "Ver projeto",
    discover: "Conhecer projeto",
    shorts: {
      "sistema-adegas":
        "Plataforma inteligente para gestão de adegas, com controle de estoque, vendas, pedidos e financeiro em um único ambiente.",
      "partiu-pizza": "Delivery de pizzas com cardápio digital e pedidos no mobile.",
      "pizzaria-carioca": "Cardápio digital premium para pizzaria tradicional.",
      "pierre-onassis": "Landing page cinematográfica para produtor musical.",
      "bruno-toquinho": "Presença digital para compositor e produtor musical.",
      "mana-pizzaria": "Painel interno para gestão de pedidos e operação.",
      "sistema-concessionarias": "Gestão de veículos, estoque, interessados e negociações comerciais.",
    } as Record<string, string>,
  },
  en: {
    eyebrow: "PORTFOLIO / SELECTED PROJECTS",
    title: "Projects that transform",
    accent: "businesses.",
    subtitle:
      "Digital experiences built for real brands and companies, focused on performance, management and results.",
    viewProject: "View project",
    discover: "Discover project",
    shorts: {
      "sistema-adegas":
        "Intelligent cellar platform with inventory, sales, orders and financial control in a single environment.",
      "partiu-pizza": "Pizza delivery with a digital menu and mobile ordering.",
      "pizzaria-carioca": "Premium digital menu for a traditional pizzeria.",
      "pierre-onassis": "Cinematic landing page for a music producer.",
      "bruno-toquinho": "Digital presence for a composer and music producer.",
      "mana-pizzaria": "Internal dashboard for orders and operations.",
      "sistema-concessionarias": "Vehicle inventory, leads, and commercial negotiation tracking.",
    } as Record<string, string>,
  },
} as const;

function useProjectText(locale: Locale) {
  const t = copy[locale];
  return (project: Project) => ({
    category: getProjectCopy(project.id, locale)?.category ?? project.category,
    description: t.shorts[project.id] ?? project.description,
  });
}

export function Projects({ onProjectSelect }: ProjectsProps) {
  const { locale } = usePreferences();
  const t = copy[locale];
  const textOf = useProjectText(locale);
  const featured = projects.find((p) => p.id === FEATURED_ID) ?? projects[0];
  const rest = projects.filter((p) => p.id !== featured.id);
  const ft = textOf(featured);

  return (
    <section id="projetos" className="portfolio-type pf-root section-padding relative scroll-mt-20">
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <PortfolioHeader eyebrow={t.eyebrow} title={t.title} accent={t.accent} subtitle={t.subtitle} />

        <div id="projetos-lista" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6 xl:grid-cols-3">
          {rest.map((project, index) => {
            const txt = textOf(project);
            return (
              <ProjectCard
                key={project.id}
                project={project}
                category={txt.category}
                description={txt.description}
                cta={t.viewProject}
                index={index}
                onSelect={onProjectSelect}
              />
            );
          })}
        </div>

        <div className="mt-6 lg:mt-8">
          <FeaturedProject
            project={featured}
            category={ft.category}
            description={ft.description}
            cta={t.discover}
            onSelect={onProjectSelect}
          />
        </div>
      </div>
    </section>
  );
}
