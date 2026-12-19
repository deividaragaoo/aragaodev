"use client";

import { useRef } from "react";
import Image from "next/image";
import { m, useReducedMotion, useSpring, useMotionValue, useTransform } from "framer-motion";
import { ArrowUpRight, BarChart3, Boxes, Gauge, Receipt, ShoppingCart, TrendingUp, Users } from "lucide-react";
import { Button, Container, Eyebrow } from "@/components/ds";
import { CharacterShot } from "@/components/scene/CharacterShot";
import { useSectionProgress } from "./motion-bits";
import { usePreferences } from "@/components/providers/SitePreferences";
import { projects } from "@/lib/data";
import { ease } from "@/lib/motion";
import { homeCopy } from "./copy";

const icons = [BarChart3, ShoppingCart, Boxes, TrendingUp, Receipt, Users, Gauge];

/** Recorte literal da captura real (1600×1000) — sem alterar o conteúdo. */
function Crop({ x, y, w, h, className = "" }: { x: number; y: number; w: number; h: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block bg-no-repeat ${className}`}
      style={{
        aspectRatio: `${w} / ${h}`,
        backgroundImage: "url(/projects/argo-pdv/screen.webp)",
        backgroundSize: `${(1600 / w) * 100}% auto`,
        backgroundPosition: `${(x / (1600 - w)) * 100}% ${(y / (1000 - h)) * 100}%`,
      }}
    />
  );
}

/** Produto próprio: ARGO PDV. Funcionalidades listadas = as já descritas no site (PDV, estoque, vendas, financeiro, relatórios). */
export function ArgoSection() {
  const { locale } = usePreferences();
  const c = homeCopy[locale].argo;
  const reduce = useReducedMotion();
  const argo = projects.find((p) => p.id === "argo-pdv")!;
  const stage = useRef<HTMLDivElement>(null);
  const scrollYProgress = useSectionProgress(stage, ["start 95%", "center 55%"]);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 70, damping: 18 });
  const sy = useSpring(py, { stiffness: 70, damping: 18 });
  const tiltY = useTransform(sx, [-1, 1], reduce ? [0, 0] : [-7, 7]);
  const tiltX = useTransform(sy, [-1, 1], reduce ? [0, 0] : [4, -4]);
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const onLeave = () => { px.set(0); py.set(0); };
  const fA = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [120, -30]);
  const fB = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [160, 10]);
  const fC = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -50]);
  const fOp = useTransform(scrollYProgress, [0.25, 0.8], [0, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [26, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.86, 1]);
  const lift = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, 0]);
  const tagA = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [50, -10]);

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
                  className={`argo-mod ${i === 6 ? "sm:col-span-2 lg:col-span-1 xl:col-span-2" : ""}`}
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

        {/* Notebook com o dashboard real + painéis flutuantes (recortes da captura real) */}
        <div ref={stage} onPointerMove={onMove} onPointerLeave={onLeave} className="relative lg:col-span-7" style={{ perspective: 1600 }}>
          <span aria-hidden="true" className="argo-ring pointer-events-none absolute left-1/2 top-[44%] hidden h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 sm:block" />
          <m.div style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }} className="relative">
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

            <m.div aria-hidden="true" style={{ y: fA, opacity: fOp, z: 90 }} className="argo-float absolute -left-3 -top-6 hidden w-[27%] sm:block lg:-left-12">
              <Crop x={316} y={150} w={420} h={150} />
              <span className="argo-float-tag">{c.floats.kpi}</span>
            </m.div>
            <m.div aria-hidden="true" style={{ y: fB, opacity: fOp, z: 140 }} className="argo-float absolute -right-3 -top-2 hidden w-[24%] sm:block lg:-right-10">
              <Crop x={930} y={330} w={620} h={260} />
              <span className="argo-float-tag">{c.floats.stock}</span>
            </m.div>
            <m.div aria-hidden="true" style={{ y: fC, opacity: fOp, z: 110 }} className="argo-float absolute -bottom-10 right-[6%] hidden w-[27%] sm:block">
              <Crop x={930} y={614} w={620} h={326} />
              <span className="argo-float-tag">{c.floats.flow}</span>
            </m.div>
            <m.div aria-hidden="true" style={{ y: tagA, opacity: fOp, z: 70 }} className="argo-float absolute -bottom-12 left-[5%] hidden w-[19%] lg:block">
              <Crop x={316} y={330} w={590} h={610} />
              <span className="argo-float-tag">{c.floats.chart}</span>
            </m.div>
          </m.div>
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-[-3rem] z-[1] hidden w-[11rem] xl:block">
            <CharacterShot shot="torso" sizes="176px" decorative className="drop-shadow-[0_0_40px_rgba(255,106,0,0.4)]" />
          </div>
          <p className="mt-8 text-center font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-white/40 sm:mt-14">{c.floats.note}</p>
        </div>
      </Container>
    </section>
  );
}
