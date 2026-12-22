import Image, { getImageProps } from "next/image";
import { cn } from "@/lib/utils";

const BASE = "/brand/character/aragaodev-character";
const SHOTS = {
  full: { src: `${BASE}-full.webp`, width: 1024, height: 1536 },
  bust: { src: `${BASE}-bust.webp`, width: 850, height: 820 },
  torso: { src: `${BASE}-torso.webp`, width: 470, height: 550 },
  face: { src: `${BASE}-face.webp`, width: 320, height: 420 },
  shoes: { src: `${BASE}-shoes.webp`, width: 570, height: 214 },
} as const;

/** Segunda mascote oficial (feminina). Recortes literais do arquivo enviado; sem redesenho, espelhamento ou deformação. */
const BASE_ELA = "/brand/character/aragaodev-mascote-feminina";
const SHOTS_ELA = {
  full: { src: `${BASE_ELA}-full.webp`, width: 1024, height: 1536 },
  bust: { src: `${BASE_ELA}-bust.webp`, width: 620, height: 720 },
  torso: { src: `${BASE_ELA}-bust.webp`, width: 620, height: 720 },
  face: { src: `${BASE_ELA}-face.webp`, width: 400, height: 400 },
  shoes: { src: `${BASE_ELA}-full.webp`, width: 1024, height: 1536 },
} as const;

export type Shot = keyof typeof SHOTS;
export type Mascot = "ele" | "ela";
const pick = (who: Mascot) => (who === "ela" ? SHOTS_ELA : SHOTS);
const altOf = (who: Mascot) =>
  who === "ela"
    ? "Personagem oficial da AragãoDev, de cabelo longo, moletom preto com o símbolo A e fones de ouvido"
    : "Personagem oficial da AragãoDev, de moletom preto com o símbolo A e fones de ouvido";

/**
 * Enquadramentos do personagem oficial. Todos são RECORTES literais da imagem original
 * (nenhum pixel é redesenhado, espelhado ou deformado). Ver docs/etapa-03-plano-tecnico.md.
 */
export function CharacterShot({
  shot,
  className,
  sizes,
  priority,
  decorative,
  who = "ele",
}: {
  who?: Mascot;
  shot: Shot;
  className?: string;
  sizes: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  const s = pick(who)[shot];
  return (
    <Image
      src={s.src}
      width={s.width}
      height={s.height}
      sizes={sizes}
      quality={85}
      priority={priority}
      alt={decorative ? "" : altOf(who)}
      className={cn("h-auto w-full select-none", className)}
      draggable={false}
    />
  );
}

/**
 * Enquadramento por largura de tela com UMA única requisição: `<picture>` escolhe o recorte (desktop/mobile)
 * e o navegador baixa somente o necessário. (Duas <Image> com display:none baixam as duas.)
 */
export function CharacterArt({
  desktop,
  mobile,
  sizesDesktop,
  sizesMobile,
  breakpoint = 1024,
  priority,
  className,
  who = "ele",
}: {
  who?: Mascot;
  desktop: Shot;
  mobile: Shot;
  sizesDesktop: string;
  sizesMobile: string;
  breakpoint?: number;
  priority?: boolean;
  className?: string;
}) {
  const alt = altOf(who);
  const d = pick(who)[desktop];
  const m = pick(who)[mobile];
  const dp = getImageProps({ src: d.src, width: d.width, height: d.height, sizes: sizesDesktop, quality: 85, alt });
  const mp = getImageProps({ src: m.src, width: m.width, height: m.height, sizes: sizesMobile, quality: 85, alt, priority });
  return (
    <picture>
      <source media={`(min-width: ${breakpoint}px)`} srcSet={dp.props.srcSet} sizes={sizesDesktop} width={d.width} height={d.height} />
      <img {...mp.props} alt={alt} className={cn("h-auto w-full select-none", className)} draggable={false} />
    </picture>
  );
}
