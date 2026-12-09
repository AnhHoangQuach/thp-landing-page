import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: `${siteConfig.url}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: { vi: `${siteConfig.url}/`, en: `${siteConfig.url}/en` } },
    },
    {
      url: `${siteConfig.url}/en`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: { languages: { vi: `${siteConfig.url}/`, en: `${siteConfig.url}/en` } },
    },
  ];
}
