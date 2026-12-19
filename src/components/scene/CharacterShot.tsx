import Image from "next/image";
import { cn } from "@/lib/utils";

const BASE = "/brand/character/aragaodev-character";
const SHOTS = {
  full: { src: `${BASE}-full.webp`, width: 1024, height: 1536 },
  bust: { src: `${BASE}-bust.webp`, width: 850, height: 820 },
  torso: { src: `${BASE}-torso.webp`, width: 470, height: 550 },
  face: { src: `${BASE}-face.webp`, width: 320, height: 420 },
  shoes: { src: `${BASE}-shoes.webp`, width: 570, height: 214 },
} as const;

export type Shot = keyof typeof SHOTS;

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
}: {
  shot: Shot;
  className?: string;
  sizes: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  const s = SHOTS[shot];
  return (
    <Image
      src={s.src}
      width={s.width}
      height={s.height}
      sizes={sizes}
      quality={85}
      priority={priority}
      alt={decorative ? "" : "Personagem oficial da AragãoDev, de moletom preto com o símbolo A e fones de ouvido"}
      className={cn("h-auto w-full select-none", className)}
      draggable={false}
    />
  );
}
