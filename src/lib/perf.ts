/** Detecta dispositivos em que a versão 3D pesada deve ser trocada por uma versão leve. */
export function isLiteDevice(): boolean {
  if (typeof window === "undefined") return false;
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
  const small = window.matchMedia("(max-width: 899px)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const weak = (n.hardwareConcurrency ?? 8) <= 4 || (n.deviceMemory ?? 8) <= 4;
  const saver = !!n.connection?.saveData || /2g/.test(n.connection?.effectiveType ?? "");
  return small || coarse || weak || saver;
}
