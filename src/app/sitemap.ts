import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/company";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
    },
  ];
}
