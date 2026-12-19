import { getImageProps } from "next/image";
import { cn } from "@/lib/utils";

const BASE = "/brand/character";
const FULL = { src: `${BASE}/aragaodev-character-full.webp`, width: 1024, height: 1536 };
const BUST = { src: `${BASE}/aragaodev-character-bust.webp`, width: 850, height: 820 };

type Frame = "full" | "bust";

/**
 * Personagem oficial da AragãoDev (arquivo de referência: aragaodev-character.original.webp).
 * Os enquadramentos são RECORTES proporcionais da imagem original — nunca deformações.
 * `mobile`/`desktop` escolhem o enquadramento por largura de tela (a partir de 768 px usa `desktop`).
 */
export function Character({
  desktop = "full",
  mobile = "bust",
  glow = false,
  priority = false,
  alt = "Personagem oficial da AragãoDev, de moletom preto com o símbolo A, fones de ouvido e braços cruzados",
  className,
  imgClassName,
  sizes = "(min-width: 768px) 40vw, 90vw",
}: {
  desktop?: Frame;
  mobile?: Frame;
  glow?: boolean;
  priority?: boolean;
  alt?: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
}) {
  const pick = (f: Frame) => (f === "full" ? FULL : BUST);
  const d = getImageProps({ ...pick(desktop), alt, sizes, quality: 85, priority });
  const m = getImageProps({ ...pick(mobile), alt, sizes, quality: 85, priority });
  const { srcSet: desktopSet } = d.props;

  return (
    <div className={cn("relative isolate", className)}>
      {glow && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-[-10%] bottom-[-5%] top-[10%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(255,106,0,0.35),transparent_72%)] blur-2xl"
        />
      )}
      <picture>
        <source media="(min-width: 768px)" srcSet={desktopSet} sizes={sizes} />
        <img
          {...m.props}
          alt={alt}
          className={cn("h-auto w-full select-none object-contain drop-shadow-[0_24px_40px_rgba(22,23,26,0.25)]", imgClassName)}
          draggable={false}
        />
      </picture>
    </div>
  );
}
