"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { CharacterShot } from "@/components/scene/CharacterShot";
import { contact } from "@/lib/data";
import { usePreferences } from "@/components/providers/SitePreferences";

interface VirtualAgentProps {
  hidden?: boolean;
}

export function VirtualAgent({ hidden = false }: VirtualAgentProps) {
  const { t } = usePreferences();
  const messages = t.agent.messages;
  const whatsappUrl = `${contact.whatsapp.url}?text=${encodeURIComponent(t.agent.whatsappMessage)}`;
  const [visible, setVisible] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [minimized, setMinimized] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(true);
      const isDesktop = window.matchMedia("(min-width: 640px)").matches;
      if (isDesktop) setMinimized(false);
    }, 2800);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible || minimized || hidden) return;

    const fullText = messages[messageIndex];
    let index = 0;
    setTypedText("");

    const typing = window.setInterval(() => {
      index += 1;
      setTypedText(fullText.slice(0, index));

      if (index >= fullText.length) {
        window.clearInterval(typing);
      }
    }, 38);

    return () => window.clearInterval(typing);
  }, [visible, minimized, messageIndex, hidden, messages]);

  useEffect(() => {
    setMessageIndex(0);
    setTypedText("");
  }, [messages]);

  useEffect(() => {
    if (!visible || minimized || hidden) return;

    const cycle = window.setInterval(() => {
      setMessageIndex((current) => (current + 1) % messages.length);
    }, 7000);

    return () => window.clearInterval(cycle);
  }, [visible, minimized, hidden, messages.length]);

  if (hidden) return null;

  return (
    <AnimatePresence>
      {visible && (
        <div
          className="fixed z-[80] flex flex-col items-end gap-3 pointer-events-none"
          style={{
            bottom: "max(1rem, env(safe-area-inset-bottom, 0px))",
            right: "max(1rem, env(safe-area-inset-right, 0px))",
          }}
        >
          <AnimatePresence mode="wait">
            {!minimized && (
              <motion.div
                key="bubble"
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-auto relative w-[min(19rem,calc(100vw-2rem))]"
              >
                {/* Borda em degradê laranja (1px) ao redor do cartão grafite */}
                <div className="rounded-[1.4rem] bg-gradient-to-br from-[#ff8a2a]/70 via-white/10 to-white/5 p-px shadow-[0_28px_60px_-18px_rgba(0,0,0,0.7),0_0_44px_-14px_rgba(255,106,0,0.45)]">
                  <div className="relative rounded-[calc(1.4rem-1px)] bg-[#111113] p-4 text-white">
                    <button
                      type="button"
                      onClick={() => setMinimized(true)}
                      aria-label={t.agent.minimize}
                      className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full text-white/55 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex items-center gap-3 pr-8">
                      <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#ff8a2a]/60 bg-[#ffe9d6]">
                        <CharacterShot who="ela" shot="face" decorative sizes="48px" className="!h-full !w-full scale-110 object-cover object-top" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-[family-name:var(--font-display)] text-[0.9375rem] font-bold leading-tight">AragãoDev</span>
                        <span className="mt-1 flex items-center gap-1.5 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-white/55">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" />
                          {t.agent.title}
                        </span>
                      </span>
                    </div>

                    <p className="mt-4 min-h-[2.8rem] rounded-2xl rounded-tl-md bg-white/[0.06] px-3.5 py-3 text-[0.9rem] leading-snug text-white/90" aria-live="polite">
                      {typedText}
                    </p>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff6a00] to-[#ff8a2a] px-4 py-3 text-[0.875rem] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(255,106,0,0.8)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      {t.agent.whatsapp}
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={() => setMinimized((current) => !current)}
            aria-label={minimized ? t.agent.open : t.agent.close}
            className="pointer-events-auto relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#ff8a2a] to-[#ff6a00] p-[2px] shadow-[0_14px_32px_-10px_rgba(255,106,0,0.7),0_0_0_4px_rgba(17,17,19,0.85)] transition-transform duration-200 hover:scale-105 active:scale-95"
            whileTap={{ scale: 0.94 }}
          >
            <span className="relative block h-full w-full overflow-hidden rounded-full bg-[#ffe9d6]">
              <CharacterShot who="ela" shot="face" decorative sizes="56px" className="!h-full !w-full scale-110 object-cover object-top" />
            </span>
            {minimized && (
              <span className="absolute right-0 top-0 h-3 w-3 rounded-full border-2 border-[#111113] bg-[#25D366]" />
            )}
          </motion.button>
        </div>
      )}
    </AnimatePresence>
  );
}
