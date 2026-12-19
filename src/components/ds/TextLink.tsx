import Link from "next/link";
import { cn } from "@/lib/utils";

/** Link de texto com sublinhado animado. */
export function TextLink({
  href,
  children,
  className,
  ...rest
}: { href: string; children: React.ReactNode; className?: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const external = /^https?:\/\//.test(href) || href.startsWith("mailto:");
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn("ds-link", className)} {...rest}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cn("ds-link", className)} {...rest}>
      {children}
    </Link>
  );
}
