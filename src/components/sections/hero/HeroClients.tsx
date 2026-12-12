"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ProjectCover } from "@/components/portfolio/ProjectCover";
import "@/components/portfolio/portfolio.css";
import { usePreferences } from "@/components/providers/SitePreferences";

interface HeroClientsProps {
  onProjectSelect: (project: Project) => void;
}

export function HeroClients({ onProjectSelect }: HeroClientsProps) {
  const { t } = usePreferences();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;
    setCanScrollLeft(scrollLeft > 8);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 8);
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    updateScrollState();
    container.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      container.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollByCard = (direction: -1 | 1) => {
    const container = scrollRef.current;
    if (!container) return;

    const card = container.querySelector<HTMLElement>("[data-client-card]");
    const gap = 12;
    const distance = card ? card.offsetWidth + gap : container.clientWidth * 0.75;
    container.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="portfolio-type relative mx-auto mt-16 w-full max-w-6xl sm:mt-20 lg:mt-24"
    >
      <div className="mb-5 flex items-center gap-2 sm:mb-6">
        <Star className="h-3.5 w-3.5 fill-[#ff5b1f] text-[#ff5b1f]" strokeWidth={1.5} />
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff5b1f] sm:text-[11px]">
          {t.clients.label}
        </p>
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          disabled={!canScrollLeft}
          aria-label={t.clients.prev}
          className={cn(
            "absolute -left-1 top-[calc(50%-12px)] z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-elevated/95 text-foreground/70 backdrop-blur-sm transition-all sm:flex lg:-left-5",
            canScrollLeft
              ? "hover:border-[#ff5b1f]/30 hover:text-foreground"
              : "pointer-events-none opacity-30"
          )}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => scrollByCard(1)}
          disabled={!canScrollRight}
          aria-label={t.clients.next}
          className={cn(
            "absolute -right-1 top-[calc(50%-12px)] z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-elevated/95 text-foreground/70 backdrop-blur-sm transition-all sm:flex lg:-right-5",
            canScrollRight
              ? "hover:border-[#ff5b1f]/30 hover:text-foreground"
              : "pointer-events-none opacity-30"
          )}
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <div
          ref={scrollRef}
          className="flex justify-start gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-3 lg:justify-center lg:overflow-x-visible [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((project, index) => (
            <motion.button
              key={project.id}
              type="button"
              data-client-card
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.06, duration: 0.5 }}
              onClick={() => onProjectSelect(project)}
              className="pf-card group flex min-w-[148px] shrink-0 snap-center flex-col rounded-2xl sm:min-w-[164px] lg:min-w-0 lg:flex-1 lg:shrink"
              aria-label={`${t.clients.viewProject} ${project.title}`}
            >
              <ProjectCover
                project={project}
                sizes="170px"
                className="aspect-[16/10] w-full"
                laptopClassName="w-[88%]"
              />
              <p className="line-clamp-2 min-h-[2.9rem] px-3 py-2.5 text-left text-[11.5px] font-semibold leading-snug tracking-[-0.01em] text-white/85 sm:text-xs">
                {project.title}
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
