import Image from "next/image";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Notebook em perspectiva exibindo a tela padronizada de um projeto. */
export function LaptopFrame({
  src,
  alt,
  sizes,
  priority,
  className,
  stone,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  stone?: boolean;
}) {
  return (
    <div className={cn("pf-laptop", className)}>
      <div className="pf-laptop-inner">
        <div className="pf-screen">
          <div className="pf-screen-img">
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              quality={75}
              priority={priority}
              className="object-cover object-left-top"
            />
          </div>
          <div className="pf-screen-glare" />
        </div>
        <div className="pf-deck" />
      </div>
      {stone ? <div className="pf-stone" aria-hidden="true" /> : <div className="pf-base" aria-hidden="true" />}
    </div>
  );
}

/** Capa padronizada: mesma proporção, mesmo mockup, fundo com o brilho da marca de cada projeto. */
export function ProjectCover({
  project,
  sizes,
  className,
  laptopClassName,
  priority,
}: {
  project: Project;
  sizes: string;
  className?: string;
  laptopClassName?: string;
  priority?: boolean;
}) {
  const alt = project.gallery[0]?.alt ?? `Tela do projeto ${project.title}`;
  return (
    <div
      className={cn("pf-cover flex items-center justify-center", className)}
      style={{ ["--accent" as string]: project.accent }}
    >
      <LaptopFrame
        src={project.screen}
        alt={alt}
        sizes={sizes}
        priority={priority}
        className={cn("relative z-10 w-[84%]", laptopClassName)}
      />
    </div>
  );
}
