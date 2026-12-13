import Link from "next/link";

const navItems = [
  { label: "Platforme", href: "#platforme" },
  { label: "Om", href: "#om" },
  { label: "Kontakt", href: "#kontakt" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-zinc-50/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-sm tracking-tight text-zinc-950"
        >
          <span
            aria-hidden="true"
            className="flex items-center"
          >
            <span className="h-[1.5px] w-3.5 bg-[#76B82A] transition-all group-hover:w-5" />
          </span>
          <span className="font-mono text-sm tracking-wider uppercase">
            <span className="font-light text-zinc-800">MUNK</span>
            <span className="font-bold text-zinc-950">TECH</span>
          </span>
        </Link>

        <nav aria-label="Primær navigation" className="flex items-center gap-6 sm:gap-8">
          <ul className="flex items-center gap-5 sm:gap-7">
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

          <a
            href="#kontakt"
            className="hidden rounded-md border border-zinc-300 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-900 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white sm:inline-flex"
          >
            Kontakt
          </a>
        </nav>
      </div>
    </header>
  );
}
