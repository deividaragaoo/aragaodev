import { contact } from "@/lib/data";

export function buildQuoteWhatsAppUrl(name: string, locale: "pt" | "en" = "pt") {
  const trimmed = name.trim();
  const message =
    locale === "en"
      ? `Hi, my name is ${trimmed} and I'd like a quote for a custom project for my company.`
      : `Olá me chamo ${trimmed} e queria orçamentar um projeto personalizado para minha empresa`;
  return `${contact.whatsapp.url}?text=${encodeURIComponent(message)}`;
}

export function buildEntryWhatsAppUrl(locale: "pt" | "en" = "pt") {
  const message =
    locale === "en"
      ? "Hi! I visited the AragãoDev website and would like to talk about a project."
      : "Olá! Acessei o site da AragãoDev e gostaria de conversar sobre um projeto.";
  return `${contact.whatsapp.url}?text=${encodeURIComponent(message)}`;
}
