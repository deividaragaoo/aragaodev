"use client";

import Image from "next/image";
import { ArrowUpRight, BarChart3, Boxes, Gauge, Receipt, ShoppingCart, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { CharacterArt } from "@/components/scene/CharacterShot";
import { projects } from "@/lib/data";
import { Reveal } from "../motion-bits";
import { HorizonEdge } from "../stage/HorizonEdge";
import { homeCopy } from "../copy";
import "./scenes.css";

const icons = [BarChart3, ShoppingCart, Boxes, TrendingUp, Receipt, Users, Gauge];

/** Recorte literal da captura real do sistema (1656×950). */
const SHOT_W = 1656;
const SHOT_H = 950;
function Crop({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <span
      aria-hidden="true"
      className="block bg-no-repeat"
      style={{
        aspectRatio: `${w} / ${h}`,
        backgroundImage: "url(/projects/argo-pdv/screen-real.webp)",
        backgroundSize: `${(SHOT_W / w) * 100}% auto`,
        backgroundPosition: `${(x / (SHOT_W - w)) * 100}% ${(y / (SHOT_H - h)) * 100}%`,
      }}
    />
  );
}

function Float({ dx, dy, z, className, children }: { dx: number; dy: number; z: number; className: string; children: React.ReactNode }) {
  return (
    <div aria-hidden="true" className={`argo-float ag-float absolute ${className}`} style={{ ["--dx" as string]: `${dx}px`, ["--dy" as string]: `${dy}px`, ["--dz" as string]: `${z}px` }}>
      {children}
    </div>
  );
}

/**
 * Opção B · Cena 06 — Theater (ARGO PDV). O dashboard real, inclinado sobre o piso do palco; recortes reais da própria
 * interface flutuam em profundidades diferentes ao entrar na tela (transição CSS). Os 7 módulos reais ficam sempre visíveis.
 * O personagem aparece pequeno, ao lado, como referência de escala.
 */
export function ArgoScene() {
  const { locale } = usePreferences();
  const c = homeCopy[locale].argo;
  const argo = projects.find((x) => x.id === "argo-pdv")!;

  return (
    <section id="argo-pdv" className="st-dark ds-tone-dark relative scroll-mt-20 overflow-hidden pb-20 pt-24 sm:pb-28 sm:pt-32 lg:pt-40" data-tone="dark">
      <HorizonEdge />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(45%_50%_at_68%_40%,rgba(255,106,0,0.22),transparent_70%)]" />
      <div aria-hidden="true" className="st-floor h-[38%]"><div className="hs-floor" /></div>

      <div className="relative mx-auto grid max-w-[90rem] gap-10 px-5 sm:px-10 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-12 lg:px-[4vw]">
        {/* Identidade */}
        <Reveal dir="left" className="lg:col-span-5">
          <p className="st-eyebrow">{c.eyebrow}</p>
          <h2 className="mt-5 flex items-center gap-4" aria-label={`${argo.title} ${c.brand}`}>
            <Image src={argo.logo!} alt="" width={512} height={512} sizes="96px" className="h-14 w-14 shrink-0 drop-shadow-[0_0_28px_rgba(255,106,0,0.55)] sm:h-[4.5rem] sm:w-[4.5rem]" />
            <span className="font-[family-name:var(--font-display)] text-[clamp(2.4rem,5.2vw,4.4rem)] font-extrabold leading-none tracking-[-0.05em]">
              ARGO <span className="text-[var(--color-ds-orange-500)]">PDV</span>
              <span className="mt-2 block font-mono text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-white/55">{c.brand}</span>
            </span>
          </h2>
          <p className="mt-5 max-w-[30rem] text-[1.0625rem] leading-relaxed text-white/80">{c.lead}</p>
          <div className="mt-7">
            <Button size="lg" href={argo.url}>
              {c.cta}
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>

        {/* Dashboard real em perspectiva */}
        <Reveal dir="right" className="ag-stage th-tilt relative lg:col-span-7">
          <div className="th-in relative mx-auto w-[92%]">
            <div className="th-screen">
              <Image src={argo.screen} alt={c.alt} fill sizes="(min-width: 1024px) 52vw, 92vw" quality={80} className="object-cover" />
            </div>
            <Float dx={-50} dy={-70} z={140} className="-left-4 top-[2%] hidden w-[30%] sm:block"><Crop x={281} y={161} w={525} h={100} /></Float>
            <Float dx={70} dy={-60} z={200} className="-right-4 top-[6%] hidden w-[28%] sm:block"><Crop x={281} y={285} w={1347} h={292} /></Float>
            <Float dx={70} dy={80} z={160} className="-right-2 bottom-[2%] hidden w-[30%] sm:block"><Crop x={781} y={620} w={847} h={330} /></Float>
            <Float dx={-60} dy={80} z={90} className="-left-2 bottom-[-2%] hidden w-[22%] sm:block"><Crop x={0} y={100} w={250} h={560} /></Float>
          </div>
          <p className="mt-8 text-center font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-white/45">{c.floats.note}</p>
        </Reveal>

        {/* Personagem em escala (somente desktop) */}
        <Reveal dir="left" delay={0.1} className="pointer-events-none hidden lg:col-span-3 lg:block lg:self-end" aria-hidden="true">
          <div className="mx-auto w-[min(100%,15rem)]">
            <CharacterArt who="ela" desktop="full" mobile="bust" sizesDesktop="15vw" sizesMobile="1px" className="drop-shadow-[0_24px_36px_rgba(0,0,0,0.7)]" />
          </div>
        </Reveal>

        {/* 7 módulos reais, sempre visíveis */}
        <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-9 lg:mt-14 lg:grid-cols-3 xl:grid-cols-4">
          {c.modules.map((mod, i) => {
            const Icon = icons[i];
            return (
              <Reveal as="li" dir={i % 2 ? "right" : "left"} delay={(i % 4) * 0.06} key={mod.t} className="th-mod">
                <span className="th-ico"><Icon className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" /></span>
                <span className="block">
                  <span className="block font-[family-name:var(--font-display)] text-base font-bold">{mod.t}</span>
                  <span className="mt-0.5 block text-[0.8125rem] leading-snug text-white/65">{mod.d}</span>
                </span>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
