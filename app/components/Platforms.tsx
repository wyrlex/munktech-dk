import { ArrowUpRight, CalendarCheck, Check, GraduationCap, Layers } from "lucide-react";
import { getPlatformHealth } from "../lib/health";
import { type Locale, siteContent } from "../lib/i18n";

async function StatusBadge({
  url,
  locale,
}: {
  url: string;
  locale: Locale;
}) {
  const t = siteContent[locale].platforms;
  const health = await getPlatformHealth(url);

  if (health.ok) {
    return (
      <span
        title={`${t.statusTitlePrefix} ${url}`}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#76B82A]/30 bg-[#76B82A]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#4d7c16]"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#76B82A]" aria-hidden="true" />
        <span>{t.statusOnline}</span>
      </span>
    );
  }

  return (
    <span
      title={`${t.statusTitlePrefix} ${url}`}
      className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-800"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />
      <span>{t.statusOffline}</span>
    </span>
  );
}

export function Platforms({ locale }: { locale: Locale }) {
  const t = siteContent[locale].platforms;

  return (
    <section
      id="platforme"
      aria-labelledby="platforme-heading"
      className="scroll-mt-16 border-b border-zinc-200 bg-zinc-50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            {t.eyebrow}
          </p>
          <h2
            id="platforme-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl"
          >
            {t.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">
            {t.intro}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Kort 1: Kurs Mod Viden */}
          <article className="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-7 transition-colors hover:border-zinc-300">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 text-zinc-900">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <StatusBadge url="https://kursmodviden.dk" locale={locale} />
              </div>

              <h3 className="mt-6 text-xl font-semibold tracking-tight text-zinc-950">
                {t.kursModViden.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                {t.kursModViden.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-zinc-100 pt-5">
                {t.kursModViden.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-600"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#65a30d]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-zinc-100 pt-6">
              <a
                href="https://kursmodviden.dk"
                target="_blank"
                rel="noopener"
                aria-label={t.kursModViden.ariaLabel}
                className="inline-flex w-full items-center justify-between rounded-md border border-zinc-950 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
              >
                <span>{t.kursModViden.cta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <div className="hidden lg:mt-3 lg:block lg:min-h-10" aria-hidden="true" />
            </div>
          </article>

          {/* Kort 2: BookTidHos / BookTimeAt */}
          <article className="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-7 transition-colors hover:border-zinc-300">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 text-zinc-900">
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <StatusBadge url="https://booktidhos.dk" locale={locale} />
              </div>

              <h3 className="mt-6 text-xl font-semibold tracking-tight text-zinc-950">
                {t.bookTidHos.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                {t.bookTidHos.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-zinc-100 pt-5">
                {t.bookTidHos.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-600"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#65a30d]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-zinc-100 pt-6">
              <a
                href="https://booktidhos.dk"
                target="_blank"
                rel="noopener"
                aria-label={t.bookTidHos.ariaLabel}
                className="inline-flex w-full items-center justify-between rounded-md border border-zinc-950 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
              >
                <span>{t.bookTidHos.cta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <p className="mt-3 text-xs leading-relaxed text-zinc-500 lg:min-h-10">
                {t.bookTidHos.intlPrefix}{" "}
                <a
                  href="https://booktimeat.com"
                  target="_blank"
                  rel="noopener"
                  className="font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-2 transition-colors hover:text-zinc-950 hover:decoration-zinc-950"
                >
                  booktimeat.com
                </a>{" "}
                {t.bookTidHos.intlAnd}{" "}
                <a
                  href="https://booktimeat.eu"
                  target="_blank"
                  rel="noopener"
                  className="font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-2 transition-colors hover:text-zinc-950 hover:decoration-zinc-950"
                >
                  booktimeat.eu
                </a>
                .
              </p>
            </div>
          </article>

          {/* Kort 3: Nyt projekt på vej */}
          <article className="flex flex-col justify-between rounded-lg border border-dashed border-zinc-300 bg-zinc-50/70 p-7">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-600">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="inline-flex items-center rounded-full border border-zinc-300 bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700">
                  {t.devBadge}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-semibold tracking-tight text-zinc-950">
                {t.upcoming.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                {t.upcoming.description}
              </p>
            </div>

            <div className="mt-8 border-t border-zinc-200/80 pt-6">
              <p className="flex h-[42px] items-center font-mono text-xs font-medium tracking-wide text-zinc-500">
                {t.upcoming.status}
              </p>
              <div className="hidden lg:mt-3 lg:block lg:min-h-10" aria-hidden="true" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
