import type { OpportunityDetail } from "@/data/opportunityDetails";

/**
 * The per-chapter detail (src/data/chapterDetails.generated.ts) for one listing,
 * embedded as JSON in that listing's prerendered HTML head.
 *
 * About 250 state-chapter listings carry their own dates, venue and fees. Shipping
 * all of them in the shared page chunk would make every page download them, so
 * production client builds replace that module (hso-precompiled-catalogue in
 * vite.config.ts) with one that reads only this tag: a listing page loaded
 * directly gets its own chapter's detail, the same text the prerendered HTML shows.
 * The prerender and tests use the full module.
 */
export const CHAPTER_DETAIL_TAG_ID = "hso-chapter-detail";

/** The <script> tag for a listing page's head. `<` is escaped so the JSON cannot close the tag. */
export function chapterDetailTag(id: string, detail: OpportunityDetail | undefined): string {
  if (!detail) return "";
  return `<script type="application/json" id="${CHAPTER_DETAIL_TAG_ID}">${JSON.stringify({ id, detail }).replace(/</g, "\\u003c")}</script>`;
}
