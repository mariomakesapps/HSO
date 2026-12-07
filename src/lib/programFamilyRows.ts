import type { Opportunity } from "@/data/opportunities";
import { longDate } from "@/lib/listingFacts";

/**
 * The rows of a /programs/<slug> page, built once by the prerender and shipped
 * with the page: embedded in its HTML head, and as /data/programs/<slug>.json for
 * visits that arrive by in-app navigation. The page (src/pages/ProgramFamily.tsx)
 * draws from them without loading the catalogue. `summary` is the first paragraph
 * of the listing's verified detail, which the browser has no other copy of.
 */
export interface FamilyRow {
  id: string;
  title: string;
  facts: string;
  summary?: string;
}

export interface FamilyPageData {
  path: string;
  rows: FamilyRow[];
  national?: { id: string; title: string };
}

export function familyRow(o: Opportunity, today: string, summary?: string): FamilyRow {
  const facts = [o.location.replace(/,?\s*USA$/, "") || "Nationwide", o.cost === "Stipend" ? "Pays a stipend" : o.cost];
  if (o.deadline && o.deadline >= today) facts.push(`Deadline ${longDate(o.deadline)}`);
  else if (o.opensAt && o.opensAt >= today) facts.push(`Opens ${longDate(o.opensAt)}`);
  return summary ? { id: o.id, title: o.title, facts: facts.join(" · "), summary } : { id: o.id, title: o.title, facts: facts.join(" · ") };
}

export const familyDataUrl = (slug: string) => `/data/programs/${slug}.json`;
