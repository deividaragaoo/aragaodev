"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { readConsent, subscribeConsent, writeConsent } from "@/lib/consent";

const text = {
  pt: {
    title: "Cookies de análise",
    body: "Usamos o Google Analytics para entender como o site é usado e melhorá-lo. Só ativamos com a sua permissão.",
    policy: "Política de Privacidade",
    accept: "Aceitar",
    reject: "Recusar",
  },
  en: {
    title: "Analytics cookies",
    body: "We use Google Analytics to understand how the site is used and improve it. We only enable it with your permission.",
    policy: "Privacy Policy",
    accept: "Accept",
    reject: "Decline",
  },
};

export function CookieBanner() {
  const pathname = usePathname();
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => "granted" as const);
  const locale = useSyncExternalStore(
    () => () => {},
    () => (document.documentElement.dataset.locale === "en" ? "en" : "pt"),
    () => "pt" as const,
  );
  if (consent !== null || pathname.startsWith("/admin")) return null;
  const t = text[locale];

  return (
    <div
      role="region"
      aria-label={t.title}
      className="fixed inset-x-3 bottom-3 z-[150] rounded-2xl border border-white/10 bg-[#0c0b0a]/95 p-4 text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[380px]"
    >
      <p className="text-sm font-semibold">{t.title}</p>
      <p className="mt-1 text-[13px] leading-relaxed text-white/70">
        {t.body}{" "}
        <Link href="/privacidade" className="text-[#ff7a18] underline underline-offset-2">
          {t.policy}
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => writeConsent("granted")}
          className="flex-1 rounded-full bg-[#ff6a00] px-4 py-2 text-[13px] font-semibold text-black transition-colors hover:bg-[#ff8a2a]"
        >
          {t.accept}
        </button>
        <button
          type="button"
          onClick={() => writeConsent("denied")}
          className="flex-1 rounded-full border border-white/20 px-4 py-2 text-[13px] font-semibold text-white/85 transition-colors hover:bg-white/10"
        >
          {t.reject}
        </button>
      </div>
    </div>
  );
}
