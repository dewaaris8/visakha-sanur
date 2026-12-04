import Image from "next/image";
import { included, type Villa } from "@/lib/data";

export default function Included({ villa }: { villa: Villa }) {
  const { groups, views } = included(villa);
  const banner = villa.images[3] ?? villa.images[1];

  return (
    <section className="pb-24 md:pb-32">
      <div className="relative h-[22rem] overflow-hidden md:h-[30rem]">
        <Image src={banner} alt={`${villa.name} interior`} fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-jungle/90 via-jungle/40 to-jungle/20" />
        <div className="absolute inset-x-0 top-0 mx-auto flex h-full max-w-7xl items-start px-6 pt-14 text-stone md:px-12 md:pt-20">
          <div>
            <h2 className="font-display text-4xl md:text-6xl">What's included</h2>
            <p className="mt-4 max-w-md text-sm text-stone/80">Everything in the {villa.name}, grouped by how you'll use it.</p>
          </div>
        </div>
      </div>

      <div className="relative mx-auto -mt-28 max-w-7xl px-6 md:-mt-36 md:px-12">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <div key={g.title} className="border-t-2 border-brass bg-jungle p-8 text-stone shadow-xl">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-2xl">{g.title}</h3>
                <span className="text-xs text-brass">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <ul className="mt-6 divide-y divide-stone/10 text-sm text-stone/80">
                {g.items.map((it) => <li key={it} className="py-2.5">{it}</li>)}
              </ul>
            </div>
          ))}
        </div>

        {views.length > 0 && (
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <span className="mr-2 font-display text-2xl">Views</span>
            {views.map((v) => <span key={v} className="border border-ink/20 px-4 py-2 text-sm">{v}</span>)}
          </div>
        )}
      </div>
    </section>
  );
}
