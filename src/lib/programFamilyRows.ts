import type { Opportunity } from "@/data/opportunities";
import { longDate } from "@/lib/listingFacts";

/**
 * One row of a /programs/<slug> page, built the same way by the app
 * (src/pages/ProgramFamily.tsx) and the prerender, so the two never disagree.
 * `summary` is the first paragraph of the listing's verified detail, which the
 * prerender embeds in the page head (the app has no chapter detail of its own).
 */
export interface FamilyRow {
  id: string;
  title: string;
  facts: string;
}

export function familyRow(o: Opportunity, today: string): FamilyRow {
  const facts = [o.location.replace(/,?\s*USA$/, "") || "Nationwide", o.cost === "Stipend" ? "Pays a stipend" : o.cost];
  if (o.deadline && o.deadline >= today) facts.push(`Deadline ${longDate(o.deadline)}`);
  else if (o.opensAt && o.opensAt >= today) facts.push(`Opens ${longDate(o.opensAt)}`);
  return { id: o.id, title: o.title, facts: facts.join(" · ") };
}

/** Where the prerender writes each family's summaries, for visits that arrive by in-app navigation. */
export const familySummariesUrl = (slug: string) => `/data/programs/${slug}.json`;

export interface FamilySummaries {
  path: string;
  summaries: Record<string, string>;
}
