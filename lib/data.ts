export const BOOK = "https://visakhasanur.reserveonline.id/book/42";
export const BOOK_RESTO = "https://visakhasanur.reserveonline.id/book/42/activities?category=654";
export const BOOK_SPA = "https://visakhasanur.reserveonline.id/book/42/activities?category=655";
export const WA = "https://wa.me/6282266467687";
export const img = (p: string) => `https://visakhasanur.com/wp-content/uploads/${p}`;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Accommodation", children: [
    { label: "Garden Villa", href: "/garden-villa" },
    { label: "Pool Villa", href: "/pool-villa" },
    { label: "Two Bedroom Pool Villa", href: "/two-bedroom-pool-villa" },
  ] },
  { label: "Experience", children: [
    { label: "Restaurant", href: "/restaurant" },
    { label: "Activities", href: "/activities" },
  ] },
];

export const contact = {
  address: "Jln. Suka Merta, Sanur Kauh, Denpasar, Bali",
  mobile: "+62 822-6646-7687",
  hotline: "+62 361 282103",
  email: "visakhasanur@purisignatures.com",
  instagram: "https://www.instagram.com/visakhasanur_/",
  facebook: "https://m.facebook.com/visakha.sanur?_rdr",
};

export const bathroom = ["Free toiletries", "Bathrobe", "Bidet", "Toilet", "Bath or shower", "Towels", "Slippers", "Hairdryer", "Toilet paper"];

const common = ["Ground-floor unit", "Hot tub", "Linen", "Dressing room", "Wardrobe or closet", "Hand sanitiser", "Child safety socket covers", "Tea/coffee maker", "Minibar", "Air conditioning", "Safety deposit box", "Tile/marble floor", "Private entrance", "Mosquito net", "Electric kettle", "Desk", "Seating area", "Dining area", "Flat-screen TV", "Terrace", "Outdoor furniture", "Outdoor dining area", "Patio", "Socket near the bed", "Clothes rack", "Wake-up service"];
const poolExtra = ["Refrigerator", "Dining table", "Private pool"];

export type Villa = {
  slug: string; name: string; tagline: string; intro: string; hero: string;
  stats: [string, string][]; highlights: string[]; facilities: string[]; images: string[]; card: string;
};

export const villas: Villa[] = [
  {
    slug: "garden-villa", name: "Garden Villa", tagline: "Vintage Bali under a thatched roof",
    intro: "Traditionally designed with Balinese thatched-roof villas, our 2 units of 75 sqm Visakha Villa offer an experience of travelling to the past, vintage Bali.",
    hero: img("2022/06/Bedroom-3-1-scaled.jpg"), card: img("2022/06/visakhavilla05-edited-1-768x1023.jpg"),
    stats: [["75 sqm", "Villa size"], ["2", "Units"], ["Garden", "View"], ["Free", "Parking"]],
    highlights: ["Garden view", "Dining area", "Air conditioning", "Patio", "Ensuite bathroom", "Flat-screen TV", "Terrace", "Minibar", "Free Wi-Fi", "Free parking"],
    facilities: common,
    images: ["Bedroom-3-1-scaled", "visakhavilla02", "visakhavilla03", "visakhavilla04", "visakhavilla07", "visakhavilla06", "visakhavilla01"].map((n) => img(`2022/06/${n}.jpg`)),
  },
  {
    slug: "pool-villa", name: "Pool Villa", tagline: "Your own pool, behind your own walls",
    intro: "Enhance your stay with the higher category 150 sqm Visakha Pool Villa. Seven Balinese thatched-roof villas are equipped with a private pool for a more enjoyable stay.",
    hero: img("2022/06/visakhapoolvilla03.jpg"), card: img("2022/06/visakhapoolvilla03-edited-1-768x1023.jpg"),
    stats: [["150 sqm", "Villa size"], ["7", "Units"], ["Private", "Pool"], ["1", "Bedroom"]],
    highlights: ["Private pool", "Garden view", "Pool view", "Landmark view", "Pool with a view", "Air conditioning", "Patio", "Ensuite bathroom", "Dishwasher", "Flat-screen TV", "Terrace", "Minibar", "Free Wi-Fi", "Free parking"],
    facilities: [...common, ...poolExtra],
    images: ["visakhapoolvilla03", "visakhapoolvilla02", "visakhapoolvilla04", "visakhapoolvilla06", "visakhapoolvilla07", "visakhapoolvilla01", "visakha2brpoolvilla6"].map((n) => img(`2022/06/${n}.jpg`)),
  },
  {
    slug: "two-bedroom-pool-villa", name: "Two Bedroom Pool Villa", tagline: "The most spacious way to stay",
    intro: "Families and friends can choose our most spacious accommodation. Two units of 200 sqm 2-Bedroom Visakha Pool Villa offer a private pool and a garden veranda living area for a private gathering with family or friends.",
    hero: img("2024/02/Balcony-1.png"), card: img("2024/04/Bedroom-11-768x1024.jpg"),
    stats: [["200 sqm", "Villa size"], ["2", "Units"], ["Private", "Pool"], ["2", "Bedrooms"]],
    highlights: ["Private pool", "Garden view", "Pool view", "Landmark view", "Pool with a view", "Inner courtyard view", "Air conditioning", "Patio", "Ensuite bathroom", "Dishwasher", "Flat-screen TV", "Terrace", "Minibar", "Free Wi-Fi", "Free parking"],
    facilities: [...common, ...poolExtra],
    images: [img("2024/02/Balcony-1.png"), ...["Pool-4-2", "Bedroom-18", "Bedroom-13", "Bedroom-10", "Bathroom-10", "Terrace-2", "Balcony-5"].map((n) => img(`2024/04/${n}-1536x1152.jpg`))],
  },
];

export const restaurantImages = [13, 12, 11, 10, 8, 6, 4, 2, 18, 17, 15].map((n) => img(`2022/06/${n}.jpg`));

const groupDefs: [string, string[]][] = [
  ["Sleep & comfort", ["Air conditioning", "Linen", "Mosquito net", "Dressing room", "Wardrobe or closet", "Clothes rack", "Socket near the bed", "Desk", "Seating area", "Tile/marble floor"]],
  ["Kitchen & dining", ["Dining area", "Dining table", "Minibar", "Refrigerator", "Tea/coffee maker", "Electric kettle", "Dishwasher"]],
  ["Outdoor living", ["Private pool", "Hot tub", "Terrace", "Patio", "Outdoor furniture", "Outdoor dining area"]],
  ["Bathroom", ["Ensuite bathroom", ...bathroom]],
  ["Entertainment & Wi-Fi", ["Flat-screen TV", "Free Wi-Fi"]],
  ["Safety & service", ["Private entrance", "Ground-floor unit", "Safety deposit box", "Child safety socket covers", "Hand sanitiser", "Wake-up service", "Free parking"]],
];
const viewNames = ["Garden view", "Pool view", "Landmark view", "Pool with a view", "Inner courtyard view"];

export function included(v: Villa) {
  const all = new Set([...v.highlights, ...v.facilities, ...bathroom]);
  return {
    groups: groupDefs.map(([title, names]) => ({ title, items: names.filter((n) => all.has(n)) })).filter((g) => g.items.length),
    views: viewNames.filter((n) => all.has(n)),
  };
}
