"use client";

import { Tag } from "lucide-react";
import { usePreferences } from "@/components/providers/SitePreferences";
import { BLACK_NATAL_ACTIVE } from "./config";

const copy = {
  pt: { black: "BLACK DE", natal: "NATAL", line: ["CONDIÇÕES ESPECIAIS", "POR TEMPO LIMITADO!"], aria: "Conheça a campanha Black de Natal" },
  en: { black: "BLACK DE", natal: "NATAL", line: ["SPECIAL CONDITIONS", "FOR A LIMITED TIME!"], aria: "See the Black de Natal campaign" },
} as const;

function Laurel() {
  return (
    <svg viewBox="0 0 24 40" aria-hidden="true" className="h-9 w-5 text-[#d4af37]">
      <g fill="currentColor" opacity=".9">
        <path d="M12 38C6 30 5 20 9 8c2 8 3 16 3 30Z" />
        <path d="M7 28c-3-1-5-4-5-7 3 0 5 3 5 7ZM6 19c-3-1-4-4-4-7 3 1 4 4 4 7ZM8 11c-2-2-3-5-2-8 3 2 3 5 2 8Z" />
      </g>
    </svg>
  );
}

/** Selo da campanha na tela inicial. `adornment` recebe detalhes sazonais (ex.: gorro). */
export function BlackNatalGateBadge({
  onClick,
  adornment,
}: {
  onClick: () => void;
  adornment?: React.ReactNode;
}) {
  const { locale } = usePreferences();
  if (!BLACK_NATAL_ACTIVE) return null;
  const t = copy[locale];
  return (
    <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
      <button
        type="button"
        onClick={onClick}
        aria-label={t.aria}
        className="eg-seal relative inline-flex min-h-[52px] items-center gap-3 rounded-full px-6 text-[17px] font-extrabold tracking-[0.02em] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff7a18] sm:min-h-[58px] sm:px-8 sm:text-[22px]"
      >
        {adornment}
        <Tag className="h-5 w-5 text-[#ff8a2a] sm:h-6 sm:w-6" strokeWidth={1.8} />
        <span>
          {t.black} <span className="eg-orange-text">{t.natal}</span>
        </span>
      </button>
      <span aria-hidden className="hidden h-9 w-px bg-white/20 sm:block" />
      <p className="flex items-center gap-3 text-center text-[11.5px] font-semibold leading-tight tracking-[0.04em] text-white/90 sm:text-left sm:text-[13px]">
        <span>
          {t.line[0]}
          <br />
          {t.line[1]}
        </span>
        <span className="hidden sm:block">
          <Laurel />
        </span>
      </p>
    </div>
  );
}
