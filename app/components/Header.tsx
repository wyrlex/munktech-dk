import Link from "next/link";
import { type Locale, siteContent } from "../lib/i18n";

export function Header({ locale }: { locale: Locale }) {
  const t = siteContent[locale].nav;
  const homeHref = locale === "en" ? "/en" : "/";

  const navItems = [
    { label: t.platforms, href: "#platforme" },
    { label: t.about, href: "#om" },
    { label: t.faq, href: "#faq" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-zinc-50/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href={homeHref}
          className="group inline-flex items-center gap-2.5 text-sm tracking-tight text-zinc-950"
        >
          <span aria-hidden="true" className="flex items-center">
            <span className="h-[1.5px] w-3.5 bg-[#76B82A] transition-all group-hover:w-5" />
          </span>
          <span className="font-mono text-sm tracking-wider uppercase">
            <span className="font-light text-zinc-800">MUNK</span>
            <span className="font-bold text-zinc-950">TECH</span>
          </span>
        </Link>

        <nav aria-label={t.ariaLabel} className="flex items-center gap-4 sm:gap-6">
          <ul className="flex items-center gap-4 sm:gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-zinc-600 transition-colors hover:text-zinc-950"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div
            role="group"
            aria-label={t.langLabel}
            className="flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 py-1 font-mono text-[11px]"
          >
            <Link
              href="/"
              hrefLang="da"
              aria-current={locale === "da" ? "page" : undefined}
              className={
                locale === "da"
                  ? "font-semibold text-zinc-950"
                  : "text-zinc-400 transition-colors hover:text-zinc-950"
              }
            >
              DA
            </Link>
            <span className="text-zinc-300" aria-hidden="true">
              /
            </span>
            <Link
              href="/en"
              hrefLang="en"
              aria-current={locale === "en" ? "page" : undefined}
              className={
                locale === "en"
                  ? "font-semibold text-zinc-950"
                  : "text-zinc-400 transition-colors hover:text-zinc-950"
              }
            >
              EN
            </Link>
          </div>

          <a
            href="#kontakt"
            className="hidden rounded-md border border-zinc-300 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-900 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white sm:inline-flex"
          >
            {t.contact}
          </a>
        </nav>
      </div>
    </header>
  );
}
