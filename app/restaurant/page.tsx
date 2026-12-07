import Image from "next/image";
import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import PageHero from "@/components/PageHero";
import { BOOK_RESTO, img, restaurantImages } from "@/lib/data";

export const metadata: Metadata = { title: "Kamaya Restaurant & Bar" };

const specs = [
  ["Capacity", "Up to 25 pax"],
  ["Restaurant view", "Main Pool View"],
  ["Food option", "International, Indonesian & Balinese cuisine"],
  ["Drinks option", "Alcoholic & non-alcoholic beverages"],
];

const points = [
  ["Balinese specialities", "Locally inspired dishes, prepared by our chefs."],
  [
    "Familiar Western dishes",
    "For the moments when you want something you know.",
  ],
  ["Fresh ingredients", "A world of healthy dining, in a rustic setting."],
];

export default function Restaurant() {
  return (
    <main>
      <PageHero
        image={img("2022/06/Restaurant-1024x683.jpg")}
        title="Kamaya Restaurant & Bar"
        text="A soothing rustic interior, a short walk from your villa."
      />

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-12 md:px-12 md:py-32">
        <div className="md:col-span-6">
          <p className="font-display text-3xl leading-snug md:text-4xl">
            Kamaya Restaurant transports you to another world, a world of
            healthy dining.
          </p>
          <p className="mt-6 max-w-md leading-relaxed text-ink/75">
            It is in the main building of the resort, near the lobby entrance.
            Open for breakfast, lunch, dinner, or all three. In the afternoon,
            enjoy traditional Balinese snacks and drinks.
          </p>
          <a
            href={BOOK_RESTO}
            className="mt-8 inline-block bg-gold px-8 py-3 text-sm font-medium text-ink transition hover:bg-ink hover:text-cream"
          >
            Reserve a table
          </a>
        </div>
        <div className="relative md:col-span-6">
          <div className="relative aspect-[4/3] w-[85%] overflow-hidden">
            <Image
              src={img("2022/06/restaurant-1-1024x683.jpg")}
              alt="Restaurant interior"
              fill
              sizes="45vw"
              className="object-cover"
            />
          </div>
          <div className="relative -mt-14 ml-auto aspect-[3/2] w-[55%] overflow-hidden border-8 border-cream">
            <Image
              src={img("2022/06/restaurant-3-1024x683.jpg")}
              alt="Dining area"
              fill
              sizes="30vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-sand py-20 text-ink md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <dl className="grid gap-8   sm:grid-cols-2 lg:grid-cols-4">
            {specs.map(([label, value]) => (
              <div key={label} className="border-t border-bronze pt-4">
                <dt className="text-[11px] uppercase tracking-[0.22em] text-ink/55">
                  {label}
                </dt>
                <dd className="mt-3 font-display text-2xl leading-snug text-ink">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          {/* <div className="mt-12 grid gap-10 md:grid-cols-3">
            {points.map(([t, d]) => (
              <div key={t} className="border-t border-gold pt-5">
                <h3 className="font-display text-2xl">{t}</h3>
                <p className="mt-2 text-sm text-ink/70">{d}</p>
              </div>
            ))}
          </div> */}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32">
        <h2 className="mb-12 font-display text-4xl md:text-6xl">
          Around the table
        </h2>
        <Gallery images={restaurantImages} portrait alt="Kamaya Restaurant" />
      </section>
    </main>
  );
}
