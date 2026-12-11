"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { seasonLogo } from "@/seasonal";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "default" | "nav";
}

const sizeStyles = {
  sm: "h-8 sm:h-9",
  md: "h-10 sm:h-11",
  lg: "h-12 sm:h-14",
  xl: "h-14 sm:h-[4.5rem] lg:h-[5.25rem]",
};

export function BrandLogo({ className, size = "md" }: BrandLogoProps) {
  if (seasonLogo) {
    // Versão sazonal: mesma caixa do logo original; o gorro avança sobre a margem superior.
    return (
      <div
        className={cn("relative inline-block", sizeStyles[size], className)}
        style={{ aspectRatio: `${seasonLogo.width} / ${seasonLogo.baseHeight}` }}
      >
        <Image
          src={seasonLogo.src}
          alt="Aragão Dev."
          width={seasonLogo.width}
          height={seasonLogo.height}
          className="brand-logo absolute bottom-0 left-0 h-[125%] w-auto max-w-none"
          priority={size === "sm"}
        />
      </div>
    );
  }

  return (
    <div className={cn("inline-flex items-center", className)}>
      <Image
        src="/brand/aragaodev-logo.png"
        alt="Aragão Dev."
        width={508}
        height={120}
        className={cn("w-auto object-contain brand-logo", sizeStyles[size])}
        priority={size === "sm"}
      />
    </div>
  );
}
