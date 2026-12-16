import type { MetadataRoute } from "next";
import { CONTENT_LAST_MODIFIED, SITE_URL } from "@/lib/site";

/**
 * O site é uma página única (portfólio, serviços e contato são seções da home),
 * então a única URL pública indexável é a raiz. Ao criar novas rotas públicas, inclua-as aqui.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(CONTENT_LAST_MODIFIED),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
