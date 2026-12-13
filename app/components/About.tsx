import Image from "next/image";
import { type Locale, siteContent } from "../lib/i18n";

export function About({ locale }: { locale: Locale }) {
  const t = siteContent[locale].about;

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
              {t.eyebrow}
            </p>
            <h2
              id="om-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl"
            >
              {t.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-600">
              {t.intro}
            </p>

            <div className="mt-8 flex items-center gap-4 rounded-lg border border-zinc-200 bg-zinc-50/70 p-3.5">
              <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-md border border-zinc-200 bg-zinc-950">
                <Image
                  src="/images/jan-munk.jpg"
                  alt={t.founderAlt}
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
                    {t.founderEyebrow}
                  </span>
                </div>
                <p className="mt-1 text-base font-semibold tracking-tight text-zinc-950">
                  Jan Munk
                </p>
                <p className="text-xs text-zinc-600">{t.founderRole}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:col-span-7">
            {t.pillars.map((pillar) => (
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
