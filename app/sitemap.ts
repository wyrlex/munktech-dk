import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://munktech.dk",
      lastModified: new Date("2026-12-13"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
