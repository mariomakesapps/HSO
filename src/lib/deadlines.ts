import { allOpportunities, type Opportunity } from "@/data/opportunities";

/**
 * The deadline view.
 *
 * Every other page answers "what exists?". This one answers "what closes next?",
 * which is the only question that brings a student back more than once. It is a
 * cross-cutting view like /remote — not a category — built from the `deadline`
 * and `opensAt` dates that the catalogue already verifies against official pages.
 *
 * Buckets are computed from a `now` that callers pass in, so the same function
 * serves the page at runtime and the prerenderer at build time, and so the unit
 * tests do not depend on the day they happen to run.
 */

export type DeadlineBucketId = "this-week" | "this-month" | "next-90" | "opening-soon";

export interface DeadlineBucket {
  id: DeadlineBucketId;
  title: string;
  blurb: string;
  items: Opportunity[];
}

const DAY = 86_400_000;

/** Whole days from `now` until an ISO date, rounded up. Null when unparseable. */
export function daysUntil(iso: string | null | undefined, now: number): number | null {
  if (!iso) return null;
  const t = new Date(`${iso}T23:59:59`).getTime();
  if (Number.isNaN(t)) return null;
  return Math.ceil((t - now) / DAY);
}

/** Listings whose application window is open now and closes within `withinDays`. */
export function closingWithin(
  list: Opportunity[],
  withinDays: number,
  now: number,
): Opportunity[] {
  return list
    .filter((o) => {
      const opens = daysUntil(o.opensAt, now);
      if (opens !== null && opens > 0) return false; // not open yet — belongs in "opening soon"
      const left = daysUntil(o.deadline, now);
      return left !== null && left >= 0 && left <= withinDays;
    })
    .sort((a, b) => String(a.deadline).localeCompare(String(b.deadline)));
}

/** Listings that have not opened yet but publish an opening date within `withinDays`. */
export function openingWithin(
  list: Opportunity[],
  withinDays: number,
  now: number,
): Opportunity[] {
  return list
    .filter((o) => {
      const opens = daysUntil(o.opensAt, now);
      return opens !== null && opens > 0 && opens <= withinDays;
    })
    .sort((a, b) => String(a.opensAt).localeCompare(String(b.opensAt)));
}

/**
 * The four groups the page renders, in the order a student cares about them.
 * A listing appears in exactly one bucket: the windows do not overlap.
 */
export function deadlineBuckets(now: number = Date.now()): DeadlineBucket[] {
  const list = allOpportunities;
  const week = closingWithin(list, 7, now);
  const month = closingWithin(list, 30, now).filter((o) => !week.includes(o));
  const quarter = closingWithin(list, 90, now).filter(
    (o) => !week.includes(o) && !month.includes(o),
  );

  return [
    {
      id: "this-week",
      title: "Closing this week",
      blurb: "Seven days or fewer. If any of these fit you, start today.",
      items: week,
    },
    {
      id: "this-month",
      title: "Closing this month",
      blurb: "Eight to thirty days out — still enough time for a recommendation letter.",
      items: month,
    },
    {
      id: "next-90",
      title: "Closing in the next three months",
      blurb: "Far enough out to plan properly, close enough to put in your calendar.",
      items: quarter,
    },
    {
      id: "opening-soon",
      title: "Opening soon",
      blurb: "Applications are not live yet, but these programs publish an opening date.",
      items: openingWithin(list, 90, now),
    },
  ];
}

/** Total number of dated listings the page shows — used in copy and metadata. */
export function deadlineCount(now: number = Date.now()): number {
  return deadlineBuckets(now).reduce((n, b) => n + b.items.length, 0);
}

export { DEADLINES_PATH, DEADLINES_META } from "@/lib/hubCopy";
