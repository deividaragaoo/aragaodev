import Link from "next/link";
import { cn } from "@/lib/utils";

type Common = {
  variant?: "primary" | "dark" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
};
type AsButton = Common & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof Common> & { href?: undefined };
type AsLink = Common & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof Common> & { href: string };

/** Botão do Design System. Com `href` vira link (interno via next/link, externo com rel seguro). */
export function Button(props: AsButton | AsLink) {
  const { variant = "primary", size = "md", className, children, ...rest } = props;
  const cls = cn("ds-btn", className);
  if ("href" in rest && rest.href) {
    const { href, target, rel, ...anchor } = rest as AsLink;
    const external = /^https?:\/\//.test(href) || href.startsWith("mailto:");
    return external ? (
      <a
        href={href}
        target={target ?? (href.startsWith("mailto:") ? undefined : "_blank")}
        rel={rel ?? "noopener noreferrer"}
        data-variant={variant}
        data-size={size}
        className={cls}
        {...anchor}
      >
        {children}
      </a>
    ) : (
      <Link href={href} data-variant={variant} data-size={size} className={cls} {...anchor}>
        {children}
      </Link>
    );
  }
  const { type = "button", ...button } = rest as AsButton;
  return (
    <button type={type} data-variant={variant} data-size={size} className={cls} {...button}>
      {children}
    </button>
  );
}
