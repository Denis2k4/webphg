import type { MetadataRoute } from "next";
import { absoluteUrl, INDEXABLE_ROUTES } from "./lib/seo";

const routeConfig: Record<
  (typeof INDEXABLE_ROUTES)[number],
  { changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }
> = {
  "/": { changeFrequency: "weekly", priority: 1 },
  "/ve-phg": { changeFrequency: "monthly", priority: 0.8 },
  "/he-sinh-thai": { changeFrequency: "monthly", priority: 0.8 },
  "/khach-san": { changeFrequency: "weekly", priority: 0.9 },
  "/khach-san/del-rey": { changeFrequency: "monthly", priority: 0.8 },
  "/khach-san/majesty": { changeFrequency: "monthly", priority: 0.8 },
  "/khach-san/citadel": { changeFrequency: "monthly", priority: 0.8 },
  "/du-an": { changeFrequency: "monthly", priority: 0.8 },
  "/giai-thuong": { changeFrequency: "monthly", priority: 0.7 },
  "/tam-nhin": { changeFrequency: "yearly", priority: 0.6 },
  "/dat-phong": { changeFrequency: "weekly", priority: 0.8 },
};

export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXABLE_ROUTES.map((route) => ({
    url: absoluteUrl(route),
    lastModified: new Date("2026-09-08"),
    ...routeConfig[route],
  }));
}
