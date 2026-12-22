"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { CharacterArt } from "@/components/scene/CharacterShot";
import { buildEntryWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "./motion-bits";
import { HorizonEdge } from "./stage/HorizonEdge";
import { homeCopy } from "./copy";
import { sceneCopy } from "./scenes/copy";

/**
 * Opção B · Cena 07 — Launchpad. Espelho do Hero: mesmo palco (piso em grade e horizonte laranja), agora com a chamada final.
 * Botão principal abre o painel de contato existente; WhatsApp usa o link já configurado.
 */
export function ClosingSection({ onRequestContact }: { onRequestContact: () => void }) {
  const { locale } = usePreferences();
  const c = homeCopy[locale].closing;
  const f = sceneCopy[locale].final;
  const l = sceneCopy[locale].launch;

  return (
    <section id="contato" data-tone="dark" className="st-dark ds-tone-dark relative z-[1] scroll-mt-20 overflow-hidden pt-20 sm:pt-28">
      <HorizonEdge />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(34%_55%_at_74%_52%,rgba(255,106,0,0.34),transparent_72%)]" />
      <div aria-hidden="true" className="st-floor h-[34%]"><div className="hs-floor" /></div>
      <Reveal dir="line" aria-hidden="true" className="st-hz-full st-hz-full-l" />
      <Reveal dir="lineR" aria-hidden="true" className="st-hz-full st-hz-full-r" />

      <div className="relative mx-auto grid max-w-[90rem] gap-x-8 px-5 sm:px-10 lg:grid-cols-12 lg:px-[4vw]">
        <Reveal dir="left" className="relative z-10 lg:col-span-7 lg:row-start-1 lg:pt-10">
          <p className="st-eyebrow">{c.eyebrow}</p>
          <h2 className="lp-title mt-5" aria-label={l.title.join(" ")}>
            {l.title.map((t, i) => (<span key={t} className={`block ${i === 1 ? "o" : ""}`} aria-hidden="true">{t}</span>))}
          </h2>
        </Reveal>

        {/* As duas mascotes juntas: mesmo chão, mesmo palco */}
        <Reveal dir="right" delay={0.1} className="pointer-events-none relative z-[5] mx-auto mt-6 w-[min(92vw,26rem)] lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:w-[min(48rem,44vw)] lg:justify-self-end lg:self-end">
          <div className="flex items-end justify-center max-lg:[mask-image:linear-gradient(to_bottom,#000_82%,transparent)]">
            <div className="relative z-[1] w-[56%] -mr-[14%]">
              <CharacterArt who="ela" desktop="full" mobile="bust" sizesDesktop="20vw" sizesMobile="50vw" className="drop-shadow-[0_30px_50px_rgba(0,0,0,0.7)]" />
            </div>
            <div className="relative z-[2] w-[56%]">
              <CharacterArt desktop="full" mobile="bust" sizesDesktop="20vw" sizesMobile="50vw" className="drop-shadow-[0_30px_50px_rgba(0,0,0,0.7)]" />
            </div>
          </div>
        </Reveal>

        <Reveal dir="left" delay={0.15} className="relative z-10 pb-16 pt-2 lg:col-span-7 lg:row-start-2 lg:pb-20">
          <p className="max-w-[30rem] text-[1.0625rem] leading-relaxed text-white/80">{c.body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" onClick={onRequestContact}>
              {f.start}
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
            <Button variant="outline" size="lg" href={buildEntryWhatsAppUrl(locale)}>
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {f.whats}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
