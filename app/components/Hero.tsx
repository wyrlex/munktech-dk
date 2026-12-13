import { ArrowDownRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-zinc-200 bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-35 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_60%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:py-36">
        <div className="max-w-3xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-xs text-zinc-600">
            <span className="h-1.5 w-1.5 rounded-full bg-[#76B82A]" aria-hidden="true" />
            <span>munktech.dk · Software &amp; SaaS</span>
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Brugervenlige digitale platforme og SaaS-løsninger bygget til at holde.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
            Munk Tech udvikler og driver driftssikre systemer med fokus på
            intuitivt design og værdiskabende software til erhverv og uddannelse.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#platforme"
              className="inline-flex items-center gap-2 rounded-md bg-zinc-950 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
            >
              <span>Se vores platforme</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#om"
              className="inline-flex items-center rounded-md border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950"
            >
              Læs om vores tilgang
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
