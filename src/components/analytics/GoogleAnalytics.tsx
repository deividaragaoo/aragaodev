"use client";

import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { readConsent, subscribeConsent } from "@/lib/consent";

// O ID de métricas é público (aparece no código da página). A variável de ambiente, se definida, tem prioridade.
const DEFAULT_GA_ID = "G-6CD0NKDDVS";
const GA_ID = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "").trim() || DEFAULT_GA_ID;
const VALID_ID = /^G-[A-Z0-9]{6,}$/;

type Gtag = (...args: unknown[]) => void;

/**
 * Google Analytics 4. Usa o ID G-6CD0NKDDVS (ou NEXT_PUBLIC_GA_MEASUREMENT_ID, se definido).
 * Só carrega após o visitante aceitar os cookies de análise (LGPD). Nunca carrega no painel /admin; ID inválido desativa o carregamento.
 */
export function GoogleAnalytics() {
  const pathname = usePathname();
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => null);
  const enabled = consent === "granted" && !!GA_ID && VALID_ID.test(GA_ID) && !pathname.startsWith("/admin");

  useEffect(() => {
    if (!enabled) return;
    // Eventos de conversão: cliques em WhatsApp, e-mail e no link do ARGO PDV.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a");
      const href = link?.getAttribute("href") ?? "";
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      if (!href || !gtag) return;
      if (href.includes("wa.me/")) gtag("event", "click_whatsapp", { link_url: href });
      else if (href.startsWith("mailto:")) gtag("event", "click_email");
      else if (href.includes("argopdv.com.br")) gtag("event", "click_argo_pdv", { link_url: href });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
