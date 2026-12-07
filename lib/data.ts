export const BOOK = "https://visakhasanur.reserveonline.id/book/42";
export const BOOK_RESTO =
  "https://visakhasanur.reserveonline.id/book/42/activities?category=654";
export const BOOK_SPA =
  "https://visakhasanur.reserveonline.id/book/42/activities?category=655";
export const WA = "https://wa.me/6282266467687";
export const img = (p: string) =>
  `https://visakhasanur.com/wp-content/uploads/${p}`;

export const nav = [
  { label: "Home", href: "/" },
  {
    label: "Accommodation",
    children: [
      { label: "Visakha Villa", href: "/visakha-villa" },
      { label: "Visakha Pool Villa", href: "/pool-villa" },
      { label: "Visakha Grand Pool Villa", href: "/grand-pool-villa" },
      { label: "Visakha Family Pool Villa", href: "/family-pool-villa" },
      {
        label: "2-Bedroom Visakha Pool Villa",
        href: "/two-bedroom-pool-villa",
      },
      {
        label: "4-Bedroom Visakha Pool Villa",
        href: "/four-bedroom-pool-villa",
      },
    ],
  },
  {
    label: "Experience",
    children: [
      { label: "Restaurant", href: "/restaurant" },
      { label: "Activities", href: "/activities" },
    ],
  },
];

export const contact = {
  address: "Jln. Suka Merta, Sanur Kauh, Denpasar, Bali",
  mobile: "+62 822-6646-7687",
  hotline: "+62 361 282103",
  email: "visakhasanur@purisignatures.com",
  instagram: "https://www.instagram.com/visakhasanur_/",
  facebook: "https://m.facebook.com/visakha.sanur?_rdr",
};

export const bathroom = [
  "Warm & cold shower",
  "Bathtub",
  "Hair dryer",
  "Free toiletries",
  "Bathrobe",
  "Towels",
  "Slippers",
];

const common = [
  "Air conditioning",
  "Coffee/tea making",
  "Electricity adapters",
  "Dressing table",
  "In-room safe",
  "Minibar",
  "TV-cable",
  "Terrace/patio",
  "Mosquito nets",
  "Telephone",
  "Hair dryer",
  "Refrigerator",
  "Wardrobe",
  "Complimentary Wi-Fi",
  "Warm & cold shower",
  "Bathtub",
];

const poolExtra = ["Private pool"];

export type Villa = {
  slug: string;
  name: string;
  tagline: string;
  intro: string;
  hero: string;
  stats: [string, string][];
  highlights: string[];
  facilities: string[];
  images: string[];
  card: string;
  comingSoon?: boolean;
};

export const villas: Villa[] = [
  {
    slug: "visakha-villa",
    name: "Visakha Villa",
    tagline: "Vintage Bali under a thatched roof",
    intro:
      "Traditionally designed with Balinese thatched-roof architecture, our 2 units of 80 sqm Visakha Villa feature a King size bed, private terrace view, and warm & cold shower with bathtub.",
    hero: img("2022/06/Bedroom-3-1-scaled.jpg"),
    card: img("2022/06/visakhavilla05-edited-1-768x1023.jpg"),
    stats: [
      ["80 sqm", "Area size"],
      ["2", "Units"],
      ["2", "Guests"],
      ["King", "Bed type"],
    ],
    highlights: [
      "Private terrace view",
      "King size bed",
      "Warm & cold shower and bathtub",
      "Air conditioning",
      "Coffee/tea making",
      "Minibar",
      "TV-cable",
      "In-room safe",
      "Complimentary Wi-Fi",
    ],
    facilities: common,
    images: [
      "Bedroom-3-1-scaled",
      "visakhavilla02",
      "visakhavilla03",
      "visakhavilla04",
      "visakhavilla07",
      "visakhavilla06",
      "visakhavilla01",
    ].map((n) => img(`2022/06/${n}.jpg`)),
  },
  {
    slug: "pool-villa",
    name: "Visakha Pool Villa",
    tagline: "Relaxing Balinese Pool Escape",
    intro:
      "Enhance your stay in our 90 sqm Visakha Pool Villa. Eight Balinese thatched-roof units offer a King size bed, private pool view, and indoor comfort for up to 2 guests.",
    hero: img("2022/06/visakhapoolvilla03.jpg"),
    card: img("2022/06/visakhapoolvilla03-edited-1-768x1023.jpg"),
    stats: [
      ["90 sqm", "Area size"],
      ["8", "Units"],
      ["2", "Guests"],
      ["King", "Bed type"],
    ],
    highlights: [
      "Private pool view",
      "Private pool",
      "King size bed",
      "Warm & cold shower and bathtub",
      "Air conditioning",
      "Terrace/patio",
      "Minibar",
      "Complimentary Wi-Fi",
    ],
    facilities: [...common, ...poolExtra],
    images: [
      "visakhapoolvilla03",
      "visakhapoolvilla02",
      "visakhapoolvilla04",
      "visakhapoolvilla06",
      "visakhapoolvilla07",
      "visakhapoolvilla01",
      "visakha2brpoolvilla6",
    ].map((n) => img(`2022/06/${n}.jpg`)),
  },
  {
    slug: "grand-pool-villa",
    name: "Visakha Grand Pool Villa",
    tagline: "Spacious Elegant Island Pool Stay",
    intro:
      "Designed for extra space and privacy, our 2 units of 120 sqm Visakha Grand Pool Villa feature a King size bed, private pool, and serene Balinese living area for 2 guests.",
    hero: img("2022/06/visakhapoolvilla04.jpg"),
    card: img("2022/06/visakhapoolvilla04.jpg"),
    stats: [
      ["120 sqm", "Area size"],
      ["2", "Units"],
      ["2", "Guests"],
      ["King", "Bed type"],
    ],
    highlights: [
      "Private pool",
      "King size bed",
      "Warm & cold shower and bathtub",
      "Air conditioning",
      "Terrace/patio",
      "Minibar",
      "TV-cable",
      "Complimentary Wi-Fi",
    ],
    facilities: [...common, ...poolExtra],
    images: [
      "visakhapoolvilla04",
      "visakhapoolvilla06",
      "visakhapoolvilla07",
      "visakhapoolvilla01",
    ].map((n) => img(`2022/06/${n}.jpg`)),
  },
  {
    slug: "family-pool-villa",
    name: "Visakha Family Pool Villa",
    tagline: "Tropical Family Pool Escape",
    intro:
      "Tailored for small families, this 180 sqm single-unit sanctuary accommodates up to 4 guests with one King size bed, one Queen size bed, and a private pool.",
    hero: img("2024/04/Bedroom-18-1536x1152.jpg"),
    card: img("2024/04/Bedroom-18-1536x1152.jpg"),
    stats: [
      ["180 sqm", "Room size"],
      ["1", "Unit"],
      ["4", "Guests"],
      ["King + Queen", "Bed type"],
    ],
    highlights: [
      "Private pool",
      "King size bed + Queen size bed",
      "Warm & cold shower and bathtub",
      "Air conditioning",
      "Terrace/patio",
      "Minibar",
      "Complimentary Wi-Fi",
    ],
    facilities: [...common, ...poolExtra],
    images: ["Bedroom-18", "Pool-4-2", "Bedroom-13", "Bathroom-10"].map((n) =>
      img(`2024/04/${n}-1536x1152.jpg`),
    ),
  },
  {
    slug: "two-bedroom-pool-villa",
    name: "2-Bedroom Visakha Pool Villa",
    tagline: "Tranquil Private Pool Villa",
    intro:
      "Ideal for families or friends travelling together, our 200 sqm single-unit 2-Bedroom Visakha Pool Villa features 2 King size beds, a private pool, and spacious indoor-outdoor living for 4 guests.",
    hero: img("2024/02/Balcony-1.png"),
    card: img("2024/04/Bedroom-11-768x1024.jpg"),
    stats: [
      ["200 sqm", "Room size"],
      ["1", "Unit"],
      ["4", "Guests"],
      ["2 King", "Bed type"],
    ],
    highlights: [
      "Private pool",
      "2 King size beds",
      "Warm & cold shower and bathtub",
      "Air conditioning",
      "Terrace/patio",
      "Minibar",
      "TV-cable",
      "Complimentary Wi-Fi",
    ],
    facilities: [...common, ...poolExtra],
    images: [
      img("2024/02/Balcony-1.png"),
      ...[
        "Pool-4-2",
        "Bedroom-18",
        "Bedroom-13",
        "Bedroom-10",
        "Bathroom-10",
        "Terrace-2",
        "Balcony-5",
      ].map((n) => img(`2024/04/${n}-1536x1152.jpg`)),
    ],
  },
  {
    slug: "four-bedroom-pool-villa",
    name: "4-Bedroom Visakha Pool Villa",
    tagline: "Spacious Tropical Group Retreat",
    comingSoon: true,
    intro:
      "Coming soon — our expansive 1,100 sqm tropical group retreat accommodates up to 8 guests with 4 King size beds, private pool, and generous communal spaces.",
    hero: img("2024/04/Pool-4-2-1536x1152.jpg"),
    card: img("2024/04/Pool-4-2-1536x1152.jpg"),
    stats: [
      ["1,100 sqm", "Total area"],
      ["1", "Unit"],
      ["8", "Guests"],
      ["4 King", "Bed type"],
    ],
    highlights: [
      "Coming soon",
      "Private pool",
      "4 King size beds",
      "Warm & cold shower and bathtub",
      "Air conditioning",
      "Terrace/patio",
      "Minibar",
      "Complimentary Wi-Fi",
    ],
    facilities: [...common, ...poolExtra],
    images: ["Pool-4-2", "Terrace-2", "Balcony-5", "Bedroom-10"].map((n) =>
      img(`2024/04/${n}-1536x1152.jpg`),
    ),
  },
];

export const restaurantImages = [13, 12, 11, 10, 8, 6, 4, 2, 18, 17, 15].map(
  (n) => img(`2022/06/${n}.jpg`),
);

const groupDefs: [string, string[]][] = [
  [
    "Sleep & comfort",
    [
      "Air conditioning",
      "Dressing table",
      "Wardrobe",
      "Mosquito nets",
      "Electricity adapters",
    ],
  ],
  ["Refreshments", ["Coffee/tea making", "Minibar", "Refrigerator"]],
  ["Outdoor living", ["Private pool", "Terrace/patio"]],
  [
    "Bathroom",
    [
      "Warm & cold shower",
      "Bathtub",
      "Hair dryer",
      "Free toiletries",
      "Bathrobe",
      "Towels",
      "Slippers",
    ],
  ],
  [
    "Entertainment & connectivity",
    ["TV-cable", "Telephone", "Complimentary Wi-Fi"],
  ],
  ["Safety", ["In-room safe"]],
];

const viewNames = ["Private terrace view", "Private pool view"];

export function included(v: Villa) {
  const all = new Set([...v.highlights, ...v.facilities, ...bathroom]);
  return {
    groups: groupDefs
      .map(([title, names]) => ({
        title,
        items: names.filter((n) => all.has(n)),
      }))
      .filter((g) => g.items.length),
    views: viewNames.filter((n) => all.has(n)),
  };
}
