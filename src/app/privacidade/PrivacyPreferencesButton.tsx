"use client";

import { useSyncExternalStore } from "react";
import { readConsent, subscribeConsent, writeConsent } from "@/lib/consent";

const T = {
  pt: { label: "Cookies de análise", granted: "Permitido", denied: "Recusado", none: "Ainda não definido", accept: "Aceitar", reject: "Recusar" },
  en: { label: "Analytics cookies", granted: "Allowed", denied: "Declined", none: "Not set yet", accept: "Accept", reject: "Decline" },
} as const;

export function PrivacyPreferencesButton({ locale }: { locale: "pt" | "en" }) {
  const t = T[locale];
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => null);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm text-muted">{t.label}: {t[consent ?? "none"]}</span>
      <button
        type="button"
        onClick={() => writeConsent("granted")}
        className="rounded-full bg-[#ff6a00] px-4 py-2 text-[13px] font-semibold text-black"
      >
        {t.accept}
      </button>
      <button
        type="button"
        onClick={() => writeConsent("denied")}
        className="rounded-full border border-white/25 px-4 py-2 text-[13px] font-semibold"
      >
        {t.reject}
      </button>
    </div>
  );
}
