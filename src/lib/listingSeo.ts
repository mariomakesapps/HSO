import type { Opportunity } from "@/data/opportunities";

/**
 * Title and meta description templates for listing pages (SEO plan P1-3).
 *
 * Built from the listing's live data, so the date in a title or snippet is never
 * older than the catalogue. A reviewed SEO title still supplies the programme
 * name (it sometimes adds a disambiguating org, "High School Internship Program -
 * Lockheed Martin"); the cycle, org and date around it come from here.
 *
 * Only facts in the catalogue are used: no prices, no guessed dates.
 */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function todayIso(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

/** "2026-12-11" -> "Dec 11". */
function shortDate(iso: string): string {
  const [, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}`;
}

/** The date a student should act on: an upcoming deadline, else an upcoming opening. */
export function nextListingDate(
  opp: Pick<Opportunity, "deadline" | "opensAt">,
  today: string,
): { kind: "deadline" | "opens"; iso: string } | undefined {
  if (opp.opensAt && opp.opensAt > today) return { kind: "opens", iso: opp.opensAt };
  if (opp.deadline && opp.deadline >= today) return { kind: "deadline", iso: opp.deadline };
  return undefined;
}

const STOP = new Set([
  "the", "of", "for", "and", "at", "in", "a", "an", "university", "college", "department", "foundation",
  "institute", "center", "centre", "national", "united", "states", "school", "program", "programs", "inc",
  "society", "association", "council", "office", "american", "state", "city", "new", "u.s.", "us",
]);

/** "U.S. Department of the Treasury" -> "U.S. Treasury"; "Army Educational Outreach Program (AEOP)" -> "AEOP". */
export function orgShortName(org: string): string {
  const acronym = org.match(/\(([A-Z][A-Za-z0-9&.\- ]{1,12})\)\s*$/);
  if (acronym) return acronym[1];
  const dept = org.match(/^(?:the\s+)?(U\.S\.|United States)\s+Department of\s+(?:the\s+)?(.+)$/i);
  if (dept) return `U.S. ${dept[2]}`;
  return org.trim();
}

function significantWords(s: string): string[] {
  return s
    .split(/[^A-Za-z0-9.&'-]+/)
    .map((w) => w.replace(/^[.'-]+|[.'-]+$/g, ""))
    .filter((w) => w && !STOP.has(w.toLowerCase()) && (w.length >= 4 || /^[A-Z0-9&]{2,}$/.test(w)));
}

/** True when the programme name already says who runs it ("Duke Math Meet" for Duke University ...). */
export function nameMentionsOrg(name: string, org: string): boolean {
  const lower = name.toLowerCase();
  return [...significantWords(org), ...significantWords(orgShortName(org))].some((w) =>
    lower.includes(w.toLowerCase()),
  );
}

/** Programme name from a reviewed title, if it still matches the listing; else the listing title. */
export function programName(opp: Pick<Opportunity, "title">, reviewedTitle?: string): string {
  if (!reviewedTitle) return opp.title;
  const name = reviewedTitle
    .replace(/\s*\|\s*HSO\s*$/i, "")
    .replace(/\s+20\d\d(?:-\d\d)?\b.*$/, "")
    .trim();
  // A reviewed name is kept only when it is the listing title, or the title plus a
  // disambiguating suffix; anything else is stale (the listing was renamed since).
  return name && (name === opp.title || name.startsWith(`${opp.title} `)) ? name : opp.title;
}

/**
 * A title fact for listings with no posted date: what a searcher most wants to
 * know before clicking ("Free, Grades 9-12"), instead of a generic phrase that
 * was the same on every undated listing.
 */
function titleFacts(opp: Partial<Pick<Opportunity, "cost" | "grades" | "category">>): string {
  const g = (opp.grades ?? []).filter((n) => n >= 9 && n <= 12).sort((a, b) => a - b);
  const grades = !g.length ? "" : g.length === 1 ? `Grade ${g[0]}` : `Grades ${g[0]}-${g[g.length - 1]}`;
  const cost =
    opp.category === "Competition"
      ? opp.cost === "Paid" ? "" : "Free Entry"
      : opp.category === "Scholarship"
        ? ""
        : opp.cost === "Free" ? "Free" : opp.cost === "Stipend" ? "Stipend" : "";
  return [cost, grades].filter(Boolean).join(", ") || "Eligibility & Cost";
}

export function listingTitle(
  opp: Pick<Opportunity, "title" | "org" | "deadline" | "opensAt"> & Partial<Pick<Opportunity, "cost" | "grades" | "category">>,
  options: { reviewedTitle?: string; today: string; forceOrg?: boolean },
): string {
  const name = programName(opp, options.reviewedTitle);
  const short = orgShortName(opp.org);
  const showOrg =
    !name.includes(" - ") &&
    (options.forceOrg || (!nameMentionsOrg(name, opp.org) && short.length <= 28));
  const next = nextListingDate(opp, options.today);
  // The cycle is the programme's year: the deadline's, even while the title shows
  // when applications open ("Summer Seminar 2027: Opens Dec 1").
  const year = next ? (opp.deadline && opp.deadline >= options.today ? opp.deadline : next.iso).slice(0, 4) : undefined;
  const datePart = next
    ? `${next.kind === "opens" ? "Opens" : "Deadline"} ${shortDate(next.iso)}`
    : titleFacts(opp);
  const head = `${name}${showOrg ? ` (${short})` : ""}`;
  const withYear = year && !head.includes(year) ? `${head} ${year}` : head;
  // Google shows about 60 characters. Drop the year first, then the date part;
  // the name and org always stay.
  // A long programme name can't carry the org as well: then the org goes
  // (unless two listings share the name, where the org is what tells them apart).
  const bare = name;
  const bareYear = year && !bare.includes(year) ? `${bare} ${year}` : bare;
  const candidates = [`${withYear}: ${datePart}`, `${head}: ${datePart}`, withYear, head];
  if (!options.forceOrg) candidates.push(`${bareYear}: ${datePart}`, `${bare}: ${datePart}`, bareYear, bare);
  const fits = candidates.find((c) => `${c} | HSO`.length <= 65) ?? (options.forceOrg ? head : bare);
  return `${fits} | HSO`;
}




const KIND: Record<Opportunity["category"], string> = {
  "Summer Program": "summer program",
  Internship: "internship",
  Research: "research program",
  Competition: "competition",
  Scholarship: "scholarship",
  Fellowship: "program",
  Volunteer: "program",
};

/** "Free summer program", "Paid online internship", "Free-to-enter competition", "Scholarship". */
function leadPhrase(cost: Opportunity["cost"], category: Opportunity["category"], online: boolean): string {
  const kind = `${online && category !== "Scholarship" ? "online " : ""}${KIND[category] ?? "program"}`;
  if (category === "Scholarship") return "Scholarship";
  if (category === "Competition") return cost === "Paid" ? `${kind[0].toUpperCase()}${kind.slice(1)} with an entry fee` : `Free-to-enter ${kind}`;
  if (cost === "Free") return `Free ${kind}`;
  if (cost === "Stipend") return `Paid ${kind}`;
  return `${kind[0].toUpperCase()}${kind.slice(1)} with tuition or a fee`;
}

function audiencePhrase(grades: number[] | undefined): string {
  const g = (grades ?? []).filter((n) => n >= 9 && n <= 12).sort((a, b) => a - b);
  if (!g.length) return "for high school students";
  return g.length === 1 ? `for grade ${g[0]}` : `for grades ${g[0]}-${g[g.length - 1]}`;
}

function wherePhrase(opp: Pick<Opportunity, "location" | "format">): string {
  if (opp.format === "Online") return "";
  const place = opp.location.replace(/,?\s*USA$/, "").trim();
  if (!place || /^(nationwide|multiple)$/i.test(place)) return opp.format === "Hybrid" ? "nationwide and online" : "nationwide";
  return opp.format === "Hybrid" ? `in ${place} or online` : `in ${place}`;
}

/** The first whole sentence of a blurb (not cut at an abbreviation like "U.S."). */
function firstSentence(text: string): string | undefined {
  // A period after a single capital ("U.S.", "D.C.") or a title ("Dr.", "St.") is not a sentence end.
  return text.trim().match(/^.*?(?<!\b[A-Z])(?<!\b(?:St|Dr|Mr|Ms|Mrs|Jr|Inc|Co|vs|etc|No))[.!?](?=\s+[A-Z"(]|\s*$)/)?.[0];
}

/**
 * The search snippet: whole sentences only, never cut off, at most 155 characters.
 *
 * It starts with a plain sentence built from the listing's own fields (what it is,
 * cost, grades, place, next date), then adds the first sentence of the description
 * or the organiser's name when they fit whole. Search engines and AI answers quote
 * this text, so it must be complete and true on its own.
 */
export function listingDescription(
  opp: Pick<Opportunity, "blurb" | "cost" | "grades" | "location" | "format" | "deadline" | "opensAt" | "category"> &
    Partial<Pick<Opportunity, "org">>,
  today: string,
  /** Text to put first, used when several listings would otherwise share a snippet. */
  lead?: string,
): string {
  const LIMIT = 155;
  const next = nextListingDate(opp, today);
  const when = next
    ? ` ${next.kind === "opens" ? "Applications open" : "Apply by"} ${shortDate(next.iso)}, ${next.iso.slice(0, 4)}.`
    : "";
  const head = lead ? `${lead}: ` : "";
  const what = leadPhrase(opp.cost, opp.category, opp.format === "Online");
  const place = wherePhrase(opp);
  const withPlace = `${head}${what} ${audiencePhrase(opp.grades)}${place ? ` ${place}` : ""}.${when}`;
  const noPlace = `${head}${what} ${audiencePhrase(opp.grades)}.${when}`;
  const facts = withPlace.length <= LIMIT ? withPlace : noPlace.length <= LIMIT ? noPlace : `${what} ${audiencePhrase(opp.grades)}.`;

  const sentence = firstSentence(opp.blurb ?? "");
  if (sentence && `${facts} ${sentence}`.length <= LIMIT) return `${facts} ${sentence}`;
  const org = opp.org?.trim();
  if (org && !facts.includes(org) && `${facts} Run by ${org}.`.length <= LIMIT) return `${facts} Run by ${org}.`;
  return facts;
}
