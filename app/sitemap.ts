import type { MetadataRoute } from "next";
import { featured } from "@/content/projects";
import { site } from "@/lib/site";
import { frReviewed } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...(frReviewed ? [{ url: `${site.url}/fr`, changeFrequency: "monthly" as const, priority: 0.9 }] : []),
    ...featured.map((p) => ({ url: `${site.url}/work/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
