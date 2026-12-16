/** Consentimento de cookies de análise (LGPD). Guardado só neste navegador (localStorage). */
export type Consent = "granted" | "denied" | null;

const KEY = "aragao-consent";
const EVENT = "aragao-consent-change";

export function readConsent(): Consent {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: Exclude<Consent, null> | "reset") {
  try {
    if (value === "reset") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, value);
  } catch {
    /* navegação privada: segue sem persistir */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeConsent(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
