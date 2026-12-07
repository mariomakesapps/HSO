import { allOpportunities, type Opportunity } from "@/data/opportunities";

/**
 * State pages: every program that takes place in one state, for searches like
 * "summer programs for high school students in California". A state gets a page
 * only when HSO lists enough programs there to be worth a visit (MIN_LISTINGS);
 * New York is served by the New York City page instead.
 */
export const STATE_NAMES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida",
  "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine",
  "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska",
  "Nevada", "New Hampshire", "New Jersey", "New Mexico", "North Carolina", "North Dakota", "Ohio",
  "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", "Tennessee",
  "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming",
] as const;

// 15: every state but New York (which has its own NYC hub) clears it; each page
// lists at least 15 real programs with at-a-glance numbers and FAQs.
const MIN_LISTINGS = 15;
const SKIP = new Set(["New York"]);

export interface StateHub {
  name: string;
  slug: string;
  path: string;
}

const slugOf = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

/** Whether a listing's place is in this state (not "West Virginia" for Virginia, not D.C. for Washington). */
export function inState(o: Pick<Opportunity, "location" | "format">, name: string): boolean {
  if (o.format === "Online" || /District of Columbia/i.test(o.location)) return false;
  const parts = o.location.split(",").map((p) => p.trim());
  return parts.includes(name);
}

/** Listings in a state; the indexability filter is applied by the caller (pageMeta). */
export function stateListings(name: string): Opportunity[] {
  return allOpportunities.filter((o) => inState(o, name));
}

let hubs: StateHub[] | undefined;
/** States with enough listings for a page, most listings first. */
export function stateHubs(): StateHub[] {
  if (hubs) return hubs;
  // One pass over the catalogue, counting each listing once per state it names.
  const counts = new Map<string, number>();
  for (const o of allOpportunities) {
    if (o.format === "Online" || /District of Columbia/i.test(o.location)) continue;
    for (const part of new Set(o.location.split(",").map((p) => p.trim())))
      counts.set(part, (counts.get(part) ?? 0) + 1);
  }
  hubs = STATE_NAMES.filter((n) => !SKIP.has(n))
    .map((name) => ({ name, count: counts.get(name) ?? 0 }))
    .filter((s) => s.count >= MIN_LISTINGS)
    .sort((a, b) => b.count - a.count)
    .map(({ name }) => ({ name, slug: slugOf(name), path: `/states/${slugOf(name)}` }));
  return hubs;
}

export function findStateHub(slug: string | undefined): StateHub | undefined {
  return stateHubs().find((s) => s.slug === slug);
}
