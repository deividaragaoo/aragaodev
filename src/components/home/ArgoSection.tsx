"use client";

import { useRef } from "react";
import Image from "next/image";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, BarChart3, Boxes, ShoppingCart, TrendingUp, Wallet } from "lucide-react";
import { Button, Container, Eyebrow } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { projects } from "@/lib/data";
import { ease } from "@/lib/motion";
import { homeCopy } from "./copy";

const icons = [ShoppingCart, Boxes, TrendingUp, Wallet, BarChart3];

/** Produto próprio: ARGO PDV. Funcionalidades listadas = as já descritas no site (PDV, estoque, vendas, financeiro, relatórios). */
export function ArgoSection() {
  const { locale } = usePreferences();
  const c = homeCopy[locale].argo;
  const reduce = useReducedMotion();
  const argo = projects.find((p) => p.id === "argo-pdv")!;
  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start 95%", "center 55%"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [26, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.86, 1]);
  const lift = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, 0]);
  const tagA = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [50, -10]);
  const tagB = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [90, 10]);

  return (
    <section
      id="argo-pdv"
      className="ds-section ds-tone-dark argo-bg relative z-10 -mt-10 scroll-mt-20 overflow-hidden rounded-t-[2.25rem] lg:-mt-14 lg:rounded-t-[3.5rem]"
      data-tone="dark"
    >
      <span aria-hidden="true" className="argo-lines absolute inset-0" />
      <Container size="xl" className="relative grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <m.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.9, ease: ease.out }}
          >
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h2 className="mt-6 flex items-center gap-4" aria-label={`${argo.title} ${c.brand}`}>
              <Image
                src={argo.logo!}
                alt=""
                width={512}
                height={512}
                sizes="96px"
                className="h-16 w-16 shrink-0 drop-shadow-[0_0_28px_rgba(255,106,0,0.55)] sm:h-20 sm:w-20"
              />
              <span className="font-[family-name:var(--font-display)] text-[clamp(2.4rem,6vw,4.2rem)] font-extrabold leading-none tracking-[-0.05em]">
                ARGO <span className="text-[var(--color-ds-orange-500)]">PDV</span>
                <span className="mt-2 block font-mono text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-[var(--ds-text-muted)]">
                  {c.brand}
                </span>
              </span>
            </h2>
            <p className="ds-lead mt-6 max-w-[32rem] !text-white/80">{c.lead}</p>
          </m.div>

          <ul className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {c.modules.map((mod, i) => {
              const Icon = icons[i];
              return (
                <m.li
                  key={mod.t}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: -28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-5%" }}
                  transition={{ duration: 0.7, delay: i * 0.09, ease: ease.out }}
                  className={`argo-mod ${i === 4 ? "sm:col-span-2 lg:col-span-1 xl:col-span-2" : ""}`}
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[rgba(255,106,0,0.16)] text-[var(--color-ds-orange-400)]">
                    <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-[family-name:var(--font-display)] text-base font-bold">{mod.t}</span>
                    <span className="block text-[0.8125rem] leading-snug text-white/65">{mod.d}</span>
                  </span>
                </m.li>
              );
            })}
          </ul>

          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: ease.out }}
            className="mt-9"
          >
            <Button size="lg" href={argo.url}>
              {c.cta}
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </m.div>
        </div>

        {/* Notebook com o dashboard real */}
        <div ref={stage} className="relative lg:col-span-7" style={{ perspective: 1600 }}>
          <m.div style={{ rotateX, scale, y: lift, transformOrigin: "50% 100%" }} className="argo-laptop mx-auto w-[96%] lg:w-full">
            <div className="argo-lid">
              <div className="argo-screen">
                <Image
                  src={argo.screen}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 1280px) 760px, (min-width: 1024px) 56vw, 94vw"
                  quality={80}
                  className="object-cover object-left-top"
                />
              </div>
            </div>
            <div className="argo-base" aria-hidden="true" />
          </m.div>

          <m.span
            aria-hidden="true"
            style={{ y: tagA }}
            className="absolute -left-2 top-[10%] hidden rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[0.8125rem] font-semibold backdrop-blur-md sm:block lg:-left-6"
          >
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[var(--color-ds-orange-500)] shadow-[0_0_12px_#ff6a00]" />
            {c.dashboard}
          </m.span>
          <m.span
            aria-hidden="true"
            style={{ y: tagB }}
            className="absolute -right-1 bottom-[16%] hidden rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[0.8125rem] font-semibold backdrop-blur-md sm:block lg:-right-4"
          >
            {c.modules[0].t} · {c.modules[1].t} · {c.modules[2].t}
          </m.span>
        </div>
      </Container>
    </section>
  );
}
