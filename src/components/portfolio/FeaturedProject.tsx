"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { LaptopFrame } from "./ProjectCover";
import "./portfolio.css";

interface FeaturedProjectProps {
  project: Project;
  category: string;
  description: string;
  cta: string;
  onSelect: (project: Project) => void;
}

/** Painel de destaque: notebook grande à esquerda, texto à direita. */
export function FeaturedProject({ project, category, description, cta, onSelect }: FeaturedProjectProps) {
  const reduce = useReducedMotion();
  const alt = project.gallery[0]?.alt ?? `Tela do projeto ${project.title}`;
  return (
    <motion.article
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`${cta}: ${project.title}`}
        className="pf-feature grid w-full grid-cols-1 items-center gap-6 p-6 text-left sm:p-10 lg:grid-cols-[1.25fr_1fr] lg:gap-10 lg:p-12"
      >
        <div className="relative mx-auto w-full max-w-[640px] lg:max-w-none">
          <LaptopFrame
            src={project.screen}
            alt={alt}
            sizes="(min-width: 1024px) 640px, 90vw"
            stone
            className="mx-auto w-[96%] [--ry:16deg] [--rx:5deg]"
          />
        </div>
        <div className="relative z-10 lg:pr-6">
          <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff7a18]">
            <span aria-hidden className="h-0.5 w-5 bg-[#ff7a18]" />
            {category}
          </p>
          <h3 className="mt-4 text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.05] tracking-[-0.035em] text-white">
            {project.title}
          </h3>
          <p className="mt-4 max-w-md text-[15px] font-normal leading-relaxed text-white/70 sm:text-base">{description}</p>
          <span className="pf-link pf-arrow-link mt-7 text-[16px] sm:text-[17px]">
            {cta}
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </button>
    </motion.article>
  );
}
