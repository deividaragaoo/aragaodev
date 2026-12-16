"use client";

import { useSyncExternalStore } from "react";
import { readConsent, subscribeConsent, writeConsent } from "@/lib/consent";

const LABEL = { granted: "Permitido", denied: "Recusado", none: "Ainda não definido" } as const;

export function PrivacyPreferencesButton() {
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => null);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm text-muted">Cookies de análise: {LABEL[consent ?? "none"]}</span>
      <button
        type="button"
        onClick={() => writeConsent("granted")}
        className="rounded-full bg-[#ff6a00] px-4 py-2 text-[13px] font-semibold text-black"
      >
        Aceitar
      </button>
      <button
        type="button"
        onClick={() => writeConsent("denied")}
        className="rounded-full border border-white/25 px-4 py-2 text-[13px] font-semibold"
      >
        Recusar
      </button>
    </div>
  );
}
