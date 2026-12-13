import { type Locale } from "../lib/i18n";
import { getStructuredDataGraph } from "../lib/structured-data";
import { About } from "./About";
import { ContactFooter } from "./ContactFooter";
import { Faq } from "./Faq";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Platforms } from "./Platforms";

export function LandingPage({ locale }: { locale: Locale }) {
  const structuredDataGraph = getStructuredDataGraph(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredDataGraph).replace(/</g, "\\u003c"),
        }}
      />
      <Header locale={locale} />
      <main className="flex-1">
        <Hero locale={locale} />
        <Platforms locale={locale} />
        <About locale={locale} />
        <Faq locale={locale} />
      </main>
      <ContactFooter locale={locale} />
    </>
  );
}
