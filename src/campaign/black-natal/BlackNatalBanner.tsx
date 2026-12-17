"use client";

import { m as motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { usePreferences } from "@/components/providers/SitePreferences";
import {
  BLACK_NATAL_ACTIVE,
  CAMPAIGN_ID,
  CAMPAIGN_NAME,
  CAMPAIGN_SERVICES_ID,
  buildCampaignWhatsAppUrl,
  campaignCopy,
} from "./config";

function Ornament() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className="bn-ornament h-full w-full">
      <defs>
        <radialGradient id="bn-g" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ff7a18" stopOpacity=".55" />
          <stop offset="1" stopColor="#ff7a18" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="96" fill="url(#bn-g)" />
      <circle cx="100" cy="100" r="70" fill="none" stroke="#ff7a18" strokeOpacity=".5" strokeDasharray="2 7" strokeLinecap="round" />
      <circle cx="100" cy="100" r="48" fill="none" stroke="#d4af37" strokeOpacity=".55" />
      <path d="M100 66l7 20 21 1-17 13 6 21-17-12-17 12 6-21-17-13 21-1z" fill="#fff" fillOpacity=".92" />
    </svg>
  );
}

export function BlackNatalBanner() {
  const { locale } = usePreferences();
  const reduce = useReducedMotion();
  if (!BLACK_NATAL_ACTIVE) return null;
  const t = campaignCopy[locale];

  return (
    <section id={CAMPAIGN_ID} aria-labelledby="bn-title" className="relative scroll-mt-20 px-4 pb-10 pt-4 sm:px-6 sm:pb-14">
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="bn-card relative mx-auto grid max-w-6xl items-center gap-8 overflow-hidden rounded-[28px] border border-[#ff5b1f]/30 bg-[#070707] p-6 text-[#fafafa] sm:rounded-[32px] sm:p-10 lg:grid-cols-[1fr_auto] lg:gap-12 lg:p-14"
      >
        <div aria-hidden="true" className="bn-glow pointer-events-none absolute inset-0" />
        <div className="relative">
          <p className="bn-kicker font-mono text-[11px] uppercase tracking-[0.22em] text-[#ff9a5c]">{t.kicker}</p>
          <h2 id="bn-title" className="mt-4 text-[clamp(2.1rem,6vw,4.2rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            BLACK DE NATAL
            <span className="mt-1 block bg-gradient-to-r from-[#ff7a18] to-[#ff3d00] bg-clip-text text-transparent">
              ARAGÃODEV
            </span>
          </h2>
          <p className="mt-5 max-w-xl text-lg font-medium leading-snug tracking-[-0.02em] sm:text-xl">{t.subtitle}</p>
          <p className="mt-2 max-w-xl text-sm font-light leading-relaxed text-white/60 sm:text-base">{t.text}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={`#${CAMPAIGN_SERVICES_ID}`}
              aria-label={`${t.primary} — ${CAMPAIGN_NAME}`}
              className="hero-btn-primary inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl px-7 text-[13px] font-semibold tracking-[0.06em] text-white transition hover:brightness-110 active:scale-[0.98]"
            >
              {t.primary}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={buildCampaignWhatsAppUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn-secondary inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl px-7 text-[13px] font-semibold tracking-[0.06em] text-white transition active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4 text-[#ff7a18]" />
              {t.secondary}
            </a>
          </div>
        </div>
        <div className="relative mx-auto hidden h-48 w-48 lg:block xl:h-56 xl:w-56">
          <Ornament />
        </div>
      </motion.div>
    </section>
  );
}
