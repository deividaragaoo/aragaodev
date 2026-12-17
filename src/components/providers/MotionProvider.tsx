"use client";

import { LazyMotion, domAnimation } from "framer-motion";

/**
 * Carrega só os recursos de animação realmente usados (animate, hover/tap, inView, exit),
 * em vez do pacote completo do framer-motion. Os componentes usam `m` (alias `motion`).
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
