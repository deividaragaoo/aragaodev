"use client";

import { PerfMode } from "@/components/scene/PerfMode";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/home/SiteHeader";
import { EntryScene } from "@/components/home/scenes/EntryScene";
import { EngineScene } from "@/components/home/scenes/EngineScene";
import { EcosystemScene } from "@/components/home/scenes/EcosystemScene";
import { WorksScene } from "@/components/home/scenes/WorksScene";
import { ArgoScene } from "@/components/home/scenes/ArgoScene";
import { AboutSection } from "@/components/home/AboutSection";
import { DifferentialsSection } from "@/components/home/DifferentialsSection";
import { ClosingSection } from "@/components/home/ClosingSection";
import "@/components/home/home.css";
import { EntryGate } from "@/components/entry/EntryGate";
import { BlackNatalBanner, BlackNatalServices, BlackNatalGateBadge, CAMPAIGN_ID } from "@/campaign/black-natal";
import { BubbleHat, CHRISTMAS_ACTIVE, GateDecor, SealHat } from "@/seasonal";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SitePreferencesProvider } from "@/components/providers/SitePreferences";
import type { Locale, Theme } from "@/lib/i18n";

// Carregados fora do caminho crítico: o conteúdo principal não depende deles.
const VirtualAgent = dynamic(() => import("@/components/ui/VirtualAgent").then((m) => m.VirtualAgent), { ssr: false });
const ContactNamePanel = dynamic(() => import("@/components/ui/ContactNamePanel").then((m) => m.ContactNamePanel), {
  ssr: false,
});

export function HomeContent({
  initialLocale,
  initialTheme,
  showEntryGate = false,
}: {
  initialLocale: Locale;
  initialTheme: Theme;
  showEntryGate?: boolean;
}) {
  const [gateOpen, setGateOpen] = useState(showEntryGate);
  const [contactPanelOpen, setContactPanelOpen] = useState(false);
  // O painel de contato só é baixado na primeira vez que é aberto.
  const [contactMounted, setContactMounted] = useState(false);
  if (contactPanelOpen && !contactMounted) setContactMounted(true);

  const enterSite = (targetId?: string) => {
    setGateOpen(false);
    window.scrollTo({ top: 0 });
    if (targetId) {
      setTimeout(() => document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" }), 450);
    }
  };

  return (
    <SitePreferencesProvider
      initialLocale={initialLocale}
      initialTheme={initialTheme}
    >
      <MotionProvider>
      <PerfMode />
      {gateOpen && <EntryGate
          onEnter={() => enterSite()}
          badge={
            <BlackNatalGateBadge
              onClick={() => enterSite(CAMPAIGN_ID)}
              adornment={CHRISTMAS_ACTIVE ? <SealHat /> : null}
            />
          }
          decor={CHRISTMAS_ACTIVE ? <GateDecor /> : null}
          bubbleAdornment={CHRISTMAS_ACTIVE ? <BubbleHat /> : null}
        />}
      <div inert={gateOpen} aria-hidden={gateOpen || undefined} className="ds ds-home">
      <SiteHeader onRequestContact={() => setContactPanelOpen(true)} ready={!gateOpen} />
      <main className="pb-fab-safe">
        <EntryScene onRequestContact={() => setContactPanelOpen(true)} ready={!gateOpen} />
        <AboutSection />
        <EngineScene />
        <EcosystemScene />
        <WorksScene />
        <ArgoScene />
        <DifferentialsSection />
        <BlackNatalBanner />
        <BlackNatalServices />
        <ClosingSection onRequestContact={() => setContactPanelOpen(true)} />
      </main>
      <Footer onRequestContact={() => setContactPanelOpen(true)} />
      {contactMounted && (
        <ContactNamePanel
          open={contactPanelOpen}
          onClose={() => setContactPanelOpen(false)}
        />
      )}
      <VirtualAgent hidden={contactPanelOpen} />
      </div>
      </MotionProvider>
    </SitePreferencesProvider>
  );
}
