import { cacheLife } from "next/cache";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { type Locale, siteContent } from "../lib/i18n";

async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const platformLinks = [
  { label: "kursmodviden.dk", href: "https://kursmodviden.dk" },
  { label: "booktidhos.dk", href: "https://booktidhos.dk" },
  { label: "booktimeat.com", href: "https://booktimeat.com" },
  { label: "booktimeat.eu", href: "https://booktimeat.eu" },
];

export async function ContactFooter({ locale }: { locale: Locale }) {
  const currentYear = await getCurrentYear();
  const t = siteContent[locale].contact;

  return (
    <footer id="kontakt" className="scroll-mt-16 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="flex flex-col justify-between gap-10 rounded-lg border border-zinc-200 bg-white p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              {t.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
              {t.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              {t.intro}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <a
              href="mailto:jm@munktech.dk"
              className="inline-flex items-center gap-2.5 rounded-md bg-zinc-950 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>jm@munktech.dk</span>
            </a>

            <a
              href="tel:+4551805191"
              className="inline-flex items-center gap-2 font-mono text-xs text-zinc-600 transition-colors hover:text-zinc-950"
            >
              <Phone className="h-3.5 w-3.5 text-[#65a30d]" aria-hidden="true" />
              <span>+45 5180 5191</span>
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-6 border-t border-zinc-200 pt-8 text-sm text-zinc-500 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-medium text-zinc-900">
              © {currentYear} Munk Tech
            </span>
            <span className="text-xs text-zinc-500">Jan Munk</span>
            <span className="font-mono text-xs text-zinc-500">
              CVR: 45542211
            </span>
          </div>

          <nav aria-label={t.footerNavLabel} className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {platformLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
