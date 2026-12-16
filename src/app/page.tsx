import type { Metadata } from "next";
import { cookies } from "next/headers";
import { HomeContent } from "@/components/HomeContent";
import { parseLocale, parseTheme } from "@/lib/i18n";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

/** Metadados exclusivos da página inicial: apresentam a AragãoDev como empresa (nunca um projeto do portfólio). */
export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
};

export default async function Home() {
  const jar = await cookies();
  const locale = parseLocale(jar.get("aragao-lang")?.value);
  const theme = parseTheme(jar.get("aragao-theme")?.value);

  // A tela de escolha aparece em todo carregamento do domínio principal (acesso, F5, nova aba).
  return (
    <HomeContent
      initialLocale={locale}
      initialTheme={theme}
      showEntryGate
    />
  );
}
