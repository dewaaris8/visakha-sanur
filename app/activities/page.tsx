import Image from "next/image";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { BOOK_SPA, img } from "@/lib/data";

export const metadata: Metadata = { title: "Activities & Spa" };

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
          <h2 className="font-display text-4xl md:text-5xl">Kamaya Spa</h2>
          <p className="mt-5 leading-relaxed text-ink/75">
            Traditional Balinese-inspired massages and body treatments, made
            with blends of Indonesian herbs and spices, to bring you to total
            mental and physical relaxation.
          </p>
          <a
            href={BOOK_SPA}
            className="mt-8 inline-block bg-jungle px-8 py-3 text-sm text-stone transition hover:bg-moss"
          >
            Book the spa
          </a>
        </div>
      </section>

      {/* Cultural & Outdoor */}
      <section className="bg-jungle py-24 text-stone md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:px-12">
          <div>
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image
                src={img("2022/06/cookingclass-30-1536x1024.jpg")}
                alt="Balinese cooking class"
                fill
                sizes="50vw"
                className="object-cover"
              />
            </div>
            <h3 className="mt-6 font-display text-3xl">
              Learn something Balinese
            </h3>
            <p className="mt-3 max-w-md text-stone/75">
              Play the gamelan, the local musical instrument, make flower
              arrangements, or cook Balinese dishes.
            </p>
          </div>
          <div className="md:mt-24">
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image
                src={img("2022/06/cycling-11-1536x1024.jpg")}
                alt="Cycling"
                fill
                sizes="50vw"
                className="object-cover"
              />
            </div>
            <h3 className="mt-6 font-display text-3xl">Go further afield</h3>
            <p className="mt-3 max-w-md text-stone/75">
              Island cruises, trekking and diving trips can be arranged at our
              tour desk.
            </p>
          </div>
        </div>
      </section>

      {/* 1. What to do — Clean Editorial Split */}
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

      {/* 2. What's nearby — Sticky Editorial Index */}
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
