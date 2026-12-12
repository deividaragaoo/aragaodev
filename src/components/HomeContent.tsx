"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ContactNamePanel } from "@/components/ui/ContactNamePanel";
import { EntryGate } from "@/components/entry/EntryGate";
import { BlackNatalBanner, BlackNatalServices, BlackNatalGateBadge, CAMPAIGN_ID } from "@/campaign/black-natal";
import { BubbleHat, CHRISTMAS_ACTIVE, GateDecor, SealHat } from "@/seasonal";
import { VirtualAgent } from "@/components/ui/VirtualAgent";
import { SitePreferencesProvider } from "@/components/providers/SitePreferences";
import type { Locale, Theme } from "@/lib/i18n";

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
      <div inert={gateOpen} aria-hidden={gateOpen || undefined}>
      <LoadingScreen />
      <Navbar onRequestContact={() => setContactPanelOpen(true)} />
      <main className="pb-fab-safe">
        <Hero
          onRequestContact={() => setContactPanelOpen(true)}
        />
        <BlackNatalBanner />
        <BlackNatalServices />
        <Projects />
        <Services />
        <FinalCTA onRequestContact={() => setContactPanelOpen(true)} />
      </main>
      <Footer onRequestContact={() => setContactPanelOpen(true)} />
      <ContactNamePanel
        open={contactPanelOpen}
        onClose={() => setContactPanelOpen(false)}
      />
      <VirtualAgent hidden={contactPanelOpen} />
      </div>
    </SitePreferencesProvider>
  );
}
