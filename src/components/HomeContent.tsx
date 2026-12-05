"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ContactNamePanel } from "@/components/ui/ContactNamePanel";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { EntryGate, markEntered } from "@/components/entry/EntryGate";
import { BlackNatalBanner, BlackNatalServices, BlackNatalGateBadge, CAMPAIGN_ID } from "@/campaign/black-natal";
import { VirtualAgent } from "@/components/ui/VirtualAgent";
import { SitePreferencesProvider } from "@/components/providers/SitePreferences";
import type { Project } from "@/lib/data";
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
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [contactPanelOpen, setContactPanelOpen] = useState(false);

  // Links diretos (ex.: /#projetos) pulam a tela de escolha.
  useEffect(() => {
    if (!gateOpen || !window.location.hash) return;
    markEntered();
    const id = requestAnimationFrame(() => setGateOpen(false));
    return () => cancelAnimationFrame(id);
  }, [gateOpen]);

  const enterSite = (targetId?: string) => {
    markEntered();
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
          badge={<BlackNatalGateBadge onClick={() => enterSite(CAMPAIGN_ID)} />}
        />}
      <div inert={gateOpen} aria-hidden={gateOpen || undefined}>
      <LoadingScreen />
      <Navbar onRequestContact={() => setContactPanelOpen(true)} />
      <main className="pb-fab-safe">
        <Hero
          onProjectSelect={setSelectedProject}
          onRequestContact={() => setContactPanelOpen(true)}
        />
        <BlackNatalBanner />
        <BlackNatalServices />
        <Projects onProjectSelect={setSelectedProject} />
        <Services />
        <FinalCTA onRequestContact={() => setContactPanelOpen(true)} />
      </main>
      <Footer onRequestContact={() => setContactPanelOpen(true)} />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestContact={() => {
          setSelectedProject(null);
          setContactPanelOpen(true);
        }}
      />
      <ContactNamePanel
        open={contactPanelOpen}
        onClose={() => setContactPanelOpen(false)}
      />
      <VirtualAgent hidden={!!selectedProject || contactPanelOpen} />
      </div>
    </SitePreferencesProvider>
  );
}
