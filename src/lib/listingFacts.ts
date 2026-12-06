import type { Opportunity } from "@/data/opportunities";
import { nextListingDate } from "@/lib/listingSeo";

/**
 * Date formatting and the guide comparison row. The listing page's own sections
 * (at a glance, who can apply, key dates, how to apply, FAQ) are in
 * listingContent.ts.
 */

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2026-12-11" -> "December 11, 2026". */
export function longDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

/** "2026-10-25" -> "October 2026". */
export function monthYear(iso: string): string {
  const [y, m] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

type Facts = Pick<Opportunity, "title" | "deadline" | "opensAt" | "cost" | "grades" | "location" | "format">;

/** One comparison-table row for a guide, from the listing's own fields. */
export function guideRow(
  opp: Facts & Pick<Opportunity, "category">,
  today: string,
): { grades: string; cost: string; where: string; next: string } {
  const g = [...opp.grades].sort((a, b) => a - b);
  const grades = !g.length ? "9-12" : g.length === 1 ? `${g[0]}` : `${g[0]}-${g[g.length - 1]}`;
  const cost =
    opp.category === "Competition"
      ? opp.cost === "Paid" ? "Entry fee" : "Free to enter"
      : opp.category === "Scholarship"
        ? "Award"
        : opp.cost === "Free" ? "Free" : opp.cost === "Stipend" ? "Free, pays a stipend" : "Tuition or fee";
  const where =
    opp.format === "Online" ? "Online" : (opp.location.replace(/,?\s*USA$/, "").trim() || "Nationwide") + (opp.format === "Hybrid" ? " or online" : "");
  const n = nextListingDate(opp, today);
  const next = n ? `${n.kind === "opens" ? "Opens" : "Due"} ${longDate(n.iso)}` : "Not posted yet";
  return { grades, cost, where, next };
}
