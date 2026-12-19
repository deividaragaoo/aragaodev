/**
 * Tokens e variantes de movimento do Design System (espelham as variáveis --ds-ease-* e --ds-dur-*).
 * Regras: animar só `transform` e `opacity`; respeitar prefers-reduced-motion; disparar uma única vez.
 */
export const ease = {
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
};

export const duration = { fast: 0.15, base: 0.26, slow: 0.6, hero: 0.9 } as const;

/** Distâncias padrão de entrada (px). */
export const distance = { sm: 12, md: 24, lg: 48 } as const;

/** Atraso entre itens de uma lista/grade (s). */
export const stagger = 0.08;

/** Viewport padrão para animações por rolagem: dispara uma vez, um pouco antes de entrar na tela. */
export const viewportOnce = { once: true, margin: "-60px" } as const;

export type RevealDirection = "up" | "down" | "left" | "right" | "none";

export function revealOffset(direction: RevealDirection, px: number) {
  switch (direction) {
    case "up": return { x: 0, y: px };
    case "down": return { x: 0, y: -px };
    case "left": return { x: px, y: 0 };
    case "right": return { x: -px, y: 0 };
    default: return { x: 0, y: 0 };
  }
}
