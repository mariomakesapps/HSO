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

/** Longest <title>, " | HSO" included. */
export const TITLE_LIMIT = 60;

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
  const title = titleFor(opp, options, name);
  // A bare acronym ("AIME: Grades 9-12 | HSO") does not say what the program is:
  // a title that short also names its kind, from the listing's own category.
  const kind = opp.category ? KIND[opp.category] : undefined;
  if (title.length < 30 && kind && !name.toLowerCase().includes(kind.split(" ").pop()!)) {
    const named = `${name} ${kind.replace(/\b\w/g, (c) => c.toUpperCase())}`;
    return titleFor(opp, options, named);
  }
  return title;
}

function titleFor(
  opp: Parameters<typeof listingTitle>[0],
  options: Parameters<typeof listingTitle>[1],
  name: string,
): string {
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
  // Google shows about 60 characters (TITLE_LIMIT, " | HSO" included). Drop the year first, then the date part;
  // the name and org always stay.
  // A long programme name can't carry the org as well: then the org goes
  // (unless two listings share the name, where the org is what tells them apart).
  const bare = name;
  const bareYear = year && !bare.includes(year) ? `${bare} ${year}` : bare;
  // A posted date tells a searcher more than the org or the year, so it is kept
  // longest; without one, the org says more than the cost-and-grades fallback.
  // Same-named listings keep their org throughout (forceOrg).
  const candidates = options.forceOrg
    ? [`${withYear}: ${datePart}`, `${head}: ${datePart}`, withYear, head]
    : next
      ? [`${withYear}: ${datePart}`, `${head}: ${datePart}`, `${bareYear}: ${datePart}`, `${bare}: ${datePart}`, withYear, head, bareYear, bare]
      : [`${head}: ${datePart}`, head, `${bare}: ${datePart}`, bare];
  const fits = candidates.find((c) => `${c} | HSO`.length <= TITLE_LIMIT);
  if (fits) return `${fits} | HSO`;
  // The programme name never gets cut: a name too long to carry the suffix
  // drops " | HSO" (filler) and keeps the org only when it tells two apart.
  // Two listings sharing a name keep the org even past the limit: a duplicate
  // <title> is worse than a long one.
  if (options.forceOrg) {
    // Same-named listings still fit if the org can be named more compactly: its
    // leading acronym ("OHSU University Center for ..." -> "OHSU") or the part
    // before a comma ("Huntsman Cancer Institute, University of Utah").
    const compact = compactOrg(opp.org);
    if (compact && compact !== short) {
      const compactHead = `${name} (${compact})`;
      const shorter = [`${compactHead}: ${datePart}`, compactHead].find((c) => `${c} | HSO`.length <= TITLE_LIMIT);
      if (shorter) return `${shorter} | HSO`;
      if (compactHead.length < head.length) return compactHead;
    }
    return head;
  }
  return bare;
}

/** A shorter name for an organisation, when it has one: its leading acronym, or the part before a comma. */
function compactOrg(org: string): string | undefined {
  const lead = org.trim().match(/^([A-Z][A-Z&]{1,7})\s/);
  if (lead) return lead[1];
  const beforeComma = org.split(",")[0].trim();
  return beforeComma.length >= 4 && beforeComma.length < org.trim().length ? beforeComma : undefined;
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
  return `Tuition-based ${kind}`;
}

function audiencePhrase(grades: number[] | undefined): string {
  const g = (grades ?? []).filter((n) => n >= 9 && n <= 12).sort((a, b) => a - b);
  if (!g.length) return "for high school students";
  return g.length === 1 ? `for grade ${g[0]}` : `for grades ${g[0]}-${g[g.length - 1]}`;
}

function wherePhrase(opp: Pick<Opportunity, "location" | "format">): string {
  if (opp.format === "Online") return "";
  const place = opp.location.replace(/,?\s*USA$/, "").trim();
  if (/^worldwide$/i.test(place)) return opp.format === "Hybrid" ? "worldwide and online" : "in the U.S. and abroad";
  if (!place || /^(nationwide|multiple)$/i.test(place)) return opp.format === "Hybrid" ? "nationwide and online" : "nationwide";
  return opp.format === "Hybrid" ? `in ${place} or online` : `in ${place}`;
}

/**
 * A sentence end: ".", "!" or "?" followed by a capital, quote or bracket, or by
 * the end of the text. A period after a single capital ("U.S.", "D.C.") or a
 * title ("Dr.", "St.") is not one.
 */
const SENTENCE_END = /(?<!\b[A-Z])(?<!\b(?:St|Dr|Mr|Ms|Mrs|Jr|Inc|Co|vs|etc|No))[.!?](?=\s+[A-Z"(]|\s*$)/g;

/** The blurb's whole sentences, in one pass. */
function sentences(text: string): string[] {
  const out: string[] = [];
  const t = text.trim();
  let start = 0;
  for (const m of t.matchAll(SENTENCE_END)) {
    const end = (m.index ?? 0) + 1;
    out.push(t.slice(start, end).trim());
    start = end;
  }
  return out;
}

/** Shortest and longest search snippet (Google shows about 155-160 characters). */
export const DESCRIPTION_MIN = 140;
export const DESCRIPTION_MAX = 160;

/**
 * The search snippet: whole sentences only, never cut off, 140 to 160 characters
 * where the listing has enough to say.
 *
 * It is assembled from the listing's own fields and words, most useful first:
 * what it is, cost, grades and place; the next date; who runs it; then whole
 * sentences of the description in order, each added only if it fits; and last, a
 * line naming what the page covers. Search engines and AI answers quote this
 * text, so every sentence must be complete and true on its own.
 */
export function listingDescription(
  opp: Pick<Opportunity, "blurb" | "cost" | "grades" | "location" | "format" | "deadline" | "opensAt" | "category"> &
    Partial<Pick<Opportunity, "org" | "title" | "fields">>,
  today: string,
  /** Text to put first, used when several listings would otherwise share a snippet. */
  lead?: string,
): string {
  // Led by the programme name where that still makes a full snippet: searchers see
  // the name they typed in bold. buildDescription weighs both openings.
  return buildDescription(opp, today, lead ? [lead] : opp.title ? [opp.title, undefined] : [undefined]);
}

/** The opening sentence of a snippet: what it is, cost, grades and place. */
/**
 * The facts sentence when the programme name already ends with its kind ("Kansas
 * Mock Trial Competition", "Build Dakota Scholarship"): the name carries the
 * noun and the facts follow it, instead of "...Competition: Competition with an
 * entry fee...". Undefined when the name does not end with the kind.
 */
function namedFactsSentence(opp: Parameters<typeof listingDescription>[0], lead: string): string | undefined {
  const kindNoun = (KIND[opp.category] ?? "program").split(" ").pop()!;
  const last = lead.trim().split(/\s+/).pop()!.toLowerCase().replace(/s$/, "");
  if (last !== kindNoun) return undefined;
  const online = opp.format === "Online" && opp.category !== "Scholarship";
  const has = (w: string) => new RegExp(`\\b${w}\\b`, "i").test(lead);
  let middle = "";
  if (opp.category === "Competition" && opp.cost === "Paid") {
    middle = ` with an entry fee${online ? ", held online," : ""}`;
  } else if (opp.category !== "Scholarship") {
    const cost = opp.category === "Competition"
      ? "free to enter"
      : opp.cost === "Free" ? "free" : opp.cost === "Stipend" ? (has("paid") ? "" : "paid") : "tuition-based";
    const words = [cost, online && !has("online") ? "online" : ""].filter(Boolean);
    middle = words.length ? `, ${words.join(" and ")},` : "";
  }
  const place = wherePhrase(opp);
  const withPlace = `${lead}${middle} ${audiencePhrase(opp.grades)}${place ? ` ${place}` : ""}.`;
  const noPlace = `${lead}${middle} ${audiencePhrase(opp.grades)}.`;
  return withPlace.length <= DESCRIPTION_MAX ? withPlace : noPlace.length <= DESCRIPTION_MAX ? noPlace : undefined;
}

function factsSentence(opp: Parameters<typeof listingDescription>[0], lead?: string): string {
  const named = lead ? namedFactsSentence(opp, lead) : undefined;
  if (named) return named;
  const head = lead ? `${lead}: ` : "";
  const what = leadPhrase(opp.cost, opp.category, opp.format === "Online");
  const place = wherePhrase(opp);
  const withPlace = `${head}${what} ${audiencePhrase(opp.grades)}${place ? ` ${place}` : ""}.`;
  const noPlace = `${head}${what} ${audiencePhrase(opp.grades)}.`;
  return withPlace.length <= DESCRIPTION_MAX ? withPlace : noPlace.length <= DESCRIPTION_MAX ? noPlace : `${what} ${audiencePhrase(opp.grades)}.`;
}

/**
 * A cheap key that two listings must share for their snippets to be equal: the
 * facts sentence every snippet starts with (after the programme name, when it
 * leads, and names differ between listings whose snippets could match).
 */
export function descriptionKey(opp: Parameters<typeof listingDescription>[0]): string {
  return factsSentence(opp);
}

/**
 * The best snippet that can be made from this listing's own fields.
 *
 * A snippet is the facts sentence (optionally led by the programme name), the
 * next date, then optional parts in a fixed order: who runs it, the description's
 * opening sentences (always from the first, so none is read out of context),
 * up to three subjects, and a line saying what the page covers. Every
 * combination is tried and the best kept, in this order of preference: at
 * least 120 characters, the programme name shown (leading, or in a description
 * sentence used), more description sentences, 140-160 characters (what Google
 * shows in full), the organiser named, more subjects, no what-the-page-covers
 * line, then longer. Nothing is cut mid-sentence and no
 * sentence is invented.
 */
function buildDescription(
  opp: Parameters<typeof listingDescription>[0],
  today: string,
  leads: (string | undefined)[],
): string {
  const next = nextListingDate(opp, today);
  const when = next
    ? `${next.kind === "opens" ? "Applications open" : "Apply by"} ${shortDate(next.iso)}, ${next.iso.slice(0, 4)}.`
    : "";
  const org = opp.org?.trim();
  const blurbSentences = sentences(opp.blurb ?? "").slice(0, 3);
  const fields = (opp.fields ?? []).slice(0, 3);
  const covers = next ? "key dates" : "cost";
  const tails = ["", `Who can apply, ${covers}, how to apply and similar programs.`, `Eligibility, ${covers} and how to apply.`];

  let best = "";
  let bestScore: number[] | undefined;
  for (const lead of leads) {
    const facts = factsSentence(opp, lead);
    // The org is named already if the facts or the leading programme name say it.
    const orgNamed = !!org && (facts.includes(org) || (!!lead && nameMentionsOrg(lead, org)));
    for (let k = 0; k <= blurbSentences.length; k++) {
      const blurb = blurbSentences.slice(0, k);
      const blurbNamesOrg = !!org && blurb.some((x) => nameMentionsOrg(x, org));
      for (const withOrg of orgNamed || blurbNamesOrg || !org ? [false] : [true, false]) {
        for (let f = 0; f <= fields.length; f++) {
          for (const tail of tails) {
            const parts = [
              facts,
              when,
              withOrg ? `Run by ${org}.` : "",
              ...blurb,
              f ? `Subjects: ${fields.slice(0, f).join(", ")}.` : "",
              tail,
            ].filter(Boolean);
            const text = parts.join(" ");
            if (text.length > DESCRIPTION_MAX) continue;
            // The name shows if it leads, or if a description sentence used says it.
            const nameShown = !!opp.title && ((lead !== undefined && lead === opp.title) || blurb.some((x) => x.includes(opp.title!)));
            const score = [
              text.length >= 120 ? 1 : 0,
              nameShown ? 1 : 0,
              k,
              text.length >= DESCRIPTION_MIN ? 1 : 0,
              withOrg || orgNamed || blurbNamesOrg ? 1 : 0,
              f,
              tail ? 0 : 1,
              text.length,
            ];
            if (!bestScore || score.some((v, i) => v !== bestScore![i] && score.slice(0, i).every((w, j) => w === bestScore![j]) && v > bestScore![i])) {
              best = text;
              bestScore = score;
            }
          }
        }
      }
    }
  }
  // A facts sentence alone always fits (factsSentence keeps it under the limit).
  return best || factsSentence(opp, leads[0]);
}
