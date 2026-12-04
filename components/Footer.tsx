import Link from "next/link";
import { BOOK, contact, nav } from "@/lib/data";

export default function Footer() {
  const links = nav.flatMap((n) =>
    n.children ? n.children : n.href ? [n] : [],
  );
  const waDigits = contact.mobile.replace(/\D/g, "");
  const telDigits = contact.hotline.replace(/\D/g, "");

  return (
    <footer className="relative overflow-hidden bg-jungle text-stone">
      {/* Garis aksen tipis di bagian paling atas */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-brass/60 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 pb-10 pt-20 md:px-12 md:pt-28">
        {/* Bagian atas: Hook editorial + CTA */}
        <div className="flex flex-col justify-between gap-8 border-b border-stone/10 pb-14 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.28em] text-brass">
              Sanur · Bali
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.08] text-stone md:text-6xl">
              A quiet sanctuary waiting to unfold.
            </h2>
          </div>

          <a
            href={BOOK}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 border border-brass/70 bg-brass px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-jungle transition duration-300 hover:bg-transparent hover:text-brass"
          >
            <span>Book your stay</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        {/* Bagian tengah: 3 kolom */}
        <div className="grid gap-12 border-b border-stone/10 py-16 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="font-display text-3xl text-stone">Visakha Sanur</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone/70">
              A mindful journey to the extraordinary, in the haven of Sanur.
            </p>

            {/* Social Media Icons */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Visakha Sanur"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-stone/20 text-stone/80 transition duration-300 hover:border-brass hover:bg-brass/10 hover:text-brass"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href={contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Visakha Sanur"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-stone/20 text-stone/80 transition duration-300 hover:border-brass hover:bg-brass/10 hover:text-brass"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="flex items-center gap-3">
              <span className="h-px w-5 bg-brass" />
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-brass">
                Explore
              </p>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-stone/80">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href!}
                    className="group inline-flex items-center gap-2 transition hover:text-brass"
                  >
                    <span className="h-px w-0 bg-brass transition-all duration-300 group-hover:w-3" />
                    <span>{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-5 bg-brass" />
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-brass">
                Get in touch
              </p>
            </div>

            <div className="mt-5 grid gap-5 text-sm text-stone/80 sm:grid-cols-2">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-stone/45">
                  Address
                </p>
                <p className="mt-1.5 leading-relaxed text-stone/80">
                  {contact.address}
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-stone/45">
                  Direct Lines
                </p>
                <p>
                  <span className="text-stone/50">WA · </span>
                  <a
                    href={`https://wa.me/${waDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-stone/25 underline-offset-4 transition hover:decoration-brass hover:text-brass"
                  >
                    {contact.mobile}
                  </a>
                </p>
                <p>
                  <span className="text-stone/50">Tel · </span>
                  <a
                    href={`tel:+${telDigits}`}
                    className="underline decoration-stone/25 underline-offset-4 transition hover:decoration-brass hover:text-brass"
                  >
                    {contact.hotline}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="underline decoration-stone/25 underline-offset-4 transition hover:decoration-brass hover:text-brass"
                  >
                    {contact.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bagian bawah */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-xs text-stone/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Visakha Sanur. All rights reserved.
          </p>
          <p>Managed by Puri Villas Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
