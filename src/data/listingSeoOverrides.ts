import { allOpportunities } from "@/data/opportunities";
import { OCT2026_LISTING_SEO, OCT2026_NOINDEX, OCT2026_PAGE_SEO } from "@/data/hsoUpdateOct2026.generated";
import { OCT17_LISTING_SEO } from "@/data/hsoUpdateOct17.generated";
import { programName } from "@/lib/listingSeo";

/**
 * The parts of the reviewed SEO files that page metadata still uses.
 *
 * The October 2026 reviews ship reviewed titles and descriptions for nearly every
 * listing, about 950 KB of JavaScript. Listing descriptions are now generated
 * from live data, and a reviewed title only changes a page's title where it
 * names the programme differently from the listing ("High School Internship
 * Program - Lockheed Martin"), which is 26 listings. So this keeps:
 *
 * - REVIEWED_TITLES: the newest reviewed title (Oct 17 over Oct 2026), only
 *   where programName() would use it;
 * - NOINDEX_IDS: listings the review kept out of Google, only those still in
 *   the catalogue;
 * - PAGE_SEO: reviewed title and description overrides for hub pages.
 *
 * Production client builds replace this module with the same three tables as
 * precompiled JSON (hso-precompiled-catalogue plugin in vite.config.ts), so
 * browsers never download the review files. Dev, tests and the prerender run
 * this code directly, from the same catalogue.
 */
const REVIEWED: Record<string, string> = {};
for (const o of allOpportunities) {
  // Newest review first: Oct 17 supersedes the October 2026 review.
  const title = (OCT17_LISTING_SEO[o.id] ?? OCT2026_LISTING_SEO[o.id])?.[0];
  if (title && programName(o, title) !== o.title) REVIEWED[o.id] = title;
}

export const REVIEWED_TITLES: Readonly<Record<string, string>> = REVIEWED;

const catalogueIds = new Set(allOpportunities.map((o) => o.id));
export const NOINDEX_IDS: ReadonlySet<string> = new Set([...OCT2026_NOINDEX].filter((id) => catalogueIds.has(id)));

export const PAGE_SEO: Readonly<Record<string, [string | null, string | null]>> = OCT2026_PAGE_SEO;
