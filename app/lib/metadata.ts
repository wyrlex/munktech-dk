import type { Metadata } from "next";
import { type Locale, siteContent } from "./i18n";

const baseUrl = "https://munktech.dk";

export function buildMetadata(locale: Locale): Metadata {
  const t = siteContent[locale];

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: t.title,
      template: "%s | Munk Tech",
    },
    description: t.description,
    applicationName: "Munk Tech",
    category: "technology",
    keywords: [...t.keywords],
    authors: [{ name: "Jan Munk", url: baseUrl }],
    creator: "Munk Tech",
    publisher: "Munk Tech",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    alternates: {
      canonical: t.url,
      languages: {
        da: baseUrl,
        en: `${baseUrl}/en`,
        "x-default": baseUrl,
      },
    },
    openGraph: {
      type: "website",
      locale: t.ogLocale,
      alternateLocale: locale === "da" ? ["en_US"] : ["da_DK"],
      url: t.url,
      siteName: "Munk Tech",
      title: t.title,
      description: t.description,
    },
    twitter: {
      card: "summary_large_image",
      title: t.title,
      description: t.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
  };
}
