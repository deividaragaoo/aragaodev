"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePreferences } from "@/components/providers/SitePreferences";
import { SiteControls } from "@/components/layout/SiteControls";
import { Button } from "@/components/ds";
import { HomeLogo } from "./HomeLogo";
import { homeCopy } from "./copy";
import { ease } from "@/lib/motion";
import "./home.css";

const SECTION_IDS = ["inicio", "sobre", "servicos", "projetos", "argo-pdv", "diferenciais", "contato"] as const;

export function SiteHeader({ onRequestContact, ready }: { onRequestContact: () => void; ready: boolean }) {
  const { locale } = usePreferences();
  const c = homeCopy[locale].nav;
  const reduce = useReducedMotion();
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const sentinel = useRef<HTMLDivElement>(null);

  const links = [
    { id: "sobre", label: c.about },
    { id: "servicos", label: c.services },
    { id: "projetos", label: c.portfolio },
    { id: "argo-pdv", label: c.argo },
  ];

  // Barra de progresso de leitura (transform apenas)
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });

  // Header translúcido após sair do topo (IntersectionObserver, sem listener de scroll)
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting), { rootMargin: "0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Seção ativa na navegação
  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div ref={sentinel} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-6 w-px" />
      {!reduce && <m.div className="home-progress" style={{ scaleX: progress }} aria-hidden="true" />}
      <m.header
        data-stuck={stuck}
        initial={{ opacity: 0, y: -16 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.7, ease: ease.out, delay: 0.1 }}
        className="home-header fixed inset-x-0 top-0 z-[100] pt-[env(safe-area-inset-top,0px)]"
      >
        <div className="mx-auto flex h-16 max-w-[84rem] items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:px-8">
          <a href="#inicio" aria-label="AragãoDev" className="home-header-logo relative z-10 shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-ds-orange-500)]">
            <HomeLogo priority className="home-logo-l h-8 sm:h-9" />
            <HomeLogo tone="dark" priority className="home-logo-d h-8 sm:h-9" />
          </a>

          <nav aria-label={c.primary} className="hidden flex-1 justify-center md:flex">
            <ul className="flex items-center gap-7 lg:gap-9">
              {links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="home-navlink" data-active={active === l.id}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 flex shrink-0 items-center gap-2.5">
            <SiteControls showTheme={false} />
            <Button variant="dark" size="sm" onClick={onRequestContact} className="hidden md:inline-flex">
              {c.contact}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={c.open}
              aria-expanded={open}
              className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-[var(--ds-text)] md:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </m.header>

      <AnimatePresence>
        {open && (
          <m.div
            key="sheet"
            role="dialog"
            aria-modal="true"
            aria-label={c.primary}
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: reduce ? 0.01 : 0.7, ease: ease.inOut }}
            className="ds-tone-dark fixed inset-0 z-[140] flex flex-col bg-[var(--ds-bg)] px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))] text-[var(--ds-text)] md:hidden"
          >
            <div className="flex h-14 items-center justify-between">
              <HomeLogo tone="dark" className="h-8" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={c.close}
                className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full border border-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="mt-10 flex flex-1 flex-col gap-1">
              {links.map((l, i) => (
                <m.li
                  key={l.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduce ? 0 : 0.25 + i * 0.07, duration: 0.6, ease: ease.out }}
                >
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-white/10 py-4 font-[family-name:var(--font-display)] text-[2rem] font-bold tracking-tight"
                  >
                    <span className="font-mono text-xs font-normal text-[var(--color-ds-orange-400)]">0{i + 1}</span>
                    {l.label}
                  </a>
                </m.li>
              ))}
            </ul>
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => {
                setOpen(false);
                onRequestContact();
              }}
            >
              {c.contact}
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
