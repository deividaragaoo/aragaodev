import { cn } from "@/lib/utils";
import "./scene.css";

/** Widgets de HUD puramente ILUSTRATIVOS (não representam métricas reais). */

export function EqBars({ n = 12, className }: { n?: number; className?: string }) {
  return (
    <div className={cn("hud-eq", className)} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ animationDelay: `${(i * 137) % 900}ms`, animationDuration: `${1100 + ((i * 211) % 900)}ms` }} />
      ))}
    </div>
  );
}

export function Gauge({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("hud-gauge", className)} aria-hidden="true">
      <circle cx="50" cy="50" r="40" className="hud-gauge-track" />
      <circle cx="50" cy="50" r="40" className="hud-gauge-bar" pathLength={100} />
      <circle cx="50" cy="50" r="28" className="hud-gauge-inner" />
      <path d="M50 50 L50 18" className="hud-gauge-needle" />
    </svg>
  );
}

export function Sparkline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 48" className={cn("hud-spark", className)} aria-hidden="true" preserveAspectRatio="none">
      <path d="M0 40 L16 34 L32 38 L48 24 L64 28 L80 16 L96 22 L112 10 L128 14 L144 6 L160 9" pathLength={1} />
      <path d="M0 40 L16 34 L32 38 L48 24 L64 28 L80 16 L96 22 L112 10 L128 14 L144 6 L160 9 L160 48 L0 48Z" className="hud-spark-fill" />
    </svg>
  );
}

export function NodeGraph({ className }: { className?: string }) {
  const nodes = [[14, 30], [44, 12], [78, 24], [30, 56], [66, 60], [92, 48]] as const;
  const links = [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5]] as const;
  return (
    <svg viewBox="0 0 106 72" className={cn("hud-nodes", className)} aria-hidden="true">
      {links.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} style={{ animationDelay: `${i * 220}ms` }} />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3.2} style={{ animationDelay: `${i * 300}ms` }} />
      ))}
    </svg>
  );
}

export function Layers({ className }: { className?: string }) {
  return (
    <div className={cn("hud-layers", className)} aria-hidden="true">
      <i /><i /><i /><i />
    </div>
  );
}

/** Painel de vidro com cabeçalho técnico. `tone` define o contraste sobre fundo claro/escuro. */
export function HoloPanel({
  label,
  status,
  tone = "dark",
  className,
  children,
  style,
}: {
  label: string;
  status?: string;
  tone?: "dark" | "light";
  className?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div className={cn("holo", className)} data-tone={tone} style={style}>
      <div className="holo-head">
        <span className="holo-label">{label}</span>
        {status && (
          <span className="holo-status">
            <i aria-hidden="true" />
            {status}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}
