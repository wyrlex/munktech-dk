import { About } from "./components/About";
import { ContactFooter } from "./components/ContactFooter";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Platforms } from "./components/Platforms";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://munktech.dk/#organization",
  name: "Munk Tech",
  url: "https://munktech.dk",
  email: "jm@munktech.dk",
  telephone: "+45 5180 5191",
  taxID: "45542211",
  founder: {
    "@type": "Person",
    name: "Jan Munk",
    image: "https://munktech.dk/images/jan-munk.jpg",
  },
  description:
    "Munk Tech udvikler og driver brugervenlige digitale platforme og driftssikre SaaS-løsninger til erhverv og uddannelse.",
  owns: [
    {
      "@type": "WebApplication",
      name: "Kurs Mod Viden",
      url: "https://kursmodviden.dk",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      description:
        "En samlet digital kursusportal, der forbinder kursusudbydere, undervisere og kursister med nem tilmelding, betaling og kursusstyring.",
    },
    {
      "@type": "WebApplication",
      name: "BookTidHos",
      alternateName: "BookTimeAt",
      url: "https://booktidhos.dk",
      sameAs: ["https://booktimeat.com", "https://booktimeat.eu"],
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Fleksibelt og skalerbart multi-tenant bookingsystem til virksomheder og organisationer med behov for effektiv ressourcestyring og kalenderbooking.",
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main className="flex-1">
        <Hero />
        <Platforms />
        <About />
      </main>
      <ContactFooter />
    </>
  );
}
