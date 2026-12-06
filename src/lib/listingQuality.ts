import type { Opportunity } from "@/data/opportunities";
import { detailFor } from "@/data/opportunityDetails";
import { STATE_CHAPTER_COPIES } from "@/data/stateChapterCopies";

/**
 * The content bar a listing must clear before HSO asks Google to index it.
 *
 * Google crawled most listing pages and left them out as too thin ("Crawled,
 * currently not indexed"). A listing below this bar keeps its page for visitors,
 * but gets noindex,follow and stays out of sitemap-opportunities.xml until its
 * data is filled in. isOpportunityIndexable (pageMeta.ts) applies it, so the
 * robots tag, the sitemap, hub lists and related links all agree.
 *
 * The bar, chosen from the December 2026 field audit of the 2,083 listings that
 * were indexable:
 *
 * - A description of at least 40 words, or a verified long-form entry
 *   (opportunityDetails). Under 40 words the description is a line or two
 *   ("Eight-week paid summer internship ...") and the page has little of its own
 *   to say. 111 listings (5%) fall short.
 * - Grades listed, and an official http(s) link. Every indexable listing already
 *   has both; they are checked so a future row without them cannot slip in.
 *
 * - Its own description: not one of the state-chapter listings whose paragraph
 *   is a sibling's with the state name swapped (STATE_CHAPTER_COPIES, 263).
 *
 * A posted deadline or opening date is NOT required. Only 24% of listings have
 * one: most programs post their 2027 dates in winter or spring, and the page
 * says so. Requiring a date would noindex 77% of the catalogue, including
 * well-known programs, for a seasonal gap rather than for thin content.
 */
export const MIN_DESCRIPTION_WORDS = 40;

const wordCount = (s: string | undefined) => (s ?? "").split(/\s+/).filter(Boolean).length;

export function meetsListingQualityBar(opp: Opportunity): boolean {
  const described = wordCount(opp.blurb) >= MIN_DESCRIPTION_WORDS || !!detailFor(opp.id);
  const hasGrades = (opp.grades ?? []).length > 0;
  const hasOfficialUrl = /^https?:\/\//.test(opp.url ?? "");
  return described && hasGrades && hasOfficialUrl && !STATE_CHAPTER_COPIES.has(opp.id);
}
