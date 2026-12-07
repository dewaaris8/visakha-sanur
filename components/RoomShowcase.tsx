"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { villas } from "@/lib/data";

type Villa = (typeof villas)[number];

export default function RoomShowcase({ items }: { items: Villa[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="mt-12">
      <div
        role="tablist"
        aria-label="Room types"
        className="flex flex-wrap gap-2 border-b border-ink/15 pb-6"
      >
        {items.map((v, idx) => {
          const selected = idx === active;
          return (
            <button
              key={v.slug}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(idx)}
              className={`px-4 py-2 text-sm transition ${
                selected
                  ? "bg-ink text-cream"
                  : "border border-ink/20 bg-transparent text-ink/75 hover:border-ink hover:text-ink"
              }`}
            >
              {v.name}
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid items-center gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="grid grid-cols-5 gap-3">
            <Link
              href={`/${current.slug}`}
              className="relative col-span-3 aspect-[3/4] overflow-hidden"
            >
              <Image
                src={current.card}
                alt={current.name}
                fill
                sizes="(min-width:768px) 30vw, 60vw"
                className="object-cover"
              />
            </Link>
            <div className="col-span-2 grid gap-3">
              {current.images.slice(2, 4).map((s) => (
                <div key={s} className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={s}
                    alt={`${current.name} detail`}
                    fill
                    sizes="20vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-5 md:px-6">
          <p className="text-xs uppercase tracking-widest text-ink/50">
            0{active + 1} / 0{items.length}
          </p>
          <h3 className="mt-2 font-display text-4xl md:text-5xl">
            {current.name}
          </h3>
          <p className="mt-5 max-w-md leading-relaxed text-ink/70">
            {current.intro}
          </p>
          <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-ink/15 py-4 text-sm">
            {current.stats.slice(0, 3).map(([a, b]) => (
              <div key={b}>
                <dt className="font-display text-2xl">{a}</dt>
                <dd className="text-ink/60">{b}</dd>
              </div>
            ))}
          </dl>
          <Link
            href={`/${current.slug}`}
            className="mt-8 inline-block border-b border-bronze pb-1 text-sm text-bronze"
          >
            See the {current.name}
          </Link>
        </div>
      </div>
    </div>
  );
}
