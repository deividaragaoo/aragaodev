"use client";

import { useRef } from "react";
import { m, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button, Character, Container } from "@/components/ds";
import { usePreferences } from "@/components/providers/SitePreferences";
import { ease } from "@/lib/motion";
import { buildEntryWhatsAppUrl } from "@/lib/whatsapp";
import { RevealText, useParallax } from "./motion-bits";
import { homeCopy } from "./copy";

/** Encerramento de alto impacto. O botão principal usa o mecanismo de contato já existente (nome → WhatsApp). */
export function ClosingSection({ onRequestContact }: { onRequestContact: () => void }) {
  const { locale } = usePreferences();
  const c = homeCopy[locale].closing;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const charY = useParallax(ref, 50, -30);
  const charRot = useParallax(ref, 2, -2);

  return (
    <section id="contato" ref={ref} className="ds-section relative scroll-mt-20 !pb-8 lg:!pb-14" data-tone="light">
      <Container size="xl">
        <m.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 70, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-8%" }}
          transition={{ duration: 1.1, ease: ease.out }}
          className="close-panel grid lg:grid-cols-12"
        >
          <span aria-hidden="true" className="close-grid absolute inset-0" />
          <div className="relative z-10 px-6 pb-4 pt-12 sm:px-12 sm:pt-16 lg:col-span-7 lg:py-24 lg:pl-16">
            <p className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em]">
              <span aria-hidden="true" className="h-px w-8 bg-current" />
              {c.eyebrow}
            </p>
            <RevealText
              lines={[c.title]}
              className="mt-5 font-[family-name:var(--font-display)] text-[clamp(2.1rem,5.6vw,4.4rem)] font-extrabold leading-[1.02] tracking-[-0.045em]"
            />
            <m.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: ease.out }}
              className="mt-6 max-w-[30rem] text-[1.0625rem] font-medium leading-relaxed text-[#0e0e10]/85"
            >
              {c.body}
            </m.p>
            <m.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.45, ease: ease.out }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Button variant="dark" size="lg" onClick={onRequestContact}>
                {c.start}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                href={buildEntryWhatsAppUrl(locale)}
                className="!border-[#0e0e10]/45 !text-[#0e0e10] hover:!bg-[#0e0e10]/10"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {c.whats}
              </Button>
            </m.div>
          </div>

          <div className="relative z-10 mx-auto -mb-1 mt-6 w-[88%] max-w-[26rem] self-end lg:col-span-5 lg:mt-0 lg:w-full lg:max-w-none">
            <span
              aria-hidden="true"
              className="absolute inset-x-[-10%] bottom-[-10%] top-[12%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.55),transparent_72%)]"
            />
            <div className="h3d close-rings pointer-events-none absolute inset-0 hidden sm:block" aria-hidden="true">
              <div className="h3d-gyro" style={{ top: "50%" }}>
                <span className="h3d-ring" data-r="a" />
                <span className="h3d-ring" data-r="b" />
                <span className="h3d-ring" data-r="c" />
              </div>
            </div>
            <m.div style={{ y: charY, rotate: charRot }} className="relative lg:-ml-6 lg:w-[112%]">
              <Character
                desktop="bust"
                mobile="bust"
                sizes="(min-width: 1024px) 40vw, 88vw"
                imgClassName="drop-shadow-[0_30px_40px_rgba(14,14,16,0.35)]"
              />
            </m.div>
          </div>
        </m.div>
      </Container>
    </section>
  );
}
