"use client";

import Image from "next/image";
import { m as motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { LaptopFrame } from "./ProjectCover";
import "./portfolio.css";

interface FeaturedProjectProps {
  project: Project;
  category: string;
  description: string;
  cta: string;
}

/** Painel de destaque: notebook premium à esquerda, identidade da marca à direita. */
export function FeaturedProject({ project, category, description, cta }: FeaturedProjectProps) {
  const reduce = useReducedMotion();
  const alt = project.gallery[0]?.alt ?? `Tela do projeto ${project.title}`;
  const external = project.url.startsWith("http");
  const ctaContent = (
    <>
      {cta}
      <ArrowUpRight className="h-[1em] w-[1em]" aria-hidden="true" />
    </>
  );
  return (
    <motion.article
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="pf-feature pf-argo grid w-full grid-cols-1 items-center gap-2 px-5 pb-10 pt-8 sm:px-10 sm:pt-10 lg:min-h-[540px] lg:grid-cols-[1.2fr_1fr] lg:gap-6 lg:px-14 lg:py-14">
        <span aria-hidden className="pf-argo-streak pf-argo-streak--a" />
        <span aria-hidden className="pf-argo-streak pf-argo-streak--b" />
        <div className="relative z-10 mx-auto w-full max-w-[680px] lg:max-w-none">
          <LaptopFrame
            src={project.screen}
            alt={alt}
            sizes="(min-width: 1280px) 720px, (min-width: 1024px) 55vw, 92vw"
            className="pf-argo-laptop mx-auto w-[92%] lg:w-[98%] [--ry:15deg] [--rx:3deg]"
          />
          <span aria-hidden className="pf-argo-floor" />
        </div>
        <div className="relative z-10 pt-6 lg:pl-4 lg:pt-0">
          <p className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#ff7a18] sm:text-[13px]">
            <span aria-hidden className="h-px w-9 bg-[#ff7a18] sm:w-12" />
            {category}
          </p>
          {project.logo && project.wordmark ? (
            <h3 className="mt-5 flex items-center gap-3 sm:gap-5" aria-label={project.title}>
              <Image
                src={project.logo}
                alt=""
                width={512}
                height={512}
                sizes="112px"
                className="pf-argo-logo h-[clamp(58px,15vw,84px)] w-[clamp(58px,15vw,84px)] shrink-0 lg:h-[clamp(72px,7.4vw,108px)] lg:w-[clamp(72px,7.4vw,108px)]"
              />
              <span className="pf-argo-word text-[clamp(2.3rem,10.5vw,3.4rem)] lg:text-[clamp(2.6rem,5vw,4.6rem)]">
                <span className="text-white">{project.wordmark[0]}</span>{" "}
                <span className="text-[#ff7a18]">{project.wordmark[1]}</span>
              </span>
            </h3>
          ) : (
            <h3 className="mt-4 text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.05] tracking-[-0.035em] text-white">
              {project.title}
            </h3>
          )}
          <p className="mt-5 max-w-[34rem] text-[16px] font-normal leading-[1.55] text-white/90 sm:text-[18px] lg:text-[clamp(1.05rem,1.55vw,1.4rem)]">
            {description}
          </p>
          {external ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="pf-link pf-argo-cta mt-7"
            >
              {ctaContent}
            </a>
          ) : (
            <span className="pf-link pf-argo-cta mt-7">{ctaContent}</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
