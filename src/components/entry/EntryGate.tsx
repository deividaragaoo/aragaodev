"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Layers, MessagesSquare } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppLink";
import { usePreferences } from "@/components/providers/SitePreferences";
import { buildEntryWhatsAppUrl } from "@/lib/whatsapp";
import { ChatMockup, LaptopMockup } from "./GateVisuals";
import "./entry-gate.css";

const copy = {
  pt: {
    signature: "SOLUÇÕES DIGITAIS PARA NEGÓCIOS",
    title: ["O que você", "procura?"],
    subtitle: "Tecnologia, criatividade e soluções digitais para transformar negócios.",
    portfolio: {
      title: ["EXPLORE NOSSO", "UNIVERSO"],
      text: "Conheça nossos projetos, sistemas e soluções digitais.",
      cta: "EXPLORAR PORTFÓLIO",
    },
    contact: {
      title: ["VAMOS CRIAR ALGO", "EXTRAORDINÁRIO?"],
      text: "Conte sua ideia e descubra como podemos transformar seu projeto em realidade.",
      cta: "INICIAR CONVERSA",
    },
  },
  en: {
    signature: "DIGITAL SOLUTIONS FOR BUSINESS",
    title: ["What are you", "looking for?"],
    subtitle: "Technology, creativity and digital solutions to transform businesses.",
    portfolio: {
      title: ["EXPLORE OUR", "UNIVERSE"],
      text: "Explore our projects, systems and digital solutions.",
      cta: "EXPLORE PORTFOLIO",
    },
    contact: {
      title: ["LET'S CREATE", "SOMETHING EXTRAORDINARY?"],
      text: "Tell us your idea and find out how we can turn your project into reality.",
      cta: "START A CHAT",
    },
  },
} as const;

interface EntryGateProps {
  onEnter: () => void;
  /** Selo da campanha (entre o título e os painéis). */
  badge?: React.ReactNode;
  /** Camada decorativa de fundo (temas sazonais). */
  decor?: React.ReactNode;
  /** Detalhe sazonal sobre o balão de conversa. */
  bubbleAdornment?: React.ReactNode;
}

export function EntryGate({ onEnter, badge, decor, bubbleAdornment }: EntryGateProps) {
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

  const rise = (delay: number, y = 22) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="entry-title"
      className="entry-gate eg-root eg-bg fixed inset-0 z-[200] overflow-y-auto overflow-x-hidden text-[#fafafa] outline-none [&_.brand-logo]:!filter-none"
    >
      <div aria-hidden="true" className="eg-vignette pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="eg-floor pointer-events-none fixed inset-x-0 bottom-0 h-40" />
      {decor}

      <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[1500px] flex-col items-center justify-center px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))] sm:px-8 sm:py-8 lg:px-12">
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <BrandLogo size="xl" />
          <div className="mt-2 flex w-full items-center justify-center gap-3 sm:mt-3 sm:gap-4">
            <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-white/30 sm:w-16" />
            <p className="text-[9.5px] font-medium tracking-[0.28em] text-white/70 sm:text-[11px] sm:tracking-[0.4em]">
              {t.signature}
            </p>
            <span aria-hidden className="h-px w-8 bg-gradient-to-l from-transparent to-white/30 sm:w-16" />
          </div>
        </motion.div>

        <motion.h2
          id="entry-title"
          {...rise(0.2)}
          className="mt-4 text-center text-[clamp(2.1rem,5.4vw,4.3rem)] leading-[1.05] tracking-[-0.035em] sm:mt-5"
        >
          <span className="eg-title-light font-light">{t.title[0]}</span>{" "}
          <span className="eg-title-orange font-extrabold">{t.title[1]}</span>
        </motion.h2>
        <motion.p
          {...rise(0.32)}
          className="mt-2 max-w-2xl text-center text-[13.5px] font-light leading-relaxed text-white/70 sm:text-[17px]"
        >
          {t.subtitle}
        </motion.p>

        <motion.div {...rise(0.44, 16)} className="mt-6 sm:mt-7">
          {badge}
        </motion.div>

        <div className="mt-6 grid w-full grid-cols-1 gap-5 sm:mt-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-7">
          <motion.article
            {...rise(0.55, 34)}
            className="eg-panel group relative overflow-hidden rounded-[28px] sm:rounded-[34px]"
          >
            <div aria-hidden className="eg-panel-sheen pointer-events-none absolute inset-0" />
            <div className="relative grid min-h-[340px] grid-cols-1 gap-2 p-6 sm:min-h-[380px] sm:grid-cols-[1fr_1fr] sm:gap-0 sm:p-9 lg:min-h-[clamp(300px,40vh,430px)]">
              <div className="relative z-10 flex flex-col items-start">
                <span className="eg-icon-tile flex h-12 w-12 items-center justify-center rounded-2xl sm:h-14 sm:w-14">
                  <Layers className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.7} />
                </span>
                <h3 className="mt-5 leading-[1.02] tracking-[-0.02em]">
                  <span className="block text-[clamp(1.05rem,1.7vw,1.5rem)] font-bold text-white">{t.portfolio.title[0]}</span>
                  <span className="eg-orange-text block text-[clamp(2.3rem,3.9vw,3.5rem)] font-extrabold">{t.portfolio.title[1]}</span>
                </h3>
                <p className="mt-3 max-w-[16rem] text-[14px] font-light leading-relaxed text-white/75 sm:text-[15.5px]">
                  {t.portfolio.text}
                </p>
                <button
                  type="button"
                  onClick={onEnter}
                  className="eg-btn eg-btn--outline mt-6 inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full px-7 text-[13px] font-bold tracking-[0.08em] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff7a18] active:scale-[0.98]"
                >
                  {t.portfolio.cta}
                  <ArrowRight className="h-4 w-4 text-[#ff8a2a] transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
              <div className="relative mt-4 sm:mt-0">
                <div className="mx-auto w-[92%] max-w-[420px] sm:absolute sm:-right-[8%] sm:bottom-[-2%] sm:w-[118%] sm:max-w-none lg:-right-[16%] lg:w-[124%]">
                  <LaptopMockup />
                </div>
              </div>
            </div>
          </motion.article>

          <motion.article
            {...rise(0.65, 34)}
            className="eg-panel eg-panel--contact group relative overflow-hidden rounded-[28px] sm:rounded-[34px]"
          >
            <div aria-hidden className="eg-panel-sheen pointer-events-none absolute inset-0" />
            <div className="relative grid min-h-[340px] grid-cols-1 gap-2 p-6 sm:min-h-[380px] sm:grid-cols-[1.05fr_0.95fr] sm:gap-0 sm:p-9 lg:min-h-[clamp(300px,40vh,430px)]">
              <div className="relative z-10 flex flex-col items-start">
                <span className="eg-icon-tile flex h-12 w-12 items-center justify-center rounded-2xl sm:h-14 sm:w-14">
                  <MessagesSquare className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.7} />
                </span>
                <h3 className="mt-5 leading-[1.05] tracking-[-0.02em]">
                  <span className="block text-[clamp(1.05rem,1.7vw,1.5rem)] font-bold text-white">{t.contact.title[0]}</span>
                  <span className="eg-orange-text block text-[clamp(1.45rem,2.5vw,2.15rem)] font-extrabold">{t.contact.title[1]}</span>
                </h3>
                <p className="mt-3 max-w-[17rem] text-[14px] font-light leading-relaxed text-white/75 sm:text-[15.5px]">
                  {t.contact.text}
                </p>
                <a
                  href={buildEntryWhatsAppUrl(locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eg-btn eg-btn--solid mt-6 inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full px-7 text-[13px] font-bold tracking-[0.08em] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                  {t.contact.cta}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
              <div className="relative mt-4 sm:mt-0">
                <div className="mx-auto w-[78%] max-w-[330px] sm:absolute sm:-right-[6%] sm:bottom-[-4%] sm:w-[108%] sm:max-w-none lg:-right-[12%] lg:bottom-[-12%] lg:w-[124%] xl:-right-[14%] xl:w-[138%]">
                  <ChatMockup adornment={bubbleAdornment} />
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </div>
  );
}
