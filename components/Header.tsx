"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BOOK, nav } from "@/lib/data";

export default function Header() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  const solid = scrolled || open;
  const active = (href?: string) => href === path;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${solid ? "border-b border-ink/10 bg-cream/95 py-4 text-ink backdrop-blur" : "py-6 text-cream"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12">
        <Link href="/" className={`font-display text-2xl ${solid ? "text-bronze" : ""}`}>Visakha Sanur</Link>

        <nav className="hidden items-center gap-10 text-sm md:flex" aria-label="Main">
          {nav.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <button className="flex items-center gap-1.5 py-2">{item.label}<span aria-hidden className="text-[10px]">▾</span></button>
                <ul className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 border border-ink/10 bg-cream p-2 text-ink opacity-0 shadow-2xl transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  {item.children.map((c) => (
                    <li key={c.href}><Link href={c.href} className={`block px-4 py-3 hover:bg-sand ${active(c.href) ? "text-bronze" : ""}`}>{c.label}</Link></li>
                  ))}
                </ul>
              </div>
            ) : (
              <Link key={item.href} href={item.href!} className={`py-2 ${active(item.href) ? (solid ? "text-bronze" : "text-gold") : ""}`}>{item.label}</Link>
            )
          )}
          <a href={BOOK} className={`px-5 py-2 transition ${solid ? "bg-gold font-medium text-ink hover:bg-ink hover:text-cream" : "border border-cream/60 hover:bg-cream hover:text-cocoa"}`}>Book now</a>
        </nav>

        <button className="text-sm md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? "Close" : "Menu"}</button>
      </div>

      {open && (
        <div className="fixed inset-x-0 top-[60px] h-[calc(100svh-60px)] overflow-y-auto bg-cream px-6 pb-10 pt-6 text-ink md:hidden">
          {nav.map((item) => (
            <div key={item.label} className="border-b border-ink/10 py-4">
              {item.children ? (
                <>
                  <p className="text-sm text-ink/50">{item.label}</p>
                  <ul className="mt-2 space-y-1">{item.children.map((c) => <li key={c.href}><Link href={c.href} className="block py-2 font-display text-2xl">{c.label}</Link></li>)}</ul>
                </>
              ) : <Link href={item.href!} className="block font-display text-2xl">{item.label}</Link>}
            </div>
          ))}
          <a href={BOOK} className="mt-8 block bg-gold py-3 text-center font-medium text-ink">Book now</a>
        </div>
      )}
    </header>
  );
}
