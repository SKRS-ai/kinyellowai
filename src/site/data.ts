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

export function monogram(name: string): string {
  const words = name.replace(/[^A-Za-z0-9 ]/g, "").split(/\s+/).filter(Boolean);
  if (words.length === 0) return "KY";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}
