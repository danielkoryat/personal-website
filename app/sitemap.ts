import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** Date of the last content update; change it when the content changes. */
const lastModified = new Date("2026-12-15");

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url, lastModified, changeFrequency: "monthly", priority: 1 }];
}
