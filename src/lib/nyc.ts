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

/**
 * The New York City hub.
 *
 * Every New York program in the catalogue — museum teen councils, hospital
 * internships, library and lab placements, city youth jobs — in one place: a
 * landing page for "nyc programs for high school students", which the category
 * pages were never going to win on their own.
 */
export const NYC_PATH = "/nyc-programs-for-high-school-students";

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

export const NYC_META = {
  h1: "Programs for high school students in New York City",
  title: "NYC Programs for High School Students 2027 (Free and Paid) | HSO",
  description:
    "Internships, summer programs, museum teen councils and paid city youth jobs for high school students across Manhattan, Brooklyn, the Bronx, Queens and Staten Island.",
  intro:
    "Everything in the catalogue that runs in New York City, in one place: paid internships, museum teen councils, research placements and selective summer programs, each with its own application page.",
  guide: [
    "Start with the programs that have their own application. Museum teen councils (the Met, the Brooklyn Museum, MoMA, the Bronx Museum), hospital and lab placements, and library internships all run their own selection process and most pay a stipend.",
    "For a paid summer job, the city's Summer Youth Employment Program and Ladders for Leaders are listed here too; both have their own application and pay participants.",
    "New York deadlines cluster in the autumn for spring programs and in the late winter for summer ones. The deadline tracker lists every dated program in the catalogue, New York or not.",
  ],
  faqs: [
    {
      q: "What free programs are there for high school students in NYC?",
      a: "Many of the programs on this page are free, and several pay a stipend, including museum teen councils and library internships. Each listing states the cost or stipend where the official page gives one.",
    },
    {
      q: "Do NYC high school internships pay?",
      a: "Many do. Museum teen councils, the New York Public Library and Brooklyn Public Library programs, and hospital and research placements commonly pay a stipend. Each listing states the cost or stipend where the official page gives one.",
    },
    {
      q: "When do NYC program applications close?",
      a: "Autumn for spring and school-year programs, and January to March for summer programs. Every listing with a confirmed date is on the deadline tracker, which groups programs by what closes next.",
    },
    {
      q: "Are these programs only for New York City students?",
      a: "It varies. City programs such as summer youth employment are for New York City residents; others are open to any student who can travel to the site. The eligibility is given on each listing.",
    },
  ],
};
