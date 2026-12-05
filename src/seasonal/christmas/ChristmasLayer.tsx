"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { christmasGreeting } from "./config";

const FLAKES = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 2 + ((i * 5) % 3),
  duration: 14 + ((i * 7) % 12),
  delay: -((i * 3.1) % 18),
  drift: ((i % 2 === 0 ? 1 : -1) * (14 + ((i * 11) % 30))),
}));

/** Neve discreta, luzes e mensagem de boas festas. Apenas fora do /admin. */
export function ChristmasLayer() {
  const pathname = usePathname();
  const [greeting, setGreeting] = useState(false);
  const [lang, setLang] = useState<"pt" | "en">("pt");

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem("xmas-greeting") === "1";
    } catch {}
    if (dismissed) return;
    const show = setTimeout(() => {
      setLang(document.documentElement.dataset.locale === "en" ? "en" : "pt");
      setGreeting(true);
    }, 4500);
    const hide = setTimeout(() => setGreeting(false), 4500 + 12000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  if (pathname?.startsWith("/admin")) return null;
  const g = christmasGreeting[lang];

  const close = () => {
    setGreeting(false);
    try {
      sessionStorage.setItem("xmas-greeting", "1");
    } catch {}
  };

  return (
    <div data-christmas-layer>
      <div className="xmas-lights" aria-hidden="true" />
      <div className="xmas-snow" aria-hidden="true">
        {FLAKES.map((f, i) => (
          <span
            key={i}
            style={{
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              ["--xmas-drift" as string]: `${f.drift}px`,
            }}
          />
        ))}
      </div>
      {greeting && (
        <div className="xmas-greeting" role="status">
          <span className="xmas-greeting-star" aria-hidden="true">✦</span>
          <p>
            <strong>{g.title}</strong> {g.text}
          </p>
          <button type="button" onClick={close} aria-label="Fechar">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
