import { Reveal } from "../motion-bits";

/** A linha-horizonte laranja: identidade que liga as cenas. Abre dos dois lados quando a seção entra na tela. */
export function HorizonEdge({ position = "top", inset = 14, className = "" }: { position?: "top" | "bottom"; inset?: number; className?: string }) {
  const pos = position === "top" ? "top-0" : "bottom-0";
  return (
    <>
      <Reveal dir="line" aria-hidden="true" className={`st-hz st-hz-l ${pos} ${className}`} style={{ left: `${inset}%` }} />
      <Reveal dir="lineR" aria-hidden="true" className={`st-hz st-hz-r ${pos} ${className}`} style={{ right: `${inset}%` }} />
    </>
  );
}
