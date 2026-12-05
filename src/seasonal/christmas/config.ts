/**
 * Tema de Natal — configuração central.
 * Desative sem alterar código com NEXT_PUBLIC_SEASON=off.
 */
export const CHRISTMAS_ACTIVE = process.env.NEXT_PUBLIC_SEASON !== "off";

export const christmasLogo = {
  src: "/seasonal/christmas/aragaodev-logo-natal.png",
  width: 508,
  height: 150, // 120 do logo original + 30 de margem superior para o gorro
  baseHeight: 120,
};

export const christmasIcons = {
  icon: [
    { url: "/seasonal/christmas/favicon-32.png", sizes: "32x32", type: "image/png" },
    { url: "/seasonal/christmas/favicon-48.png", sizes: "48x48", type: "image/png" },
    { url: "/seasonal/christmas/icon-192.png", sizes: "192x192", type: "image/png" },
    { url: "/seasonal/christmas/icon-512.png", sizes: "512x512", type: "image/png" },
  ],
  apple: [{ url: "/seasonal/christmas/apple-touch-icon.png", sizes: "180x180" }],
};

export const christmasGreeting = {
  pt: { title: "Boas Festas!", text: "Que o novo ano traga grandes projetos. — Equipe AragãoDev" },
  en: { title: "Happy Holidays!", text: "May the new year bring great projects. — AragãoDev team" },
};
