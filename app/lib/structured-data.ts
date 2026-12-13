import { type Locale, siteContent } from "./i18n";

export function getStructuredDataGraph(locale: Locale) {
  const t = siteContent[locale];
  const isEn = locale === "en";

  return {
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
        description: t.description,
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
        jobTitle: t.about.founderRole,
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
        inLanguage: ["da-DK", "en"],
        publisher: {
          "@id": "https://munktech.dk/#organization",
        },
      },
      {
        "@type": "WebPage",
        "@id": `${t.url}/#webpage`,
        url: t.url,
        name: t.title,
        description: t.description,
        inLanguage: isEn ? "en" : "da-DK",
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
        description: t.platforms.kursModViden.description,
        featureList: [...t.platforms.kursModViden.features],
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
        description: t.platforms.bookTidHos.description,
        featureList: [...t.platforms.bookTidHos.features],
        creator: {
          "@id": "https://munktech.dk/#organization",
        },
        publisher: {
          "@id": "https://munktech.dk/#organization",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${t.url}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: t.faq.q1.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: `${t.faq.q1.part1}Kurs Mod Viden (https://kursmodviden.dk)${t.faq.q1.part2}BookTidHos (https://booktidhos.dk)${t.faq.q1.part3}booktimeat.com${t.faq.q1.part4}booktimeat.eu${t.faq.q1.part5}`,
            },
          },
          {
            "@type": "Question",
            name: t.faq.q2.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Kurs Mod Viden (https://kursmodviden.dk)${t.faq.q2.part2}`,
            },
          },
          {
            "@type": "Question",
            name: t.faq.q3.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: `BookTidHos (https://booktidhos.dk)${t.faq.q3.part2}booktimeat.com${t.faq.q3.part3}booktimeat.eu${t.faq.q3.part4}`,
            },
          },
          {
            "@type": "Question",
            name: t.faq.q4.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: `${t.faq.q4.part1}jm@munktech.dk${t.faq.q4.part2}+45 5180 5191${t.faq.q4.part3}`,
            },
          },
        ],
      },
    ],
  };
}
