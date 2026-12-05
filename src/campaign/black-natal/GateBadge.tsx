"use client";

import { Sparkles } from "lucide-react";
import { usePreferences } from "@/components/providers/SitePreferences";
import { BLACK_NATAL_ACTIVE, campaignCopy } from "./config";

/** Selo discreto da campanha na tela inicial. Não altera os dois caminhos principais. */
export function BlackNatalGateBadge({ onClick }: { onClick: () => void }) {
  const { locale } = usePreferences();
  if (!BLACK_NATAL_ACTIVE) return null;
  const t = campaignCopy[locale];
  return (
    <button
      type="button"
      onClick={onClick}
      className="bn-badge mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#ff5b1f]/40 bg-[#ff5b1f]/[0.08] px-4 text-[12px] font-semibold tracking-[0.04em] text-white/90 transition hover:border-[#ff5b1f]/70 hover:bg-[#ff5b1f]/15 active:scale-[0.98]"
    >
      <Sparkles className="h-3.5 w-3.5 text-[#ff7a18]" />
      <span className="uppercase tracking-[0.14em] text-[#ff9a5c]">{t.badge}</span>
      <span className="hidden text-white/40 sm:inline">·</span>
      <span className="hidden text-white/70 sm:inline">{t.badgeCta}</span>
    </button>
  );
}
