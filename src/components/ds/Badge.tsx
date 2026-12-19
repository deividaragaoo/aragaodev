import { cn } from "@/lib/utils";

export function Badge({
  variant = "orange",
  dot = false,
  className,
  children,
}: {
  variant?: "orange" | "neutral" | "outline" | "dark";
  dot?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span data-variant={variant} className={cn("ds-badge", className)}>
      {dot && <span aria-hidden className="ds-badge-dot" />}
      {children}
    </span>
  );
}
