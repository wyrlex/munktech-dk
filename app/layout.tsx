import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://munktech.dk";
const siteTitle = "Munk Tech | Digitale platforme og SaaS-løsninger";
const siteDescription =
  "Munk Tech udvikler og driver driftssikre digitale platforme og brugervenlige SaaS-løsninger til erhverv og uddannelse, herunder Kurs Mod Viden og BookTidHos.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Munk Tech",
  },
  description: siteDescription,
  applicationName: "Munk Tech",
  category: "technology",
  keywords: [
    "Munk Tech",
    "munktech.dk",
    "Kurs Mod Viden",
    "kursmodviden.dk",
    "BookTidHos",
    "booktidhos.dk",
    "BookTimeAt",
    "booktimeat.com",
    "booktimeat.eu",
    "dansk SaaS",
    "digital kursusportal",
    "bookingsystem",
    "multi-tenant booking",
    "ressourcestyring",
  ],
  authors: [{ name: "Jan Munk", url: siteUrl }],
  creator: "Munk Tech",
  publisher: "Munk Tech",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "da_DK",
    url: siteUrl,
    siteName: "Munk Tech",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="da"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-950 font-sans">
        {children}
      </body>
    </html>
  );
}
