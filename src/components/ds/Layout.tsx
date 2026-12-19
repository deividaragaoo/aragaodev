import { cn } from "@/lib/utils";

/** Container com largura máxima e margens laterais fluidas. */
export function Container({
  size = "lg",
  className,
  children,
  ...rest
}: { size?: "sm" | "md" | "lg" | "xl" | "full"; className?: string; children: React.ReactNode } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div data-size={size} className={cn("ds-container", className)} {...rest}>
      {children}
    </div>
  );
}

/** Seção com respiro vertical padrão e tom de fundo (`light` é o padrão; `dark` para momentos cinematográficos). */
export function Section({
  tone = "light",
  space = "md",
  className,
  children,
  ...rest
}: {
  tone?: "light" | "white" | "soft" | "orange" | "dark";
  space?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      data-tone={tone}
      data-space={space}
      className={cn("ds-section", tone === "dark" && "ds-tone-dark", className)}
      {...rest}
    >
      {children}
    </section>
  );
}

export function Divider({ variant = "line", className }: { variant?: "line" | "gradient"; className?: string }) {
  return <hr data-variant={variant} className={cn("ds-divider", className)} />;
}
