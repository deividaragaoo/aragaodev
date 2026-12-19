import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Logomarca oficial da AragãoDev. Não é redesenhada: usa os arquivos originais.
 * - tone="light": versão para fundos claros (wordmark em grafite; derivada do original, mesma geometria).
 * - tone="dark": arquivo original (wordmark branco).
 */
export function HomeLogo({
  tone = "light",
  className,
  priority,
}: {
  tone?: "light" | "dark";
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={tone === "light" ? "/brand/aragaodev-logo-on-light.png" : "/brand/aragaodev-logo.png"}
      alt="AragãoDev"
      width={508}
      height={120}
      priority={priority}
      className={cn("h-9 w-auto object-contain", className)}
    />
  );
}
