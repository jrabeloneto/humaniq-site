import type { MetadataRoute } from "next";
import { frentes, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const agora = new Date();
  return [
    { url: site.url, lastModified: agora, changeFrequency: "monthly", priority: 1 },
    ...["sobre", "equipe", "frentes", "contato"].map((p) => ({
      url: `${site.url}/${p}`,
      lastModified: agora,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...frentes.map((f) => ({
      url: `${site.url}/frentes/${f.slug}`,
      lastModified: agora,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${site.url}/fotos`, lastModified: agora, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/termos`, lastModified: agora, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/privacidade`, lastModified: agora, changeFrequency: "yearly", priority: 0.2 },
  ];
}
