"use client";

import { m, useReducedMotion } from "framer-motion";
import { distance, duration, ease, revealOffset, viewportOnce, type RevealDirection } from "@/lib/motion";

/**
 * Entrada por rolagem (fade + deslocamento), uma única vez. Só anima transform/opacity.
 * Requer <MotionProvider> acima (já presente na home). Com movimento reduzido, apenas aparece.
 */
export function Reveal({
  children,
  direction = "up",
  distancePx = distance.md,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  direction?: RevealDirection;
  distancePx?: number;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article" | "span";
}) {
  const reduce = useReducedMotion();
  const Tag = m[as];
  const off = reduce ? { x: 0, y: 0 } : revealOffset(direction, distancePx);
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, ...off }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: reduce ? duration.fast : duration.slow, delay: reduce ? 0 : delay, ease: ease.out }}
    >
      {children}
    </Tag>
  );
}
