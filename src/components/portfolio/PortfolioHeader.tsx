"use client";

import { m as motion, useReducedMotion } from "framer-motion";

interface PortfolioHeaderProps {
  eyebrow: string;
  title: string;
  accent: string;
  subtitle: string;
}

export function PortfolioHeader({ eyebrow, title, accent, subtitle }: PortfolioHeaderProps) {
  const reduce = useReducedMotion();
  return (
    <motion.header
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-9 sm:mb-12"
    >
      <p className="flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff7a18] sm:text-xs">
        <span aria-hidden className="h-0.5 w-5 bg-[#ff7a18]" />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-[clamp(2rem,5vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.04em] text-foreground">
        {title} <span className="pf-title-orange">{accent}</span>
      </h2>
      <p className="mt-4 max-w-3xl text-[15px] font-normal leading-relaxed text-muted sm:text-lg">{subtitle}</p>
    </motion.header>
  );
}
