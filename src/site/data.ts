import raw from "../data/listings.json";

export interface Listing {
  id: string;
  name: string;
  category: string;
  city: string;
  state: string;
  country: string;
  slug: string;
  verified: boolean;
  /* "db" = row merged live from the Supabase businesses table (see db.ts);
     its card links back to a directory search rather than a detail page,
     because detail pages are built from the bundled registry. */
  source?: "db";
}

export const LISTINGS: Listing[] = (raw as Listing[]).slice();

export const CATEGORIES: { name: string; count: number }[] = (() => {
  const m = new Map<string, number>();
  for (const l of LISTINGS) m.set(l.category, (m.get(l.category) || 0) + 1);
  return [...m.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
})();

export const COUNTRIES: { name: string; count: number }[] = (() => {
  const m = new Map<string, number>();
  for (const l of LISTINGS) m.set(l.country, (m.get(l.country) || 0) + 1);
  return [...m.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
})();

export const US_STATES: { name: string; count: number }[] = (() => {
  const m = new Map<string, number>();
  for (const l of LISTINGS)
    if (l.country === "USA" && l.state) m.set(l.state, (m.get(l.state) || 0) + 1);
  return [...m.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
})();

export function searchListings(q: string, where: string): Listing[] {
  const needle = q.trim().toLowerCase();
  const place = where.trim().toLowerCase();
  return LISTINGS.filter((l) => {
    const inQ =
      !needle ||
      l.name.toLowerCase().includes(needle) ||
      l.category.toLowerCase().includes(needle);
    const inW =
      !place ||
      l.city.toLowerCase().includes(place) ||
      l.state.toLowerCase().includes(place) ||
      l.country.toLowerCase().includes(place);
    return inQ && inW;
  });
}

export function byCategory(cat: string): Listing[] {
  return LISTINGS.filter((l) => l.category === cat);
}

export function bySlug(slug: string): Listing | undefined {
  return LISTINGS.find((l) => l.slug === slug);
}

/* ================= THE KIN YELLOW FOCUS (Neo, Dec 27, 2026) =================
   The directory's sharp focus: heavy machinery + government contracting,
   alongside local business of every kind. Groups are drawn ONLY from the
   categories that actually exist in listings.json — counts are computed,
   never stated by hand. */
export interface NicheGroup {
  name: string;
  blurb: string;
  categories: string[];
}
export const NICHE_GROUPS: NicheGroup[] = [
  {
    name: "Heavy Machinery & Equipment",
    blurb:
      "Manufacturers, industrial and automation houses, mining, agriculture and packaging — the firms that build, move and power heavy work.",
    categories: ["Manufacturing", "Industrial", "Automation", "Mining", "Agriculture", "Packaging"],
  },
  {
    name: "Energy, Power & Utilities",
    blurb:
      "Energy producers, oil & gas, chemicals and utilities — the capacity behind the grid, the plant and the job site.",
    categories: ["Energy", "Utility", "Oil & Gas", "Chemicals"],
  },
  {
    name: "Contracting, Construction & Logistics",
    blurb:
      "Construction, logistics, aerospace and automotive capacity — the contractors, carriers and fleets that deliver on a scope of work.",
    categories: ["Construction", "Logistics", "Aerospace", "Automotive"],
  },
];

export function nicheListings(g: NicheGroup): Listing[] {
  return LISTINGS.filter((l) => g.categories.includes(l.category));
}

export const NICHE_LISTINGS: Listing[] = NICHE_GROUPS.flatMap((g) => nicheListings(g));

export const NICHE_CATEGORIES: string[] = NICHE_GROUPS.flatMap((g) => g.categories);

export const NICHE_COUNTRIES: number = new Set(NICHE_LISTINGS.map((l) => l.country)).size;

/* Featured this week: the directory has no traffic signal yet, so "trending"
   is an honest weekly rotation — six listings take the rail each week, in
   turn, selected by the calendar and never bought. */
export function featuredThisWeek(n = 6): Listing[] {
  const now = new Date();
  const start = Date.UTC(now.getUTCFullYear(), 0, 1);
  const week = Math.floor((now.getTime() - start) / 604800000);
  const offset = (week * n) % LISTINGS.length;
  return Array.from({ length: n }, (_, i) => LISTINGS[(offset + i) % LISTINGS.length]);
}

export function monogram(name: string): string {
  const words = name.replace(/[^A-Za-z0-9 ]/g, "").split(/\s+/).filter(Boolean);
  if (words.length === 0) return "KY";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}
