import { cn } from "@/lib/utils";

type Tag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
type Props = { as?: Tag; className?: string; children: React.ReactNode } & React.HTMLAttributes<HTMLElement>;

function make(base: string, defaultTag: Tag) {
  return function Component({ as, className, children, ...rest }: Props) {
    const Tag = (as ?? defaultTag) as React.ElementType;
    return (
      <Tag className={cn(base, className)} {...rest}>
        {children}
      </Tag>
    );
  };
}

/** Escala tipográfica. Defina a tag semântica correta com `as` (a hierarquia H1 > H2 > H3 é responsabilidade da página). */
export const Display = make("ds-display", "h1");
export const Heading1 = make("ds-h1", "h1");
export const Heading2 = make("ds-h2", "h2");
export const Heading3 = make("ds-h3", "h3");
export const Lead = make("ds-lead", "p");
export const Body = make("ds-body", "p");
export const Small = make("ds-small", "p");
export const Eyebrow = make("ds-eyebrow", "p");
export const Label = make("ds-label", "span");
export const Metric = make("ds-metric", "p");

/** Destaque inline: marca-texto laranja sob a palavra. */
export function Highlight({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("ds-highlight", className)}>{children}</span>;
}

/** Palavra em laranja (usar em títulos grandes; para texto pequeno use a classe `ds-accent`). */
export function Accent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("ds-accent-large", className)}>{children}</span>;
}
