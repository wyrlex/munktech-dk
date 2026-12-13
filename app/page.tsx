import { About } from "./components/About";
import { ContactFooter } from "./components/ContactFooter";
import { Faq } from "./components/Faq";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Platforms } from "./components/Platforms";

const structuredDataGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://munktech.dk/#organization",
      name: "Munk Tech",
      alternateName: "MUNKTECH",
      url: "https://munktech.dk",
      logo: "https://munktech.dk/icon.svg",
      email: "jm@munktech.dk",
      telephone: "+45 5180 5191",
      taxID: "45542211",
      areaServed: ["DK", "EU"],
      knowsLanguage: ["da", "en"],
      description:
        "Munk Tech udvikler og driver brugervenlige digitale platforme og driftssikre SaaS-løsninger til erhverv og uddannelse.",
      founder: {
        "@id": "https://munktech.dk/#founder",
      },
      owns: [
        { "@id": "https://kursmodviden.dk/#app" },
        { "@id": "https://booktidhos.dk/#app" },
      ],
    },
    {
      "@type": "Person",
      "@id": "https://munktech.dk/#founder",
      name: "Jan Munk",
      jobTitle: "Stifter & softwareudvikler",
      image: "https://munktech.dk/images/jan-munk.jpg",
      worksFor: {
        "@id": "https://munktech.dk/#organization",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://munktech.dk/#website",
      name: "Munk Tech",
      url: "https://munktech.dk",
      inLanguage: "da-DK",
      publisher: {
        "@id": "https://munktech.dk/#organization",
      },
    },
    {
      "@type": "WebPage",
      "@id": "https://munktech.dk/#webpage",
      url: "https://munktech.dk",
      name: "Munk Tech | Digitale platforme og SaaS-løsninger",
      description:
        "Munk Tech udvikler og driver driftssikre digitale platforme og brugervenlige SaaS-løsninger til erhverv og uddannelse, herunder Kurs Mod Viden og BookTidHos.",
      inLanguage: "da-DK",
      isPartOf: {
        "@id": "https://munktech.dk/#website",
      },
      about: {
        "@id": "https://munktech.dk/#organization",
      },
      mainEntity: {
        "@id": "https://munktech.dk/#organization",
      },
    },
    {
      "@type": "WebApplication",
      "@id": "https://kursmodviden.dk/#app",
      name: "Kurs Mod Viden",
      url: "https://kursmodviden.dk",
      sameAs: ["https://kursmodviden.dk"],
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      inLanguage: "da",
      description:
        "En samlet digital kursusportal, der forbinder kursusudbydere, undervisere og kursister med nem tilmelding, betaling og kursusstyring.",
      featureList: [
        "Samlet portal for kursusudbydere, undervisere og kursister",
        "Nem online tilmelding og betaling",
        "Overblik over hold, deltagere og kursusstyring",
      ],
      creator: {
        "@id": "https://munktech.dk/#organization",
      },
      publisher: {
        "@id": "https://munktech.dk/#organization",
      },
    },
    {
      "@type": "WebApplication",
      "@id": "https://booktidhos.dk/#app",
      name: "BookTidHos",
      alternateName: "BookTimeAt",
      url: "https://booktidhos.dk",
      sameAs: [
        "https://booktidhos.dk",
        "https://booktimeat.com",
        "https://booktimeat.eu",
      ],
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      inLanguage: ["da", "en"],
      description:
        "Fleksibelt og skalerbart multi-tenant bookingsystem til virksomheder og organisationer med behov for effektiv ressourcestyring og kalenderbooking.",
      featureList: [
        "Multi-tenant bookingsystem til virksomheder og organisationer",
        "Effektiv ressourcestyring og kalenderbooking",
        "Dansk og international drift via booktidhos.dk, booktimeat.com og booktimeat.eu",
      ],
      creator: {
        "@id": "https://munktech.dk/#organization",
      },
      publisher: {
        "@id": "https://munktech.dk/#organization",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://munktech.dk/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Hvilke digitale platforme står Munk Tech bag?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Munk Tech udvikler og driver kursusportalen Kurs Mod Viden (https://kursmodviden.dk) samt det skalerbare bookingsystem BookTidHos (https://booktidhos.dk), der internationalt udbydes som booktimeat.com og booktimeat.eu.",
          },
        },
        {
          "@type": "Question",
          name: "Hvem er Kurs Mod Viden bygget til?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Kurs Mod Viden (https://kursmodviden.dk) er målrettet kursusudbydere, undervisere og kursister, der ønsker en samlet digital platform med nem tilmelding, betaling og overskuelig kursusstyring.",
          },
        },
        {
          "@type": "Question",
          name: "Hvad kan bookingsystemet BookTidHos / BookTimeAt?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "BookTidHos (https://booktidhos.dk) er et multi-tenant bookingsystem til virksomheder og organisationer, der har brug for effektiv kalenderbooking og ressourcestyring på dansk eller internationalt via booktimeat.com og booktimeat.eu.",
          },
        },
        {
          "@type": "Question",
          name: "Hvem står bag Munk Tech, og hvordan tager jeg kontakt?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Munk Tech (CVR 45542211) drives af Jan Munk. Du kan skrive direkte til jm@munktech.dk eller ringe på +45 5180 5191.",
          },
        },
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredDataGraph).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main className="flex-1">
        <Hero />
        <Platforms />
        <About />
        <Faq />
      </main>
      <ContactFooter />
    </>
  );
}
