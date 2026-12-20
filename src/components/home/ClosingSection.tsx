"use client";

import { useRef } from "react";
import { m, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { CharacterShot } from "@/components/scene/CharacterShot";
import { ease } from "@/lib/motion";
import { buildEntryWhatsAppUrl } from "@/lib/whatsapp";
import { useParallax } from "./motion-bits";
import { homeCopy } from "./copy";
import { sceneCopy } from "./scenes/copy";

/**
 * Cena 08 — Final Experience. Laranja a sangrar, frase gigante e o personagem em outro enquadramento (¾ à direita,
 * cortado na cintura pela borda). O botão principal usa o mecanismo de contato existente; o WhatsApp é o link já configurado.
 */
export function ClosingSection({ onRequestContact }: { onRequestContact: () => void }) {
  const { locale } = usePreferences();
  const c = homeCopy[locale].closing;
  const f = sceneCopy[locale].final;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const charY = useParallax(ref, 70, -20);
  const lineIn = (i: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, x: i % 2 ? 140 : -140 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, margin: "-8%" },
    transition: { duration: 1, delay: i * 0.12, ease: ease.out },
  });

  return (
    <section id="contato" ref={ref} className="close-panel2 relative z-10 -mt-10 scroll-mt-20 overflow-hidden rounded-t-[2.25rem] lg:-mt-14 lg:rounded-t-[3.5rem]">
      <span aria-hidden="true" className="close-grid absolute inset-0 opacity-60" />
      <div className="close-rings h3d pointer-events-none absolute inset-0 hidden sm:block" aria-hidden="true">
        <div className="h3d-gyro" style={{ top: "52%", left: "74%", width: "70%", marginLeft: "-35%", marginTop: "-35%" }}>
          <span className="h3d-ring" data-r="a" />
          <span className="h3d-ring" data-r="b" />
          <span className="h3d-ring" data-r="c" />
        </div>
      </div>

      <div className="relative mx-auto grid min-h-[92svh] max-w-[90rem] items-center px-5 pb-0 pt-24 sm:px-10 lg:grid-cols-12 lg:px-[4vw] lg:pt-28">
        <div className="relative z-10 pb-10 lg:col-span-8 lg:pb-16">
          <p className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0e0e10]">
            <span aria-hidden="true" className="h-px w-8 bg-current" />{c.eyebrow}
          </p>
          <h2 className="mt-5 font-[family-name:var(--font-display)] text-[clamp(2.6rem,8.2vw,8.6rem)] font-extrabold leading-[0.92] tracking-[-0.06em] text-[#0e0e10]" aria-label={f.title.join(" ")}>
            {f.title.map((l, i) => (
              <m.span key={l} {...lineIn(i)} className="block" aria-hidden="true">{l}</m.span>
            ))}
          </h2>
          <m.p {...lineIn(3)} className="mt-6 max-w-[30rem] text-[1.0625rem] font-medium leading-relaxed text-[#0e0e10]/85">{c.body}</m.p>
          <m.div {...lineIn(4)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="dark" size="lg" onClick={onRequestContact}>
              {f.start}
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
            <Button variant="outline" size="lg" href={buildEntryWhatsAppUrl(locale)} className="!border-[#0e0e10]/45 !text-[#0e0e10] hover:!bg-[#0e0e10]/10">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {f.whats}
            </Button>
          </m.div>
        </div>

        {/* Personagem ¾ — corpo cortado na cintura pela borda inferior */}
        <m.div style={{ y: charY }} className="pointer-events-none relative z-[5] mx-auto -mb-[18%] mt-2 w-[min(80vw,24rem)] self-end max-lg:-mr-[6%] lg:absolute lg:bottom-[-22%] lg:right-[-1%] lg:mb-0 lg:w-[min(36vw,36rem)]">
          <CharacterShot shot="full" sizes="(min-width: 1024px) 36vw, 80vw" className="drop-shadow-[0_30px_50px_rgba(14,14,16,0.4)]" />
        </m.div>
      </div>
    </section>
  );
}
