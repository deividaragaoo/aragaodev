"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { ProjectCover } from "./ProjectCover";
import "./portfolio.css";

interface ProjectCardProps {
  project: Project;
  category: string;
  description: string;
  cta: string;
  index: number;
  onSelect: (project: Project) => void;
}

/** Card horizontal (capa à esquerda, informações à direita no desktop; empilhado no mobile). */
export function ProjectCard({ project, category, description, cta, index, onSelect }: ProjectCardProps) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: Math.min((index % 3) * 0.08, 0.24), ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`${cta}: ${project.title}`}
        className="pf-card flex flex-col lg:flex-row"
      >
        <ProjectCover
          project={project}
          sizes="(min-width: 1280px) 230px, (min-width: 1024px) 260px, (min-width: 640px) 45vw, 90vw"
          className="aspect-[16/10] w-full shrink-0 lg:aspect-auto lg:w-[47%] lg:min-h-[190px]"
          laptopClassName="w-[82%] lg:w-[96%]"
        />
        <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6 lg:py-6 lg:pl-5 lg:pr-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#ff7a18]">{category}</p>
            <h3 className="pf-info-title mt-2 text-[1.2rem] leading-tight text-white sm:text-[1.3rem]">{project.title}</h3>
            <p className="mt-2 line-clamp-4 text-[13.5px] font-normal leading-relaxed text-white/65">{description}</p>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="pf-link text-[13px]">
              {cta}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
            <span className="pf-arrow" aria-hidden="true">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}
