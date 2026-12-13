import { type Locale, siteContent } from "../lib/i18n";

export function Faq({ locale }: { locale: Locale }) {
  const t = siteContent[locale].faq;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-16 border-b border-zinc-200 bg-zinc-50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            {t.eyebrow}
          </p>
          <h2
            id="faq-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl"
          >
            {t.heading}
          </h2>
        </div>

        <dl className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-zinc-200 bg-white p-7">
            <dt className="text-base font-semibold tracking-tight text-zinc-950">
              {t.q1.question}
            </dt>
            <dd className="mt-3 text-sm leading-relaxed text-zinc-600">
              {t.q1.part1}
              <a
                href="https://kursmodviden.dk"
                target="_blank"
                rel="noopener"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                Kurs Mod Viden (kursmodviden.dk)
              </a>
              {t.q1.part2}
              <a
                href="https://booktidhos.dk"
                target="_blank"
                rel="noopener"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                BookTidHos (booktidhos.dk)
              </a>
              {t.q1.part3}
              <a
                href="https://booktimeat.com"
                target="_blank"
                rel="noopener"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                booktimeat.com
              </a>
              {t.q1.part4}
              <a
                href="https://booktimeat.eu"
                target="_blank"
                rel="noopener"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                booktimeat.eu
              </a>
              {t.q1.part5}
            </dd>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white p-7">
            <dt className="text-base font-semibold tracking-tight text-zinc-950">
              {t.q2.question}
            </dt>
            <dd className="mt-3 text-sm leading-relaxed text-zinc-600">
              {t.q2.part1}
              <a
                href="https://kursmodviden.dk"
                target="_blank"
                rel="noopener"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                Kurs Mod Viden
              </a>
              {t.q2.part2}
            </dd>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white p-7">
            <dt className="text-base font-semibold tracking-tight text-zinc-950">
              {t.q3.question}
            </dt>
            <dd className="mt-3 text-sm leading-relaxed text-zinc-600">
              {t.q3.part1}
              <a
                href="https://booktidhos.dk"
                target="_blank"
                rel="noopener"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                BookTidHos
              </a>
              {t.q3.part2}
              <a
                href="https://booktimeat.com"
                target="_blank"
                rel="noopener"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                booktimeat.com
              </a>
              {t.q3.part3}
              <a
                href="https://booktimeat.eu"
                target="_blank"
                rel="noopener"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                booktimeat.eu
              </a>
              {t.q3.part4}
            </dd>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white p-7">
            <dt className="text-base font-semibold tracking-tight text-zinc-950">
              {t.q4.question}
            </dt>
            <dd className="mt-3 text-sm leading-relaxed text-zinc-600">
              {t.q4.part1}
              <a
                href="mailto:jm@munktech.dk"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                jm@munktech.dk
              </a>
              {t.q4.part2}
              <a
                href="tel:+4551805191"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                +45 5180 5191
              </a>
              {t.q4.part3}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
