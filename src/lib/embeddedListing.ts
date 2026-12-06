import type { Opportunity } from "@/data/opportunities";

/**
 * The listing's own record, embedded as JSON in its prerendered HTML head, so a
 * listing page can draw its top section (title, organisation, description, key
 * stats, buttons) as soon as the main bundle runs, without waiting for the
 * catalogue chunk. The rest of the page (src/pages/OpportunityDetailBody.tsx)
 * loads the catalogue right after and takes the same record from it.
 *
 * The prerender writes the tag with listingDataTag() from the same catalogue
 * the page reads, so the two never disagree. No catalogue import here.
 */
export const HERO_FIELDS = [
  "id",
  "title",
  "org",
  "category",
  "blurb",
  "location",
  "format",
  "cost",
  "grades",
  "fields",
  "url",
  "deadline",
  "opensAt",
] as const satisfies readonly (keyof Opportunity)[];

export type HeroListing = Pick<Opportunity, (typeof HERO_FIELDS)[number]>;

const TAG_ID = "hso-listing";

/** The <script> tag for a listing page's head. `<` is escaped so the JSON cannot close the tag. */
export function listingDataTag(o: Opportunity): string {
  const picked: Partial<HeroListing> = {};
  for (const k of HERO_FIELDS) if (o[k] !== undefined && o[k] !== null) (picked as Record<string, unknown>)[k] = o[k];
  return `<script type="application/json" id="${TAG_ID}">${JSON.stringify(picked).replace(/</g, "\\u003c")}</script>`;
}

let embedded: HeroListing | null | undefined;

/** The embedded record, if this page was loaded directly on the listing with this id. */
export function readEmbeddedListing(id: string): HeroListing | undefined {
  if (embedded === undefined) {
    embedded = null;
    try {
      const text = typeof document === "undefined" ? null : document.getElementById(TAG_ID)?.textContent;
      if (text) embedded = JSON.parse(text) as HeroListing;
    } catch {
      embedded = null;
    }
  }
  return embedded && embedded.id === id ? embedded : undefined;
}
