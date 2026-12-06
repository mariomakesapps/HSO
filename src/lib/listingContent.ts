import type { Opportunity } from "@/data/opportunities";
import { detailFor } from "@/data/opportunityDetails";
import type { CategoryFAQ } from "@/lib/categories";
import { longDate } from "@/lib/listingFacts";

/**
 * The sections of a listing page that are written from the listing's own fields:
 * at a glance, who can apply, key dates, how to apply and the FAQ.
 *
 * Every sentence is built from a field the catalogue holds for this listing
 * (organization, category, subjects, location, format, cost, grades, deadline,
 * opening date, official URL, last-checked date) or from its verified long-form
 * entry in opportunityDetails. Nothing is parsed out of free text and nothing is
 * guessed: a section whose fields are empty is left out, and amounts, essays and
 * residency rules appear only where a verified entry states them.
 *
 * The listing page (OpportunityDetail.tsx), the prerendered HTML
 * (scripts/prerender.mjs) and the FAQPage JSON-LD (pageMeta.ts) all render from
 * these functions, so what a crawler reads, what a visitor sees and what the
 * structured data says are the same words.
 *
 * No catalogue import here: pageMeta imports this module.
 */

type Fields = Pick<
  Opportunity,
  "id" | "title" | "org" | "category" | "fields" | "location" | "format" | "cost" | "grades" | "deadline" | "opensAt" | "url"
>;

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const GRADE_NAMES: Record<number, string> = { 9: "freshmen", 10: "sophomores", 11: "juniors", 12: "seniors" };

/** "2027-01-25" -> "Monday, January 25, 2027". */
export function weekdayDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]}, ${longDate(iso)}`;
}

function daysBetween(fromIso: string, toIso: string): number {
  return Math.round((Date.parse(`${toIso}T00:00:00Z`) - Date.parse(`${fromIso}T00:00:00Z`)) / 86_400_000);
}

const sortedGrades = (o: Pick<Opportunity, "grades">) => [...(o.grades ?? [])].sort((a, b) => a - b);

/** "grades 9 to 12", "grades 11 and 12", "grade 12". */
export function gradesPhrase(o: Pick<Opportunity, "grades">): string {
  const g = sortedGrades(o);
  if (!g.length) return "";
  if (g.length === 1) return `grade ${g[0]}`;
  if (g.length === 2) return `grades ${g[0]} and ${g[1]}`;
  return `grades ${g[0]} to ${g[g.length - 1]}`;
}

/** "grade 11 or 12", "grade 9, 10, 11 or 12", "grade 12": which grade a student must be in. */
function anyGrade(o: Pick<Opportunity, "grades">): string {
  const g = sortedGrades(o);
  if (!g.length) return "";
  return g.length === 1 ? `grade ${g[0]}` : `grade ${g.slice(0, -1).join(", ")} or ${g[g.length - 1]}`;
}

/** Whether a verified sentence already gives this date ("January 18, 2027" or "18 January 2027"). */
function mentionsDate(texts: string[], iso: string): boolean {
  const [y, , d] = iso.split("-").map(Number);
  const month = longDate(iso).split(" ")[0];
  return texts.some((t) => t.includes(longDate(iso)) || t.includes(`${d} ${month} ${y}`));
}

/** "freshmen through seniors", "juniors and seniors", "seniors". Empty unless every grade is 9-12. */
function gradeNames(o: Pick<Opportunity, "grades">): string {
  const g = sortedGrades(o);
  if (!g.length || g.some((n) => !GRADE_NAMES[n])) return "";
  if (g.length === 1) return GRADE_NAMES[g[0]];
  if (g.length === 2) return `${GRADE_NAMES[g[0]]} and ${GRADE_NAMES[g[1]]}`;
  return `${GRADE_NAMES[g[0]]} through ${GRADE_NAMES[g[g.length - 1]]}`;
}

/** The listing's place without the country: "Madison, Wisconsin", "Nationwide", "Worldwide". */
export function placeName(location: string): string {
  const place = location.replace(/,?\s*USA$/i, "").trim();
  if (!place) return "Nationwide";
  if (/^multiple$/i.test(place)) return "Multiple U.S. locations";
  return place;
}

const isNational = (place: string) => /^(nationwide|worldwide|multiple u\.s\. locations|online)$/i.test(place);

/** "moonbasechallenge.org" from the official URL. */
export function officialDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

const TYPE: Record<Opportunity["category"], string> = {
  "Summer Program": "Summer program",
  Internship: "Internship",
  Research: "Research program",
  Competition: "Competition",
  Scholarship: "Scholarship",
  Fellowship: "Fellowship",
  Volunteer: "Volunteer program",
};

/** The cost line, in the words that fit the kind of listing. */
export function costLine(o: Pick<Opportunity, "category" | "cost">): string {
  if (o.category === "Competition") return o.cost === "Paid" ? "Has an entry fee" : "Free to enter";
  if (o.category === "Scholarship") return o.cost === "Paid" ? "Charges a fee to apply" : "Scholarship award";
  if (o.cost === "Free") return "Free";
  if (o.cost === "Stipend") return "Free, and pays participants a stipend";
  return "Charges tuition or a fee";
}

function formatLine(o: Pick<Opportunity, "format">): string {
  if (o.format === "Online") return "Online";
  if (o.format === "Hybrid") return "Hybrid (online and in person)";
  return "In person";
}

export interface GlanceRow {
  label: string;
  value: string;
  /** External link for the value (the official page). */
  href?: string;
}

/** The "At a glance" fact list. Rows whose field is empty are left out. */
export function listingGlance(o: Fields, today: string, lastChecked?: string): GlanceRow[] {
  const rows: GlanceRow[] = [];
  const place = placeName(o.location);
  rows.push({ label: "Organization", value: o.org });
  rows.push({ label: "Type", value: TYPE[o.category] ?? o.category });
  if (o.fields?.length) rows.push({ label: "Subjects", value: o.fields.join(", ") });
  // An online listing whose location only says "Online" has nothing to add to the format row.
  if (!(o.format === "Online" && /^online$/i.test(place))) rows.push({ label: "Location", value: place });
  rows.push({ label: "Format", value: formatLine(o) });
  const grades = gradesPhrase(o);
  if (grades) {
    const names = gradeNames(o);
    rows.push({ label: "Grades", value: `${grades.replace(/^grades? /, "")}${names ? ` (${names})` : ""}` });
  }
  // The verified cost line, where there is one, states amounts and corrects the
  // coarse cost field (a few "Free" competitions charge a team or school fee).
  rows.push({ label: "Cost", value: detailFor(o.id)?.cost ?? costLine(o) });
  if (o.opensAt)
    rows.push({ label: o.opensAt > today ? "Applications open" : "Applications opened", value: longDate(o.opensAt) });
  if (o.deadline)
    rows.push({
      label: o.deadline >= today ? "Deadline" : "Last posted deadline",
      value: o.deadline >= today ? longDate(o.deadline) : `${longDate(o.deadline)} (passed)`,
    });
  const domain = officialDomain(o.url);
  if (domain) rows.push({ label: "Official page", value: domain, href: o.url });
  if (lastChecked) rows.push({ label: "Last checked", value: longDate(lastChecked) });
  return rows;
}

/** Where and how it runs, as a sentence. */
function whereSentence(o: Fields): string {
  const place = placeName(o.location);
  if (o.format === "Online") {
    if (/^worldwide$/i.test(place)) return "It runs online and is open to students worldwide.";
    return isNational(place) ? "It runs online and is open to students nationwide." : `It runs online and is listed for students in ${place}.`;
  }
  if (o.format === "Hybrid")
    return isNational(place)
      ? "It combines online and in-person parts."
      : `It combines online and in-person parts, and the in-person part is in ${place}.`;
  if (/^worldwide$/i.test(place)) return "It takes place in person, at locations in the U.S. and abroad.";
  if (isNational(place)) return "It takes place in person, at locations across the U.S.";
  return `It takes place in person in ${place}.`;
}

/**
 * "Who can apply", in plain sentences: grades, where it runs, and the verified
 * eligibility text when the listing has one.
 */
function whoSentence(o: Fields): string {
  const grades = gradesPhrase(o);
  const names = gradeNames(o);
  const verb = o.category === "Competition" ? "open to" : "for";
  return grades
    ? `${o.title} is ${verb} high school ${names || "students"} (${grades}). ${whereSentence(o)}`
    : `${o.title} is ${verb} high school students. ${whereSentence(o)}`;
}

export function whoCanApply(o: Fields): string[] {
  const out = [whoSentence(o)];
  const eligibility = detailFor(o.id)?.eligibility;
  if (eligibility) out.push(eligibility);
  return out;
}

/**
 * "Key dates": when applications open and the deadline, with real dates. Empty
 * (so the section is left out) when the listing has no posted date.
 */
export function keyDates(o: Fields, today: string): string[] {
  const out: string[] = [];
  if (o.opensAt)
    out.push(
      o.opensAt > today
        ? `Applications open ${weekdayDate(o.opensAt)}.`
        : `Applications opened ${weekdayDate(o.opensAt)}.`,
    );
  if (o.deadline) {
    if (o.deadline >= today) {
      out.push(`The deadline is ${weekdayDate(o.deadline)}.`);
      if (o.opensAt && o.opensAt < o.deadline) {
        const days = daysBetween(o.opensAt, o.deadline);
        out.push(`That is an application window of ${days} days.`);
      }
    } else {
      out.push(`The last posted deadline was ${longDate(o.deadline)}. The date for the next cycle is not posted yet.`);
    }
  }
  return out;
}

/** "How to apply": steps from the listing's fields and its verified application notes. */
export function howToApply(o: Fields, today: string): string[] {
  const steps: string[] = [];
  const grades = anyGrade(o);
  const place = placeName(o.location);
  const attend =
    o.format === "Online"
      ? "take part online"
      : o.format === "Hybrid"
        ? "take part online and in person"
        : isNational(place)
          ? "attend in person"
          : `attend in person in ${place}`;
  steps.push(`Check that you are in ${grades || "high school"} and can ${attend}.`);
  const domain = officialDomain(o.url);
  steps.push(
    `Read the eligibility rules and application instructions on ${o.org}'s official page${domain ? ` (${domain})` : ""}.`,
  );
  const verified = detailFor(o.id)?.howToApply ?? [];
  steps.push(...verified);
  if (o.cost === "Paid" && !detailFor(o.id)?.cost)
    steps.push(
      o.category === "Competition"
        ? "Check the entry fee on the official page."
        : "Check the tuition or fee, and whether financial aid is offered, on the official page.",
    );
  // Dates the verified steps already give are not repeated.
  if (o.opensAt && o.opensAt > today && !mentionsDate(verified, o.opensAt))
    steps.push(`Applications open ${longDate(o.opensAt)}.`);
  if (o.deadline && o.deadline >= today && !mentionsDate(verified, o.deadline))
    steps.push(`Submit your application by ${longDate(o.deadline)}.`);
  return steps;
}

const TOPIC: Record<string, RegExp> = {
  dates: /\b(when|deadline|open|dates?|apply by)\b/i,
  cost: /\b(free|cost|fee|tuition|pay|paid|price|stipend)\b/i,
  who: /\b(who|eligib\w*|grades?|ages?)\b/i,
  format: /\b(online|in[- ]person|virtual|remote|where)\b/i,
};

/**
 * The listing's FAQ, 3 to 5 questions. Verified questions from the long-form
 * entry come first; questions answered from the fields fill the rest, skipping
 * any topic a verified question already covers. The FAQPage JSON-LD uses exactly
 * this list.
 */
export function listingPageFaqs(o: Fields, today: string): CategoryFAQ[] {
  const detail = detailFor(o.id);
  const verified = detail?.faqs ?? [];
  // A verified cost line (amounts, what is covered) answers the cost questions
  // better than the cost field alone.
  const cost = detail?.cost;
  const covered = (topic: string) => verified.some((f) => TOPIC[topic].test(f.q));
  const name = o.title;
  const generated: (CategoryFAQ & { topic: string })[] = [];

  const dates = keyDates(o, today);
  if (dates.length) {
    const opensNext = o.opensAt && o.opensAt > today;
    generated.push({
      topic: "dates",
      q: opensNext ? `When do applications for ${name} open?` : `When is the ${name} deadline?`,
      a: dates.join(" "),
    });
  }

  if (cost) {
    // Verified text only: no yes/no drawn from the coarse cost field.
    generated.push({
      topic: "cost",
      q:
        o.category === "Scholarship"
          ? `How much is the ${name} award?`
          : o.category === "Competition"
            ? `Does it cost anything to enter ${name}?`
            : o.cost === "Stipend"
              ? `Does ${name} cost anything or pay participants?`
              : `Is ${name} free?`,
      a: cost,
    });
  } else if (o.category === "Competition") {
    generated.push({
      topic: "cost",
      q: `Does it cost anything to enter ${name}?`,
      a:
        o.cost === "Paid"
          ? `Yes. ${name} has an entry fee. The amount is on ${o.org}'s official page.`
          : `No. ${name} is free to enter.`,
    });
  } else if (o.category !== "Scholarship") {
    generated.push({
      topic: "cost",
      q: `Is ${name} free?`,
      a:
        o.cost === "Free"
          ? `Yes. ${name} is free to take part in.`
          : o.cost === "Stipend"
            ? `Yes. ${name} is free to take part in, and ${o.org} pays participants a stipend.`
            : `No. ${name} charges tuition or a fee. The amount, and whether financial aid is offered, are on ${o.org}'s official page.`,
    });
  }

  generated.push({ topic: "who", q: `Who can apply to ${name}?`, a: whoSentence(o) });

  generated.push({
    topic: "format",
    q: `Is ${name} in person or online?`,
    a:
      o.format === "Online"
        ? `Online. ${whereSentence(o)}`
        : o.format === "Hybrid"
          ? `Both. ${whereSentence(o)}`
          : `In person. ${whereSentence(o)}`,
  });

  if (o.cost === "Stipend" && !cost && !["Competition", "Scholarship"].includes(o.category))
    generated.push({
      topic: "stipend",
      q: `Does ${name} pay a stipend?`,
      a: `Yes. ${o.org} pays ${name} participants a stipend. The amount is on the official page.`,
    });

  const extra = generated.filter((f) => !(TOPIC[f.topic] && covered(f.topic)) && !(f.topic === "stipend" && covered("cost")));
  const limit = Math.max(5, verified.length);
  const faqs = [...verified, ...extra.map(({ q, a }) => ({ q, a }))].slice(0, limit);
  // Listings with few facts (an undated scholarship) still get a third question.
  if (faqs.length < 3) {
    const domain = officialDomain(o.url);
    faqs.push({
      q: `Who runs ${name}?`,
      a: `${name} is run by ${o.org}.${domain ? ` Its official page is on ${domain}.` : ""}`,
    });
  }
  return faqs;
}
