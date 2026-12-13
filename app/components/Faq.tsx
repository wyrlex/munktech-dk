export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-16 border-b border-zinc-200 bg-zinc-50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            03 / Spørgsmål og svar
          </p>
          <h2
            id="faq-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl"
          >
            Ofte stillede spørgsmål
          </h2>
        </div>

        <dl className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-zinc-200 bg-white p-7">
            <dt className="text-base font-semibold tracking-tight text-zinc-950">
              Hvilke digitale platforme står Munk Tech bag?
            </dt>
            <dd className="mt-3 text-sm leading-relaxed text-zinc-600">
              Munk Tech udvikler og driver kursusportalen{" "}
              <a
                href="https://kursmodviden.dk"
                target="_blank"
                rel="noopener"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                Kurs Mod Viden (kursmodviden.dk)
              </a>{" "}
              samt det skalerbare bookingsystem{" "}
              <a
                href="https://booktidhos.dk"
                target="_blank"
                rel="noopener"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                BookTidHos (booktidhos.dk)
              </a>
              , der internationalt udbydes som{" "}
              <a
                href="https://booktimeat.com"
                target="_blank"
                rel="noopener"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                booktimeat.com
              </a>{" "}
              og{" "}
              <a
                href="https://booktimeat.eu"
                target="_blank"
                rel="noopener"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                booktimeat.eu
              </a>
              .
            </dd>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white p-7">
            <dt className="text-base font-semibold tracking-tight text-zinc-950">
              Hvem er Kurs Mod Viden bygget til?
            </dt>
            <dd className="mt-3 text-sm leading-relaxed text-zinc-600">
              <a
                href="https://kursmodviden.dk"
                target="_blank"
                rel="noopener"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                Kurs Mod Viden
              </a>{" "}
              er målrettet kursusudbydere, undervisere og kursister, der ønsker
              en samlet digital platform med nem tilmelding, betaling og
              overskuelig kursusstyring.
            </dd>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white p-7">
            <dt className="text-base font-semibold tracking-tight text-zinc-950">
              Hvad kan bookingsystemet BookTidHos / BookTimeAt?
            </dt>
            <dd className="mt-3 text-sm leading-relaxed text-zinc-600">
              <a
                href="https://booktidhos.dk"
                target="_blank"
                rel="noopener"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                BookTidHos
              </a>{" "}
              er et multi-tenant bookingsystem til virksomheder og
              organisationer, der har brug for effektiv kalenderbooking og
              ressourcestyring på dansk eller internationalt via{" "}
              <a
                href="https://booktimeat.com"
                target="_blank"
                rel="noopener"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                booktimeat.com
              </a>{" "}
              og{" "}
              <a
                href="https://booktimeat.eu"
                target="_blank"
                rel="noopener"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                booktimeat.eu
              </a>
              .
            </dd>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white p-7">
            <dt className="text-base font-semibold tracking-tight text-zinc-950">
              Hvem står bag Munk Tech, og hvordan tager jeg kontakt?
            </dt>
            <dd className="mt-3 text-sm leading-relaxed text-zinc-600">
              Munk Tech (CVR 45542211) drives af Jan Munk. Du kan skrive direkte
              til{" "}
              <a
                href="mailto:jm@munktech.dk"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                jm@munktech.dk
              </a>{" "}
              eller ringe på{" "}
              <a
                href="tel:+4551805191"
                className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-950"
              >
                +45 5180 5191
              </a>
              .
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
