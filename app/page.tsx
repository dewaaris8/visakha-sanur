import Image from "next/image";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import { BOOK, WA, contact, img, villas } from "@/lib/data";

const L = {
  pool: img("2022/06/Public-Pool-Evening-View-1-1024x683.jpg"),
  pool2: img("2022/06/Public-Pool-2-1024x683.jpg"),
  lobby: img("2022/06/Lobby-Area-1-1024x683.jpg"),
  garden: img("2022/06/Garden-Area-1-1024x683.jpg"),
  resto: img("2022/06/Restaurant-1024x683.jpg"),
  resto2: img("2022/06/Restaurant-2-1-1024x683.jpg"),
};
const closer = [
  L.pool,
  L.pool2,
  ...villas.flatMap((v) => v.images.slice(1, 3)),
  L.garden,
  L.lobby,
];

const perks = [
  ["Eat & drink", "Restaurant, room service, afternoon Balinese snacks"],
  ["Getting around", "Free local and beach shuttle, car hire, limo service"],
  ["Families", "Children stay free, children's pool, connecting rooms"],
  ["Services", "Concierge, tour & ticket help, laundry, luggage storage"],
];

export default function Home() {
  return (
    <main>
      <section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-jungle">
        <Image
          src={L.pool}
          alt="Visakha Sanur pool at dusk"
          fill
          priority
          sizes="100vw"
          className="hero-drift object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-jungle/90 via-jungle/20 to-jungle/40" />
        <div className="absolute bottom-0 left-0 max-w-3xl px-6 pb-16 text-stone md:px-12 md:pb-24">
          <h1 className="font-display text-5xl leading-[1.05] md:text-7xl">
            A quiet Balinese sanctuary in Sanur
          </h1>
          <p className="mt-6 max-w-md text-stone/80">
            18 accommodation units, a pool, a restaurant and a spa. Ten minutes
            on foot from Mertasari Beach.
          </p>
          <a
            href={BOOK}
            className="mt-8 inline-block bg-brass px-8 py-3 text-sm font-medium text-jungle transition hover:bg-stone"
          >
            Check availability
          </a>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-12 md:px-12 md:py-36">
        <div className="self-center md:col-span-5">
          <h2 className="font-display text-4xl leading-tight md:text-6xl">
            Traditional style, a modern kind of calm
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-ink/75">
            Guests reach Sanur's souvenir shops, beach clubs and cafés by
            private shuttle. Ubud, Canggu, Kuta, Seminyak, Jimbaran and Nusa Dua
            are all within an hour's drive. Wi-Fi is available in every unit and
            public area.
          </p>
        </div>
        <div className="relative md:col-span-7">
          <div className="relative aspect-[4/3] w-[80%] overflow-hidden">
            <Image
              src={L.lobby}
              alt="Lobby"
              fill
              sizes="50vw"
              className="object-cover"
            />
          </div>
          <div className="relative -mt-16 ml-auto aspect-[3/2] w-[55%] overflow-hidden border-8 border-stone">
            <Image
              src={L.garden}
              alt="Garden"
              fill
              sizes="35vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-jungle py-24 text-stone md:py-36">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <h2 className="max-w-2xl font-display text-4xl md:text-6xl">
            Three ways to stay
          </h2>
          <div className="mt-20 space-y-28 md:space-y-40">
            {villas.map((v, i) => (
              <article
                key={v.slug}
                className={`grid items-center gap-10 md:grid-cols-12 ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}
              >
                <div className="md:col-span-7">
                  <div className="grid grid-cols-5 gap-3">
                    <Link
                      href={`/${v.slug}`}
                      className="relative col-span-3 aspect-[3/4] overflow-hidden"
                    >
                      <Image
                        src={v.card}
                        alt={v.name}
                        fill
                        sizes="(min-width:768px) 30vw, 60vw"
                        className="object-cover"
                      />
                    </Link>
                    <div className="col-span-2 grid gap-3">
                      {v.images.slice(2, 4).map((s) => (
                        <div
                          key={s}
                          className="relative aspect-[4/5] overflow-hidden"
                        >
                          <Image
                            src={s}
                            alt={`${v.name} detail`}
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
                  <h3 className="font-display text-4xl md:text-5xl">
                    {v.name}
                  </h3>
                  <p className="mt-5 max-w-md leading-relaxed text-stone/75">
                    {v.intro}
                  </p>
                  <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-stone/15 py-4 text-sm">
                    {v.stats.slice(0, 3).map(([a, b]) => (
                      <div key={b}>
                        <dt className="font-display text-2xl">{a}</dt>
                        <dd className="text-stone/60">{b}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link
                    href={`/${v.slug}`}
                    className="mt-8 inline-block border-b border-brass pb-1 text-sm text-brass"
                  >
                    See the {v.name}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-36">
        <h2 className="mb-12 max-w-xl font-display text-4xl md:text-6xl">
          A closer look
        </h2>
        <Gallery
          images={closer}
          showViewAll={false}
          layout="mosaic"
          alt="Visakha Sanur"
        />
      </section>

      <section className="bg-sand/50 py-24 md:py-36">
        <div className="mx-auto grid max-w-7xl items-end gap-12 px-6 md:grid-cols-12 md:px-12">
          <div className="relative aspect-[3/2] overflow-hidden md:col-span-8">
            <Image
              src={L.resto}
              alt="Kamaya Restaurant"
              fill
              sizes="65vw"
              className="object-cover"
            />
          </div>
          <div className="md:col-span-4">
            <h2 className="font-display text-4xl md:text-5xl">
              Breakfast to dinner, and Balinese snacks in the afternoon
            </h2>
            <p className="mt-5 leading-relaxed text-ink/75">
              Indonesian and international dishes at Kamaya Restaurant, plus a
              spa and activities for the days in between.
            </p>
            <div className="mt-8 flex gap-6 text-sm">
              <Link href="/restaurant" className="border-b border-ink pb-1">
                Restaurant
              </Link>
              <Link href="/activities" className="border-b border-ink pb-1">
                Activities & spa
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-24 md:grid-cols-4 md:px-12">
        {perks.map(([t, d]) => (
          <div key={t} className="border-t border-brass pt-5">
            <h3 className="font-display text-2xl">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">{d}</p>
          </div>
        ))}
      </section>

      <section className="relative overflow-hidden bg-jungle text-stone">
        <Image
          src={L.pool2}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-jungle via-jungle/80 to-jungle/40" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-12 md:px-12 md:py-32">
          <div className="md:col-span-6">
            <h2 className="font-display text-4xl leading-tight md:text-5xl">
              Plan your stay
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-stone/75">
              Arrive when it suits you. Early check-in and late check-out are
              available on request, subject to availability.
            </p>
            <dl className="mt-12 grid grid-cols-3  border-stone/20 text-center">
              {[
                ["2 PM", "Check-in from, until midnight"],
                ["12 PM", "Check-out"],
                ["17+", "Minimum check-in age"],
              ].map(([a, b], i) => (
                <div
                  key={b}
                  className={`px-3 py-8 ${i ? "border-l border-stone/20" : ""}`}
                >
                  <dt className="font-display text-3xl text-brass md:text-4xl">
                    {a}
                  </dt>
                  <dd className="mt-2 text-xs leading-snug text-stone/65">
                    {b}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={BOOK}
                className="bg-brass px-8 py-3 text-sm font-medium text-jungle transition hover:bg-stone"
              >
                Book now
              </a>
              <a
                href={WA}
                className="border border-stone/50 px-8 py-3 text-sm transition hover:bg-stone hover:text-jungle"
              >
                WhatsApp us
              </a>
            </div>
          </div>
          <div className="md:col-span-6">
            <div className="bg-stone p-3 text-ink shadow-2xl">
              <iframe
                title="Map"
                src="https://maps.google.com/maps?q=visakha%20sanur&t=m&z=15&output=embed"
                loading="lazy"
                className="h-72 w-full border-0 grayscale"
              />
              <div className="grid gap-x-8 gap-y-5 p-6 text-sm sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <p className="text-xs text-ink/50">Find us</p>
                  <p className="mt-1">{contact.address}</p>
                  <p className="mt-1 text-ink/60">
                    10 minutes' walk from Mertasari Beach
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink/50">WhatsApp</p>
                  <p className="mt-1">{contact.mobile}</p>
                </div>
                <div>
                  <p className="text-xs text-ink/50">Hotline</p>
                  <p className="mt-1">{contact.hotline}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs text-ink/50">Email</p>
                  <p className="mt-1 break-all">{contact.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
