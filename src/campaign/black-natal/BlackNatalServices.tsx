"use client";

import { m as motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { usePreferences } from "@/components/providers/SitePreferences";
import {
  BLACK_NATAL_ACTIVE,
  CAMPAIGN_SERVICES_ID,
  buildCampaignWhatsAppUrl,
  campaignCopy,
  campaignServices,
} from "./config";

export function BlackNatalServices() {
  const { locale } = usePreferences();
  const reduce = useReducedMotion();
  if (!BLACK_NATAL_ACTIVE) return null;
  const t = campaignCopy[locale];

  return (
    <section id={CAMPAIGN_SERVICES_ID} className="relative scroll-mt-20 px-4 pb-14 sm:px-6 sm:pb-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 max-w-xl sm:mb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#b83d06]">✦ {t.sectionLabel}</p>
          <h3 className="mt-3 text-[clamp(1.6rem,3.4vw,2.4rem)] font-semibold leading-tight tracking-[-0.035em]">
            {t.sectionTitle}
          </h3>
          <p className="mt-3 text-sm font-light leading-relaxed text-muted sm:text-base">{t.sectionText}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {campaignServices.map((s, i) => {
            const c = s[locale];
            const Icon = s.icon;
            return (
              <motion.article
                key={s.id}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.06, 0.24), ease: [0.22, 1, 0.36, 1] }}
                className={`bn-service group relative flex flex-col rounded-[22px] border border-[#ff5b1f]/20 bg-[#0a0a0a] p-6 text-[#fafafa] transition duration-500 hover:-translate-y-1 hover:border-[#ff5b1f]/50 ${
                  i < 3 ? "lg:col-span-2" : "lg:col-span-3"
                }`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ff5b1f]/30 bg-[#ff5b1f]/10 text-[#ff7a18]">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <h4 className="mt-5 text-lg font-semibold tracking-[-0.02em]">{c.name}</h4>
                <p className="mt-2 flex-1 text-sm font-light leading-relaxed text-white/60">{c.text}</p>
                <a
                  href={buildCampaignWhatsAppUrl(locale, c.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-semibold text-[#ff7a18] transition-colors hover:text-[#ff9a5c]"
                >
                  {t.serviceCta}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
