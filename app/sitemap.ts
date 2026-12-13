import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://munktech.dk",
      lastModified: new Date("2026-12-13"),
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          da: "https://munktech.dk",
          en: "https://munktech.dk/en",
        },
      },
    },
    {
      url: "https://munktech.dk/en",
      lastModified: new Date("2026-12-13"),
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          da: "https://munktech.dk",
          en: "https://munktech.dk/en",
        },
      },
    },
  ];
}
