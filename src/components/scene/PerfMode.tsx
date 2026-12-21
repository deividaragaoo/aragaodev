"use client";

import { useEffect } from "react";
import { isLiteDevice } from "@/lib/perf";

/** Marca <html data-perf="lite|full"> para o CSS escolher a versão leve ou a 3D completa. */
export function PerfMode() {
  useEffect(() => {
    const set = () => { document.documentElement.dataset.perf = isLiteDevice() ? "lite" : "full"; };
    document.documentElement.dataset.js = "1";
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);
  return null;
}
