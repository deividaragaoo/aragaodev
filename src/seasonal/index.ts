import type { Metadata } from "next";
import { CHRISTMAS_ACTIVE, christmasIcons, christmasLogo } from "./christmas/config";

/** Ponto único de integração dos temas sazonais. */
export const season = CHRISTMAS_ACTIVE ? ("christmas" as const) : undefined;

/** Logo sazonal (ou undefined para usar o original). */
export const seasonLogo = CHRISTMAS_ACTIVE ? christmasLogo : undefined;

const defaultIcons: Metadata["icons"] = {
  icon: [
    { url: "/favicon.ico", sizes: "any" },
    { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
    { url: "/brand/favicon-48.png", sizes: "48x48", type: "image/png" },
    { url: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
  ],
  apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180" }],
};

export const siteIcons: Metadata["icons"] = CHRISTMAS_ACTIVE
  ? (christmasIcons as Metadata["icons"])
  : defaultIcons;

export { SeasonalLayer } from "./SeasonalLayer";

/** Peças sazonais da tela de entrada (vazias quando o tema está desligado). */
export { GateDecor, SealHat, BubbleHat } from "./christmas/GateDecor";
export { CHRISTMAS_ACTIVE } from "./christmas/config";
