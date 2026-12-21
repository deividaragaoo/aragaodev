"use client";

import { useEffect, useRef } from "react";
import { m, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Títulos com "máscara": cada palavra sobe de dentro de uma linha recortada, em sequência.
 * Dispara por rolagem (padrão) ou quando `active` muda (abertura do Hero). Anima só transform.
 */
export function RevealText({
  lines,
  accent,
  as: Tag = "h2",
  className,
  accentClassName = "ds-grad-text",
  active,
  delay = 0,
  step = 0.06,
}: {
  lines: string[];
  accent?: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  accentClassName?: string;
  /** Quando definido, controla a animação (em vez de depender da rolagem). */
  active?: boolean;
  delay?: number;
  step?: number;
}) {
  const reduce = useReducedMotion();
  const all = [...lines, ...(accent ? [accent] : [])];
  const label = all.join(" ");
  let n = 0;
  const controlled = active !== undefined;
  const M = m[Tag];
  // O gatilho fica no contêiner: o IntersectionObserver ignora elementos recortados por overflow:hidden.
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const go = controlled ? active : inView;

  return (
    <M ref={ref as never} className={className} aria-label={label}>
      {all.map((line, li) => {
        const isAccent = accent !== undefined && li === all.length - 1;
        return (
          <span key={li} className="block" aria-hidden="true">
            {line.split(" ").map((word, wi) => {
              const i = n++;
              return (
                <span key={`${li}-${wi}`} className="mr-[0.06em] inline-block overflow-hidden pb-[0.14em] align-top [margin-bottom:-0.14em]">
                  <m.span
                    className={cn("inline-block will-change-transform", isAccent && accentClassName)}
                    initial={reduce ? { opacity: 0 } : { y: "115%", opacity: 0 }}
                    animate={go ? { y: 0, opacity: 1 } : undefined}
                    transition={{ duration: reduce ? 0.2 : 0.9, delay: reduce ? 0 : delay + i * step, ease: ease.out }}
                  >
                    {word}
                    {"\u00a0"}
                  </m.span>
                </span>
              );
            })}
          </span>
        );
      })}
    </M>
  );
}

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <m.span style={{ opacity }} className="inline-block">
      {word}
      {"\u00a0"}
    </m.span>
  );
}

/** Parágrafo cujas palavras "acendem" conforme a rolagem avança (opacidade controlada por scroll). */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const scrollYProgress = useSectionProgress(ref, ["start 0.88", "end 0.55"]);
  const words = text.split(" ");

  if (reduce) return <p className={className}>{text}</p>;

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => {
        const start = (i / words.length) * 0.85;
        const end = start + 0.15 + 1 / words.length;
        return (
          <span key={i} aria-hidden="true">
            <Word word={w} progress={scrollYProgress} range={[start, Math.min(end, 1)]} />
          </span>
        );
      })}
    </p>
  );
}

/** Movimento de profundidade ligado à rolagem da seção (transform apenas). `speed` em px totais. */
export function useParallax(ref: React.RefObject<HTMLElement | null>, from: number, to: number) {
  const reduce = useReducedMotion();
  const progress = useSectionProgress(ref, ["start end", "end start"]);
  return useTransform(progress, [0, 1], reduce ? [0, 0] : [from, to]);
}

/**
 * Progresso de rolagem de uma seção (0→1) como MotionValue "comum".
 * O framer-motion pode acelerar valores ligados diretamente ao scroll com ScrollTimeline nativo, e em seções
 * com `position: sticky` esse intervalo sai errado; copiar para um valor próprio mantém o cálculo em JS, previsível.
 */
export function useSectionProgress(ref: React.RefObject<HTMLElement | null>, offset: ["start start" | string, string] = ["start start", "end end"]) {
  const { scrollYProgress } = useScroll({ target: ref, offset: offset as never });
  const p = useMotionValue(0);
  useEffect(() => p.set(scrollYProgress.get()), [p, scrollYProgress]);
  useMotionValueEvent(scrollYProgress, "change", (v) => p.set(v));
  return p;
}

/**
 * Entrada por rolagem NATIVA: IntersectionObserver + CSS (transform/opacity). Sem scroll controlado, sem JS por quadro.
 * Sem JS (ou com movimento reduzido) o conteúdo permanece visível: o CSS só esconde com html[data-js].
 */
export function Reveal({
  dir = "up",
  delay = 0,
  as: Tag = "div",
  className,
  style,
  children,
  ...rest
}: {
  dir?: "up" | "left" | "right" | "zoom" | "fade" | "line" | "lineR" | "lineY";
  delay?: number;
  as?: "div" | "li" | "p" | "span" | "h2" | "h3" | "ul" | "ol";
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "style" | "className" | "children">) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.setAttribute("data-in", "");
      return;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          el.setAttribute("data-in", "");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const T = Tag as React.ElementType;
  return (
    <T ref={ref} data-rv={dir} className={className} style={{ ...style, ["--rv-d" as string]: `${delay}s` }} {...rest}>
      {children}
    </T>
  );
}
