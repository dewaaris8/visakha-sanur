import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import PageHero from "@/components/PageHero";
import Included from "@/components/Included";
import { BOOK, WA, villas } from "@/lib/data";

export const dynamicParams = false;
export const generateStaticParams = () => villas.map((v) => ({ slug: v.slug }));

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const v = villas.find((x) => x.slug === slug);
  return { title: v?.name, description: v?.intro };
}

export default async function VillaPage({ params }: P) {
  const { slug } = await params;
  const v = villas.find((x) => x.slug === slug);
  if (!v) notFound();
  const others = villas.filter((x) => x.slug !== v.slug);

  const waInquiry = `${WA}?text=${encodeURIComponent(
    `Hello Visakha Sanur, I would like to inquire about ${v.name}.`,
  )}`;

  return (
    <main>
      <PageHero image={v.hero} title={v.name} text={v.tagline} />

      <section className="border-b border-ink/10 bg-sand/40">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-6 py-8 md:grid-cols-4 md:px-12">
          {v.stats.map(([a, b]) => (
            <div key={b}>
              <dt className="font-display text-3xl md:text-4xl">{a}</dt>
              <dd className="text-sm text-ink/60">{b}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-20 md:grid-cols-12 md:px-12 md:py-28">
        <div className="md:col-span-8">
          {v.comingSoon && (
            <div className="mb-6 inline-flex items-center gap-3 border border-bronze/40 bg-sand/60 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-bronze" />
              <span className="text-xs font-medium uppercase tracking-[0.22em] text-bronze">
                Coming Soon — In Preparation
              </span>
            </div>
          )}

          <p className="font-display text-3xl leading-snug md:text-4xl">
            {v.intro}
          </p>

          <div className="mt-14">
            <Gallery
              images={v.images}
              showViewAll={false}
              layout="mosaic"
              alt={v.name}
            />
          </div>
        </div>

        <aside className="md:col-span-4">
          <div className="sticky top-28 border-t-2 border-gold bg-white p-8 text-ink shadow-xl">
            {v.comingSoon ? (
              <>
                <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
                  Coming Soon
                </p>
                <h2 className="mt-2 font-display text-3xl">Opening soon</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  This villa is currently being prepared. Contact our team for
                  opening dates and early inquiries.
                </p>
                <a
                  href={waInquiry}
                  className="mt-6 block bg-gold py-3 text-center text-sm font-medium text-ink transition hover:bg-ink hover:text-cream"
                >
                  Inquire via WhatsApp
                </a>
                <Link
                  href="/visakha-villa"
                  className="mt-3 block border border-ink/30 py-3 text-center text-sm transition hover:bg-ink hover:text-cream"
                >
                  Explore available villas
                </Link>
              </>
            ) : (
              <>
                <h2 className="font-display text-3xl">Book direct</h2>
                <p className="mt-3 text-sm text-ink/70">
                  Best rate guarantee when you reserve on our website.
                </p>
                <a
                  href={BOOK}
                  className="mt-6 block bg-gold py-3 text-center text-sm font-medium text-ink transition hover:bg-ink hover:text-cream"
                >
                  Check availability
                </a>
                <a
                  href={waInquiry}
                  className="mt-3 block border border-ink/30 py-3 text-center text-sm transition hover:bg-ink hover:text-cream"
                >
                  Ask on WhatsApp
                </a>
              </>
            )}

            <p className="mt-6 text-xs text-ink/60">
              Check-in from 2 PM until midnight. Check-out at noon.
            </p>
          </div>
        </aside>
      </section>

      <Included villa={v} />

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <h2 className="font-display text-4xl md:text-5xl">Other villas</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/${o.slug}`}
              className="group relative block aspect-[4/3] overflow-hidden"
            >
              <Image
                src={o.images[0]}
                alt={o.name}
                fill
                sizes="50vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cocoa/85 to-transparent" />

              {o.comingSoon && (
                <span className="absolute right-5 top-5 bg-cream/95 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-cocoa">
                  Coming Soon
                </span>
              )}

              <div className="absolute bottom-0 p-6 text-cream">
                <p className="font-display text-3xl">{o.name}</p>
                <p className="text-sm text-cream/75">{o.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
