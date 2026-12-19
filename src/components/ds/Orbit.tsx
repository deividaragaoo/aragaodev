import { cn } from "@/lib/utils";

/** Arco gráfico decorativo (curva orbital genérica) para compor fundos. Não é a logomarca. */
export function Orbit({ className, strokeWidth = 2 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 600 600"
      fill="none"
      className={cn("ds-orbit", className)}
    >
      <ellipse cx="300" cy="300" rx="280" ry="110" transform="rotate(-24 300 300)" stroke="currentColor" strokeWidth={strokeWidth} strokeDasharray="1 0" pathLength="1" />
      <ellipse cx="300" cy="300" rx="220" ry="80" transform="rotate(-24 300 300)" stroke="currentColor" strokeOpacity="0.4" strokeWidth={strokeWidth} />
    </svg>
  );
}
