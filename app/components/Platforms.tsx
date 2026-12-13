import { ArrowUpRight, CalendarCheck, Check, GraduationCap, Layers } from "lucide-react";

const kursModVidenFeatures = [
  "Samlet portal for udbydere, undervisere og kursister",
  "Nem online tilmelding og betaling",
  "Overblik over hold, deltagere og kursusstyring",
];

const bookTidHosFeatures = [
  "Fleksibelt multi-tenant bookingsystem til B2B",
  "Effektiv ressourcestyring og kalenderbooking",
  "Dansk og international drift via booktimeat.com og .eu",
];

export function Platforms() {
  return (
    <section
      id="platforme"
      aria-labelledby="platforme-heading"
      className="scroll-mt-16 border-b border-zinc-200 bg-zinc-50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            01 / Platforme
          </p>
          <h2
            id="platforme-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl"
          >
            Vores Platforme
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">
            Selvstændige SaaS-produkter udviklet og drevet under Munk Tech, som
            hver især er skabt til at løse konkrete opgaver med høj pålidelighed.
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
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#76B82A]/30 bg-[#76B82A]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#4d7c16]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#76B82A]" aria-hidden="true" />
                  Aktiv platform
                </span>
              </div>

              <h3 className="mt-6 text-xl font-semibold tracking-tight text-zinc-950">
                Kurs Mod Viden
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                En samlet digital kursusportal, der forbinder kursusudbydere,
                undervisere og kursister med nem tilmelding, betaling og
                kursusstyring.
              </p>

              <ul className="mt-5 space-y-2 border-t border-zinc-100 pt-5">
                {kursModVidenFeatures.map((feature) => (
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
                aria-label="Besøg kursmodviden.dk — Kurs Mod Viden digital kursusportal"
                className="inline-flex w-full items-center justify-between rounded-md border border-zinc-950 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
              >
                <span>Besøg kursmodviden.dk</span>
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
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#76B82A]/30 bg-[#76B82A]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#4d7c16]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#76B82A]" aria-hidden="true" />
                  Aktiv platform
                </span>
              </div>

              <h3 className="mt-6 text-xl font-semibold tracking-tight text-zinc-950">
                BookTidHos / BookTimeAt
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Fleksibelt og skalerbart multi-tenant bookingsystem til
                virksomheder og organisationer med behov for effektiv
                ressourcestyring og kalenderbooking.
              </p>

              <ul className="mt-5 space-y-2 border-t border-zinc-100 pt-5">
                {bookTidHosFeatures.map((feature) => (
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
                aria-label="Besøg booktidhos.dk — BookTidHos bookingsystem"
                className="inline-flex w-full items-center justify-between rounded-md border border-zinc-950 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
              >
                <span>Besøg booktidhos.dk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <p className="mt-3 text-xs leading-relaxed text-zinc-500 lg:min-h-10">
                Tilgængelig internationalt på{" "}
                <a
                  href="https://booktimeat.com"
                  target="_blank"
                  rel="noopener"
                  className="font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-2 transition-colors hover:text-zinc-950 hover:decoration-zinc-950"
                >
                  booktimeat.com
                </a>{" "}
                og{" "}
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
                  Under udvikling
                </span>
              </div>

              <h3 className="mt-6 text-xl font-semibold tracking-tight text-zinc-950">
                Nyt projekt på vej
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Vi arbejder løbende på nye digitale værktøjer og B2B-løsninger,
                der forenkler komplekse arbejdsgange.
              </p>
            </div>

            <div className="mt-8 border-t border-zinc-200/80 pt-6">
              <p className="flex h-[42px] items-center font-mono text-xs font-medium tracking-wide text-zinc-500">
                Lanceres snart
              </p>
              <div className="hidden lg:mt-3 lg:block lg:min-h-10" aria-hidden="true" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
