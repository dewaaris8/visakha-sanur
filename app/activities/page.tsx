import Image from "next/image";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { BOOK_RESTO, BOOK_SPA, WA, img } from "@/lib/data";

export const metadata: Metadata = { title: "Activities & Spa" };

const spaSpecs = [
  ["Treatment rooms", "2 rooms"],
  ["Treatment beds", "2 beds"],
  ["Maximum capacity", "2 persons"],
];

const signatureExperiences = [
  {
    eyebrow: "Cook, Taste, Discover Bali",
    title: "Cooking Class",
    description:
      "Discover the rich flavors of Balinese cuisine with our authentic cooking class at Visakha Sanur – where every dish tells a story.",
    image: img("2022/06/cookingclass-30-1536x1024.jpg"),
    alt: "Balinese Cooking Class at Visakha Sanur",
    ctaLabel: "Inquire cooking class",
    ctaHref: WA,
  },
  {
    eyebrow: "Movement & Mindfulness",
    title: "Beach Strolling",
    description:
      "Whether you’re seeking wellness, inspiration, or a moment of peace, this serene beachfront path offers the perfect blend of movement and mindfulness — all just steps away from Visakha Sanur.",
    image: img("2022/06/cycling-11-1536x1024.jpg"),
    alt: "Beach strolling near Visakha Sanur",
    ctaLabel: "Ask concierge",
    ctaHref: WA,
  },
  {
    eyebrow: "Poolside Dining",
    title: "Floating Feast, Island Style",
    description:
      "Savor tropical breakfast favorites and refreshing island treats served right on the water in the privacy of your villa pool.",
    image: img("2022/06/Public-Pool-2-1024x683.jpg"),
    alt: "Floating Feast at Visakha Sanur",
    ctaLabel: "Reserve dining",
    ctaHref: BOOK_RESTO,
  },
];

const todo = [
  "Free beach shuttle",
  "Ecotours",
  "Beach nearby",
  "Bike rentals nearby",
  "Golfing nearby",
  "Parasailing nearby",
  "Surfing / boogie boarding nearby",
];

const nearby = [
  { place: "Pantai Karang Beach", time: "6 min drive", category: "Beach" },
  { place: "Matahari Terbit Beach", time: "6 min drive", category: "Sunrise" },
  { place: "Benoa Harbour", time: "8 min drive", category: "Harbour" },
  { place: "Padang Galak Beach", time: "8 min drive", category: "Beach" },
  { place: "Bali Orchid Garden", time: "9 min drive", category: "Botanical" },
  { place: "Mall Bali Galeria", time: "9 min drive", category: "Shopping" },
  {
    place: "Kasih Ibu Hospital Denpasar",
    time: "10 min drive",
    category: "Wellness",
  },
  {
    place: "Bajra Sandhi Monument",
    time: "22 min drive",
    category: "Heritage",
  },
  { place: "Sanur Beach", time: "40 min walk", category: "Promenade" },
];

export default function Activities() {
  const [featured, second, third] = signatureExperiences;

  return (
    <main>
      <PageHero
        image={img("2022/06/cookingclass-30-1536x1024.jpg")}
        title="Activities & Spa"
        text="Slow mornings, Balinese traditions and day trips from one central base."
      />

      {/* Kamaya Spa */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-12 md:px-12 md:py-32">
        <div className="relative aspect-[4/3] overflow-hidden md:col-span-7">
          <Image
            src={img("2022/06/spa-22-1536x1024.jpg")}
            alt="Kamaya Spa"
            fill
            sizes="55vw"
            className="object-cover"
          />
        </div>

        <div className="md:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.28em] text-moss">
            Tranquil Touch of Bali
          </p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Kamaya Spa</h2>
          <p className="mt-5 leading-relaxed text-ink/75">
            Our realm of relaxation features a curated selection of traditional
            Balinese-inspired massages and body treatments, made with blends of
            Indonesian herbs and spices, to bring you to total mental and
            physical relaxation.
          </p>

          <div className="mt-8 border-t border-ink/15 pt-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
              Treatment Rooms
            </p>
            <dl className="mt-4 grid grid-cols-3 gap-4 border-b border-ink/15 pb-5">
              {spaSpecs.map(([label, value]) => (
                <div key={label}>
                  <dt className="font-display text-2xl text-ink">{value}</dt>
                  <dd className="mt-1 text-xs text-ink/60">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <a
            href={BOOK_SPA}
            className="mt-8 inline-block bg-gold px-8 py-3 text-sm font-medium text-ink transition hover:bg-ink hover:text-cream"
          >
            Book the spa
          </a>
        </div>
      </section>

      {/* Signature Experiences — Refined Asymmetric Layout */}
      <section className="bg-sand py-24 text-ink md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-ink/15 pb-8 md:flex-row md:items-end">
            <h2 className="font-display text-4xl md:text-6xl">
              Curated moments
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-ink/70">
              Balinese culinary craft, unhurried coastal walks, and private
              poolside dining.
            </p>
          </div>

          {/* 1. Primary Feature — Cooking Class */}
          <article className="mt-12 grid items-center gap-8 md:grid-cols-12 md:gap-12">
            <div className="relative aspect-[4/3] overflow-hidden md:col-span-7">
              <Image
                src={featured.image}
                alt={featured.alt}
                fill
                sizes="(min-width:768px) 55vw, 100vw"
                className="object-cover transition duration-500 hover:scale-[1.03]"
              />
            </div>

            <div className="md:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-bronze">
                {featured.eyebrow}
              </p>
              <h3 className="mt-2 font-display text-3xl md:text-5xl">
                {featured.title}
              </h3>
              <p className="mt-4 leading-relaxed text-ink/75">
                {featured.description}
              </p>
              <a
                href={featured.ctaHref}
                className="mt-7 inline-block border-b border-ink/40 pb-1 text-sm transition hover:border-ink"
              >
                {featured.ctaLabel}
              </a>
            </div>
          </article>

          {/* 2. Secondary Pair — Beach Strolling & Floating Feast */}
          <div className="mt-16 grid items-start gap-10 border-t border-ink/15 pt-14 md:grid-cols-12 md:gap-10">
            <article className="md:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={second.image}
                  alt={second.alt}
                  fill
                  sizes="(min-width:768px) 45vw, 100vw"
                  className="object-cover transition duration-500 hover:scale-[1.03]"
                />
              </div>
              <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-ink/55">
                {second.eyebrow}
              </p>
              <h3 className="mt-2 font-display text-3xl md:text-4xl">
                {second.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">
                {second.description}
              </p>
              <a
                href={second.ctaHref}
                className="mt-6 inline-block border-b border-ink/40 pb-1 text-sm transition hover:border-ink"
              >
                {second.ctaLabel}
              </a>
            </article>

            <article className="md:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={third.image}
                  alt={third.alt}
                  fill
                  sizes="(min-width:768px) 45vw, 100vw"
                  className="object-cover transition duration-500 hover:scale-[1.03]"
                />
              </div>
              <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-ink/55">
                {third.eyebrow}
              </p>
              <h3 className="mt-2 font-display text-3xl md:text-4xl">
                {third.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">
                {third.description}
              </p>
              <a
                href={third.ctaHref}
                className="mt-6 inline-block border-b border-ink/40 pb-1 text-sm transition hover:border-ink"
              >
                {third.ctaLabel}
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* What to do */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-12 md:px-12 md:py-32">
        <div className="md:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.28em] text-moss">
            At Your Leisure
          </p>
          <h2 className="mt-3 font-display text-4xl text-ink md:text-6xl">
            What to do
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/70">
            Simple pleasures around the coastline, effortlessly arranged from
            our sanctuary.
          </p>
          <div className="mt-8 h-px w-16 bg-brass" />
        </div>

        <div className="md:col-span-7">
          <ul className="grid gap-x-8 border-t border-ink/10 sm:grid-cols-2">
            {todo.map((item, idx) => (
              <li
                key={item}
                className="group flex items-center gap-4 border-b border-ink/10 py-5 transition duration-300"
              >
                <span className="font-display text-sm italic text-moss">
                  0{idx + 1}
                </span>
                <span className="h-px w-3 bg-brass transition-all duration-300 group-hover:w-6" />
                <span className="font-display text-xl text-ink transition group-hover:text-jungle">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What's nearby */}
      <section className="border-t border-ink/10 bg-sand/40 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-12 md:px-12">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-28">
              <p className="text-[11px] uppercase tracking-[0.28em] text-moss">
                Sanur & Beyond
              </p>
              <h2 className="mt-3 font-display text-4xl text-ink md:text-6xl">
                What&apos;s nearby
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/70">
                Set in a peaceful pocket of Sanur, Visakha keeps sunrise
                beaches, harbours, and cultural landmarks within effortless
                reach.
              </p>
              <div className="mt-8 h-px w-16 bg-brass" />
            </div>
          </div>

          <div className="md:col-span-7">
            <ul className="divide-y divide-ink/10 border-y border-ink/10">
              {nearby.map((item) => (
                <li
                  key={item.place}
                  className="group flex flex-col justify-between gap-2 py-5 transition duration-300 hover:px-3 sm:flex-row sm:items-baseline"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="w-20 shrink-0 text-[10px] uppercase tracking-[0.22em] text-moss">
                      {item.category}
                    </span>
                    <span className="font-display text-2xl text-ink transition group-hover:text-jungle">
                      {item.place}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 pl-24 sm:pl-0">
                    <span className="hidden h-px w-8 bg-ink/15 transition-all duration-300 group-hover:w-12 group-hover:bg-brass sm:inline-block" />
                    <span className="text-xs uppercase tracking-[0.18em] text-ink/65 group-hover:text-ink">
                      {item.time}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
