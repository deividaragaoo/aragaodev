"use client";

import { useEffect, useRef, useState } from "react";
import { SYMBOL_BODY, SYMBOL_FOOT, SYMBOL_VIEWBOX } from "./symbol-paths";
import "./intro.css";

/** Duração total (ms): a abertura libera o site em RELEASE_MS e some por completo em END_MS. */
const RELEASE_MS = 4150;
const END_MS = 4850;
export const INTRO_KEY = "ad-intro-seen";

const NAME = ["A", "R", "A", "G", "Ã", "O"];
const NAME_ORANGE = ["D", "E", "V"];
const TAGLINE = ["Tecnologia", "que", "transforma", "negócios."];

/**
 * Vinheta de abertura da marca (camada independente do site).
 * - Só aparece na primeira visita da sessão: o script em <head> marca `html[data-intro]` (sem JS, ou com movimento reduzido, nada aparece).
 * - 100% CSS (transform/opacity) + SVG; o componente só controla o fim, o "Pular" e a limpeza.
 * - Enquanto `data-intro` existe, a rolagem fica travada e as entradas do Hero ficam em pausa; ao liberar, o Hero anima por baixo da dissolução.
 */
export function BrandIntro() {
  const [active, setActive] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);

  useEffect(() => {
    const html = document.documentElement;
    const root = rootRef.current;
    if (!html.hasAttribute("data-intro") || !root) {
      setActive(false);
      return;
    }
    try { sessionStorage.setItem(INTRO_KEY, "1"); } catch { /* sem armazenamento: apenas não lembra */ }

    // Medida do nome: o símbolo começa centralizado e desliza para abrir espaço (valores em px, usados só em transform)
    const n = nameRef.current;
    if (n) {
      root.style.setProperty("--bi-sx", `${Math.round(n.offsetWidth / 2 + 14)}px`);
      root.style.setProperty("--bi-sy", `${Math.round(n.offsetHeight / 2 + 12)}px`);
    }

    const timers: number[] = [];
    const release = () => { html.removeAttribute("data-intro"); };
    const finish = (fast: boolean) => {
      if (doneRef.current) return;
      doneRef.current = true;
      timers.forEach(window.clearTimeout);
      root.classList.add(fast ? "bi-skip" : "bi-out");
      release();
      timers.push(window.setTimeout(() => setActive(false), fast ? 450 : END_MS - RELEASE_MS + 100));
    };
    timers.push(window.setTimeout(() => finish(false), RELEASE_MS));
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") finish(true); };
    window.addEventListener("keydown", onKey);
    (root as HTMLElement & { __skip?: () => void }).__skip = () => finish(true);
    return () => { timers.forEach(window.clearTimeout); window.removeEventListener("keydown", onKey); release(); };
  }, []);

  if (!active) return null;

  const skip = () => (rootRef.current as (HTMLDivElement & { __skip?: () => void }) | null)?.__skip?.();

  return (
    <div ref={rootRef} className="bi-root" role="presentation">
      <div aria-hidden="true" className="bi-glow" />
      <div aria-hidden="true" className="bi-spark" />
      <div className="bi-stage">
        <div className="bi-group">
          <div aria-hidden="true" className="bi-mark-wrap">
            <div className="bi-mark">
              <svg viewBox={SYMBOL_VIEWBOX} className="bi-svg" focusable="false">
                <defs>
                  <linearGradient id="bi-grad" gradientUnits="userSpaceOnUse" x1="38" y1="30" x2="128" y2="118">
                    <stop offset="0" stopColor="#ec0016" />
                    <stop offset="0.5" stopColor="#f2380a" />
                    <stop offset="1" stopColor="#ff9300" />
                  </linearGradient>
                  <linearGradient id="bi-sheen" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="34" y2="0">
                    <stop offset="0" stopColor="#fff" stopOpacity="0" />
                    <stop offset="0.5" stopColor="#fff" stopOpacity="0.6" />
                    <stop offset="1" stopColor="#fff" stopOpacity="0" />
                  </linearGradient>
                  <clipPath id="bi-clip"><path d={SYMBOL_BODY} /><path d={SYMBOL_FOOT} /></clipPath>
                </defs>
                {/* profundidade: duas camadas de extrusão que se abrem na materialização */}
                <g className="bi-ext bi-ext-2"><path d={SYMBOL_BODY} /><path d={SYMBOL_FOOT} /></g>
                <g className="bi-ext bi-ext-1"><path d={SYMBOL_BODY} /><path d={SYMBOL_FOOT} /></g>
                <g className="bi-fill"><path d={SYMBOL_BODY} fill="url(#bi-grad)" /><path d={SYMBOL_FOOT} fill="url(#bi-grad)" /></g>
                <g clipPath="url(#bi-clip)"><rect className="bi-sheen" x="-40" y="0" width="34" height="150" fill="url(#bi-sheen)" /></g>
                {/* traçado de luz: linha que se desenha + cometa brilhante na ponta */}
                <g className="bi-lines" fill="none" strokeLinejoin="round">
                  <path className="bi-trace bi-trace-body" d={SYMBOL_BODY} pathLength={1} />
                  <path className="bi-trace bi-trace-foot" d={SYMBOL_FOOT} pathLength={1} />
                  <path className="bi-comet bi-comet-body" d={SYMBOL_BODY} pathLength={1} />
                  <path className="bi-comet bi-comet-foot" d={SYMBOL_FOOT} pathLength={1} />
                </g>
              </svg>
            </div>
            <div className="bi-floor" />
          </div>

          <div className="bi-text">
            <div ref={nameRef} className="bi-name-wrap">
              <p className="bi-name"><span className="sr-only">AragãoDev</span>
                {NAME.map((l, i) => (<span key={i} aria-hidden="true" className="bi-ch" style={{ ["--i" as string]: i }}>{l}</span>))}
                {NAME_ORANGE.map((l, i) => (<span key={`o${i}`} aria-hidden="true" className="bi-ch bi-ch-o" style={{ ["--i" as string]: NAME.length + i }}>{l}</span>))}
              </p>
              <span aria-hidden="true" className="bi-rule" />
              <p className="bi-tag"><span className="sr-only">Tecnologia que transforma negócios.</span>
                {TAGLINE.map((w, i) => (<span key={w} aria-hidden="true" className="bi-w" style={{ ["--i" as string]: i }}>{w}</span>))}
              </p>
            </div>
          </div>
        </div>
      </div>
      <button type="button" className="bi-skip-btn" onClick={skip}>Pular abertura</button>
    </div>
  );
}
