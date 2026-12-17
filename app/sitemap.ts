import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...siteConfig.nav, siteConfig.navCta].map((item) => item.href);
  return [...new Set(routes)].map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    changeFrequency: path === "/menu" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
