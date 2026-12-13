import Image from "next/image";

const pillars = [
  {
    title: "Høj oppetid",
    description:
      "Driftssikker arkitektur og løbende overvågning, så kritiske arbejdsgange fungerer stabilt i hverdagen.",
  },
  {
    title: "Moderne webteknologi",
    description:
      "Hurtige brugerflader og skalerbare systemer bygget på gennemprøvede standarder og ren kode.",
  },
  {
    title: "Datasikkerhed",
    description:
      "Ansvarlig håndtering af data med fokus på adgangskontrol, kryptering og europæiske krav.",
  },
  {
    title: "Tæt dialog med brugerne",
    description:
      "Produkterne udvikles i løbende samarbejde med de virksomheder og undervisere, der bruger dem dagligt.",
  },
];

export function About() {
  return (
    <section
      id="om"
      aria-labelledby="om-heading"
      className="scroll-mt-16 border-b border-zinc-200 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              02 / Om Munk Tech
            </p>
            <h2
              id="om-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl"
            >
              Software bygget med omtanke for drift og brugere.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-600">
              Munk Tech er det tekniske fundament bag vores SaaS-platforme. Vi
              prioriterer enkle arbejdsgange, forudsigelig drift og løsninger, der
              skaber reel værdi fra dag ét.
            </p>

            <div className="mt-8 flex items-center gap-4 rounded-lg border border-zinc-200 bg-zinc-50/70 p-3.5">
              <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-md border border-zinc-200 bg-zinc-950">
                <Image
                  src="/images/jan-munk.jpg"
                  alt="Jan Munk, stifter af Munk Tech"
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="h-[1.5px] w-3 bg-[#76B82A]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Bag Munk Tech
                  </span>
                </div>
                <p className="mt-1 text-base font-semibold tracking-tight text-zinc-950">
                  Jan Munk
                </p>
                <p className="text-xs text-zinc-600">
                  Stifter &amp; softwareudvikler
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:col-span-7">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="bg-white p-6 sm:p-7">
                <h3 className="text-base font-semibold tracking-tight text-zinc-950">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
