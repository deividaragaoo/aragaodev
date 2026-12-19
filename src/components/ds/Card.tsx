import { cn } from "@/lib/utils";

/** Card: `soft`, `outline`, `dark` e `glow` (borda de laranja). `interactive` ativa o hover de elevação. */
export function Card({
  variant = "default",
  interactive = false,
  as: Tag = "div",
  className,
  children,
  ...rest
}: {
  variant?: "default" | "soft" | "outline" | "dark" | "glow";
  interactive?: boolean;
  as?: "div" | "article" | "li" | "section";
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <Tag data-variant={variant} data-interactive={interactive || undefined} className={cn("ds-card", className)} {...rest}>
      {children}
    </Tag>
  );
}
