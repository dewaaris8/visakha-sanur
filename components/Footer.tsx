import Link from "next/link";
import { BOOK, contact, nav } from "@/lib/data";

export default function Footer() {
  const links = nav.flatMap((n) =>
    n.children ? n.children : n.href ? [n] : [],
  );
  const waDigits = contact.mobile.replace(/\D/g, "");
  const telDigits = contact.hotline.replace(/\D/g, "");

  return (
    <footer className="border-t border-[#85591A]/20 bg-[#F6EBD6] text-[#1E241E]">
      <div className="mx-auto max-w-7xl px-6 pt-16 md:px-12 md:pt-24">
        {/* Bagian atas: Headline & CTA sejajar */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#85591A]/15 pb-12 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#85591A]">
              Sanur · Bali
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.08] text-[#1E241E] md:text-5xl">
              A quiet sanctuary waiting to unfold.
            </h2>
          </div>

          <a
            href={BOOK}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-4 border border-[#85591A] bg-[#D3A55C] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#1E241E] transition duration-300 hover:bg-[#85591A] hover:text-[#FCF5E6]"
          >
            <span>Book your stay</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        {/* Bagian tengah: 3 kolom lurus tanpa kotak berlebihan */}
        <div className="grid gap-12 py-14 md:grid-cols-12 md:gap-8">
          {/* Kolom 1: Brand & Social */}
          <div className="md:col-span-4">
            <p className="font-display text-3xl text-[#85591A]">
              Visakha Sanur
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#1E241E]/75">
              A mindful journey to the extraordinary, in the haven of Sanur.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Visakha Sanur"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#85591A]/25 bg-[#FCF5E6] text-[#85591A] transition duration-300 hover:border-[#85591A] hover:bg-[#D3A55C] hover:text-[#1E241E]"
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#85591A]/25 bg-[#FCF5E6] text-[#85591A] transition duration-300 hover:border-[#85591A] hover:bg-[#D3A55C] hover:text-[#1E241E]"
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

          {/* Kolom 2: Explore */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#85591A]">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#1E241E]/80">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href!}
                    className="group inline-flex items-center gap-2 transition hover:text-[#85591A]"
                  >
                    <span className="h-px w-0 bg-[#85591A] transition-all duration-300 group-hover:w-3" />
                    <span>{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Contact */}
          <div className="md:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#85591A]">
              Get in touch
            </p>

            <div className="mt-4 grid gap-6 border-t border-[#85591A]/15 pt-4 text-sm text-[#1E241E]/80 sm:grid-cols-2">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#85591A]/80">
                  Address
                </p>
                <p className="mt-1.5 leading-relaxed text-[#1E241E]/80">
                  {contact.address}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#85591A]/80">
                  Direct Lines
                </p>
                <p>
                  <span className="text-[#1E241E]/55">WA · </span>
                  <a
                    href={`https://wa.me/${waDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#85591A]/35 underline-offset-4 transition hover:decoration-[#85591A] hover:text-[#85591A]"
                  >
                    {contact.mobile}
                  </a>
                </p>
                <p>
                  <span className="text-[#1E241E]/55">Tel · </span>
                  <a
                    href={`tel:+${telDigits}`}
                    className="underline decoration-[#85591A]/35 underline-offset-4 transition hover:decoration-[#85591A] hover:text-[#85591A]"
                  >
                    {contact.hotline}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="underline decoration-[#85591A]/35 underline-offset-4 transition hover:decoration-[#85591A] hover:text-[#85591A]"
                  >
                    {contact.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bar bawah penuh selebar layar dengan warna gold (#D3A55C) */}
      <div className="bg-[#D3A55C] px-6 py-4 text-xs font-medium text-[#1E241E] md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Visakha Sanur. All rights reserved.
          </p>
          <p>Managed by Puri Villas Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
