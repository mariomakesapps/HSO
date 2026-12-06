import { allOpportunities, type Opportunity } from "@/data/opportunities";

/**
 * Listings imported in bulk from a municipal open-data table: near-duplicates with
 * one boilerplate sentence and a link to a data table rather than a program page.
 * Any that remain are kept out of the index and the sitemap. (The New York City
 * DYCD after-school import was retired on 2026-11-29; see hsoUpdateNov29.)
 *
 * This lives here rather than in pageMeta so the dependency runs one way: pageMeta
 * imports the hub, the hub imports only the catalogue.
 */
const BULK_DIRECTORY_ID_PREFIXES = ["nyc-dycd-", "sf-our415-"] as const;

export function isBulkDirectoryImport(opp: Opportunity): boolean {
  return BULK_DIRECTORY_ID_PREFIXES.some((p) => opp.id.startsWith(p));
}

function isNewYork(o: Opportunity): boolean {
  return /New York|Manhattan|Brooklyn|Bronx|Queens|Staten Island/i.test(o.location);
}

/** Every New York listing, city-feed or not. */
export function nycOpportunities(): Opportunity[] {
  return allOpportunities.filter(isNewYork);
}

/** The New York programmes that have a page of their own worth reading. */
export function nycFeatured(): Opportunity[] {
  return nycOpportunities()
    .filter((o) => !isBulkDirectoryImport(o))
    .sort((a, b) => (b.prestige ?? 0) - (a.prestige ?? 0) || a.title.localeCompare(b.title));
}

export { NYC_PATH, NYC_META } from "@/lib/hubCopy";
