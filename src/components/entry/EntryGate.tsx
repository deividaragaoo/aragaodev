"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { usePreferences } from "@/components/providers/SitePreferences";
import { buildEntryWhatsAppUrl } from "@/lib/whatsapp";

export const ENTRY_COOKIE = "aragao-entry";

const copy = {
  pt: {
    kicker: "Bem-vindo",
    title: "O que você procura?",
    portfolio: {
      label: "Portfólio",
      text: "Conheça nossos projetos, sistemas e soluções.",
      cta: "Explorar site",
    },
    contact: {
      label: "Contato",
      text: "Vamos conversar sobre seu projeto.",
      cta: "Falar agora",
      bubbleA: "Olá! Tenho um projeto.",
      bubbleB: "Vamos conversar!",
    },
  },
  en: {
    kicker: "Welcome",
    title: "What are you looking for?",
    portfolio: {
      label: "Portfolio",
      text: "Explore our projects, systems and solutions.",
      cta: "Explore site",
    },
    contact: {
      label: "Contact",
      text: "Let's talk about your project.",
      cta: "Talk now",
      bubbleA: "Hi! I have a project.",
      bubbleB: "Let's talk!",
    },
  },
} as const;

export function markEntered() {
  document.cookie = `${ENTRY_COOKIE}=1; path=/; SameSite=Lax`;
}

function PortfolioVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[300px]">
      <div className="rounded-xl border border-white/10 bg-[#0b0b0b] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-1 px-1.5 pb-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="ml-2 h-1.5 w-20 rounded-full bg-white/10" />
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#0e0c0a]">
          <Image
            src="/projects/sistema-adegas/cover.webp"
            alt=""
            fill
            unoptimized
            sizes="300px"
            className="object-cover"
          />
        </div>
      </div>
      <div className="mx-auto h-2 w-16 rounded-b-md bg-white/10" />
      <div className="mx-auto h-1 w-28 rounded-full bg-white/10" />
      <div className="absolute -bottom-1 -right-3 w-[42%] overflow-hidden rounded-lg border border-white/10 bg-[#0a0d12] shadow-[0_12px_30px_rgba(0,0,0,0.6)]">
        <div className="relative aspect-[16/10]">
          <Image
            src="/projects/sistema-concessionarias/cover.webp"
            alt=""
            fill
            unoptimized
            sizes="130px"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}

function ContactVisual({ a, b }: { a: string; b: string }) {
  return (
    <div aria-hidden="true" className="relative mx-auto flex h-[150px] w-full max-w-[280px] flex-col justify-center gap-3 px-2">
      <div className="max-w-[78%] self-start rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.06] px-4 py-2.5 text-[13px] text-white/80">
        {a}
      </div>
      <div className="max-w-[78%] self-end rounded-2xl rounded-br-md bg-gradient-to-br from-[#ff7a18] to-[#ff3d00] px-4 py-2.5 text-[13px] font-medium text-white shadow-[0_8px_28px_rgba(255,91,31,0.4)]">
        {b}
      </div>
      <span className="absolute -top-1 right-2 flex h-11 w-11 items-center justify-center rounded-full border border-[#ff5b1f]/40 bg-black/70 text-[#ff7a18] shadow-[0_0_30px_rgba(255,91,31,0.35)]">
        <MessageCircle className="h-5 w-5" />
      </span>
    </div>
  );
}

export function EntryGate({
  onEnter,
  badge,
}: {
  onEnter: () => void;
  badge?: React.ReactNode;
}) {
  const { locale } = usePreferences();
  const t = copy[locale];
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="entry-title"
      className="entry-gate fixed inset-0 z-[200] overflow-y-auto overflow-x-hidden bg-[#050505] text-[#fafafa] outline-none [&_.brand-logo]:!filter-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60rem 36rem at 50% -10%, rgba(255,91,31,0.16), transparent 70%), radial-gradient(40rem 30rem at 85% 100%, rgba(255,91,31,0.08), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5] [mask-image:radial-gradient(ellipse_at_50%_30%,#000,transparent_75%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative mx-auto flex min-h-full w-full max-w-5xl flex-col items-center justify-center px-5 py-10 pt-[max(2.5rem,env(safe-area-inset-top))] pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:py-14">
        <motion.div {...rise(0)} className="flex flex-col items-center text-center">
          <BrandLogo size="lg" />
          <p className="entry-gate-kicker mt-8 font-mono text-[11px] uppercase tracking-[0.24em] text-[#ff7a18]">
            {t.kicker}
          </p>
          <h2
            id="entry-title"
            className="mt-3 text-[clamp(2rem,5.5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.04em]"
          >
            {t.title}
          </h2>
          {badge}
        </motion.div>

        <div className="mt-9 grid w-full grid-cols-1 gap-5 sm:mt-12 md:grid-cols-2 md:gap-6">
          <motion.article
            {...rise(0.15)}
            className="group relative flex flex-col overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.015] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.5)] transition duration-500 hover:-translate-y-1.5 hover:border-white/20 sm:p-8"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
              {t.portfolio.label}
            </p>
            <div className="my-7 flex flex-1 items-center">
              <PortfolioVisual />
            </div>
            <p className="text-lg font-medium leading-snug tracking-[-0.02em] text-white/90">
              {t.portfolio.text}
            </p>
            <button
              type="button"
              onClick={onEnter}
              className="mt-6 inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-6 text-[15px] font-semibold transition duration-300 hover:border-[#ff5b1f]/60 hover:bg-[#ff5b1f]/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff7a18]"
            >
              {t.portfolio.cta}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.article>

          <motion.article
            {...rise(0.27)}
            className="group relative flex flex-col overflow-hidden rounded-[28px] border border-[#ff5b1f]/40 bg-gradient-to-b from-[#ff5b1f]/[0.12] to-white/[0.015] p-6 shadow-[0_0_0_1px_rgba(255,91,31,0.12),0_30px_90px_rgba(255,91,31,0.14)] transition duration-500 hover:-translate-y-1.5 hover:border-[#ff5b1f]/70 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-[#ff5b1f]/25 blur-3xl"
            />
            <p className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff9a5c]">
              {t.contact.label}
            </p>
            <div className="relative my-7 flex flex-1 items-center">
              <ContactVisual a={t.contact.bubbleA} b={t.contact.bubbleB} />
            </div>
            <p className="relative text-lg font-medium leading-snug tracking-[-0.02em] text-white/90">
              {t.contact.text}
            </p>
            <a
              href={buildEntryWhatsAppUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn-primary relative mt-6 inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl px-6 text-[15px] font-semibold text-white transition duration-300 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {t.contact.cta}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </motion.article>
        </div>
      </div>
    </div>
  );
}
