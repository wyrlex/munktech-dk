import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Munk Tech",
    short_name: "Munk Tech",
    description:
      "Munk Tech udvikler og driver driftssikre digitale platforme og SaaS-løsninger, herunder Kurs Mod Viden og BookTidHos.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafafa",
    theme_color: "#09090b",
    lang: "da",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
