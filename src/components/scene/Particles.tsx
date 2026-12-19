"use client";

import { useEffect, useRef } from "react";
import { isLiteDevice } from "@/lib/perf";

/**
 * Partículas laranja discretas com linhas de conexão (canvas 2D, código próprio).
 * Só roda em telas largas com ponteiro fino, pausa fora da área visível e não existe com movimento reduzido.
 */
export function Particles({ count = 34, className, color = "255,106,0" }: { count?: number; className?: string; color?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const fine = window.matchMedia("(min-width: 900px) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce || isLiteDevice()) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, raf = 0, visible = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const pts = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.00012, vy: -Math.random() * 0.00014 - 0.00003, r: Math.random() * 1.4 + 0.6,
    }));

    const size = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx * 16; p.y += p.vy * 16;
        if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        if (p.x < -0.02) p.x = 1.02; else if (p.x > 1.02) p.x = -0.02;
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const d = Math.hypot((a.x - b.x) * w, (a.y - b.y) * h);
          if (d < 120) {
            ctx.strokeStyle = `rgba(${color},${(1 - d / 120) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x * w, a.y * h); ctx.lineTo(b.x * w, b.y * h); ctx.stroke();
          }
        }
        const pulse = 0.55 + 0.35 * Math.sin(t / 900 + i);
        ctx.fillStyle = `rgba(${color},${pulse})`;
        ctx.beginPath(); ctx.arc(a.x * w, a.y * h, a.r, 0, Math.PI * 2); ctx.fill();
      }
    };
    size();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(canvas);
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, [count, color]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
