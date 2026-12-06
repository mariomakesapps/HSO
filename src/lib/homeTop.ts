import type { Opportunity } from "@/data/opportunities";
import { getDeadlineStatus } from "@/lib/deadline";

/**
 * What the home page hero shows, embedded in the prerendered home page so the
 * hero draws before the catalogue loads (src/lib/homeTopData.ts builds it).
 * No catalogue import here.
 */
export type HeroPickListing = Pick<Opportunity, "id" | "title" | "org" | "category" | "deadline" | "opensAt">;

export interface HomeTop {
  path: "/";
  /** Catalogue totals, rounded down so they never overstate ("2,400+"). */
  counts: { total: string; free: string };
  /**
   * Listings with the nearest deadlines on or after the build date, nearest
   * first. "Closing soon" is decided in the browser from these with
   * closingSoon(), so the hero stays right for days after a deploy.
   */
  candidates: HeroPickListing[];
}

/** How many upcoming deadlines the prerendered home page carries for the hero. */
export const HOME_CANDIDATES = 20;

/**
 * Programs open now with the nearest deadlines, nearest first: the hero's and
 * the "Closing soon" shelf's list. The same rule runs on the embedded
 * candidates and on the full catalogue, so both give the same programs.
 */
export function closingSoon<T extends Pick<Opportunity, "deadline" | "opensAt">>(list: T[], limit = 6): T[] {
  return list
    .filter((o) => {
      const s = getDeadlineStatus(o.deadline, o.opensAt).status;
      return s === "closing-soon" || s === "open";
    })
    .sort(
      (a, b) =>
        (a.deadline ? new Date(a.deadline).getTime() : Infinity) - (b.deadline ? new Date(b.deadline).getTime() : Infinity),
    )
    .slice(0, limit);
}
