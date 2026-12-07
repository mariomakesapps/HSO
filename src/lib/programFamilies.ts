import type { Opportunity } from "@/data/opportunities";

/**
 * National programs that run as separate state chapters (Boys State, Science Bowl
 * regionals, Poetry Out Loud and so on). Each family gets one page,
 * /programs/<slug>, listing its state programs with what each chapter's own
 * official page says (src/data/chapterDetails.generated.ts). The rules below pick
 * the chapter listings by organiser and title; the national listing, where HSO
 * has one, is linked separately. No catalogue import here.
 */
export interface ProgramFamily {
  slug: string;
  /** Short name, used in titles and links: "Boys State". */
  name: string;
  /** Page heading. */
  h1: string;
  /** Page title, when the "<name> by State: <year> Dates and Locations" pattern would promise dates few of its programs post. */
  title?: string;
  /** Who runs the state programs, for the intro: "each state's American Legion department". */
  runBy: string;
  match: (o: Pick<Opportunity, "id" | "org" | "title">) => boolean;
  /** The national listing, if HSO has one. */
  nationalId?: string;
}

const orgIs = (re: RegExp) => (o: Pick<Opportunity, "org">) => re.test(o.org);

export const PROGRAM_FAMILIES: ProgramFamily[] = [
  {
    slug: "boys-state",
    name: "Boys State",
    h1: "American Legion Boys State programs by state",
    runBy: "each state's American Legion department",
    match: (o) => /^The American Legion Department of /i.test(o.org) && /Boys'? (& Girls )?State/i.test(o.title),
    nationalId: "girls-state",
  },
  {
    slug: "girls-state",
    name: "Girls State",
    h1: "American Legion Auxiliary Girls State programs by state",
    runBy: "each state's American Legion Auxiliary department",
    match: (o) =>
      (/^American Legion Auxiliary Department of /i.test(o.org) && /Girls'? State/i.test(o.title)) ||
      (/^The American Legion Department of /i.test(o.org) && /Boys & Girls State/i.test(o.title)),
    nationalId: "girls-state",
  },
  {
    slug: "science-bowl",
    name: "National Science Bowl",
    h1: "National Science Bowl high school regionals by state",
    runBy: "local hosts for the U.S. Department of Energy",
    match: (o) => /^U\.S\. Department of Energy$/i.test(o.org) && /Regional Science Bowl/i.test(o.title),
    nationalId: "u-s-department-of-energy-national-science-bowl",
  },
  {
    slug: "science-olympiad",
    name: "Science Olympiad",
    h1: "Science Olympiad state tournaments",
    runBy: "each state's Science Olympiad organization",
    match: (o) => orgIs(/^Science Olympiad$/i)(o) && /Science Olympiad/i.test(o.title) && o.id !== "science-olympiad",
    nationalId: "science-olympiad-national",
  },
  {
    slug: "poetry-out-loud",
    name: "Poetry Out Loud",
    h1: "Poetry Out Loud state contests",
    runBy: "each state's arts agency or partner organization",
    match: (o) => /^Poetry Out Loud .+/i.test(o.title),
    nationalId: "poetry-out-loud",
  },
  {
    slug: "ffa",
    name: "FFA",
    h1: "FFA state associations",
    title: "FFA State Associations: Every State's Program | HSO",
    runBy: "each state's FFA association",
    match: (o) => orgIs(/^National FFA Organization$/i)(o) && /FFA Association/i.test(o.title),
  },
  {
    slug: "jshs",
    name: "JSHS",
    h1: "Junior Science and Humanities Symposium (JSHS) regional symposia",
    title: "JSHS Regional Symposia by State and Region | HSO",
    runBy: "host universities in each region",
    match: (o) => orgIs(/^Junior Science and Humanities Symposium$/i)(o) && /JSHS/.test(o.title),
    nationalId: "jshs",
  },
  {
    slug: "skillsusa",
    name: "SkillsUSA",
    h1: "SkillsUSA state associations",
    title: "SkillsUSA State Associations: Every State's Program | HSO",
    runBy: "each state's SkillsUSA association",
    match: (o) => orgIs(/^SkillsUSA$/i)(o) && /SkillsUSA/.test(o.title) && o.id.startsWith("skillsusa-"),
    nationalId: "skillsusa",
  },
  {
    slug: "envirothon",
    name: "Envirothon",
    h1: "Envirothon state competitions",
    runBy: "each state's conservation districts and partners",
    match: (o) => orgIs(/Envirothon/i)(o) && /Envirothon/i.test(o.title) && o.id.startsWith("ncf-envirothon-"),
    nationalId: "envirothon",
  },
  {
    slug: "ymca-youth-and-government",
    name: "YMCA Youth and Government",
    h1: "YMCA Youth and Government programs by state",
    runBy: "each state's YMCAs",
    match: (o) => /^YMCA\b/i.test(o.org) && /Youth (and|&|in) Government/i.test(o.title) && o.id.startsWith("ymca-"),
  },
  {
    slug: "hoby",
    name: "HOBY",
    h1: "HOBY leadership seminars by state",
    runBy: "HOBY's state and regional chapters",
    match: (o) => /Hugh O.?Brian/i.test(o.org) && /Leadership Seminar/i.test(o.title),
    nationalId: "hsyl",
  },
  {
    slug: "world-food-prize-youth-institutes",
    name: "World Food Prize Youth Institute",
    h1: "World Food Prize Youth Institutes by state",
    runBy: "host universities for the World Food Prize Foundation",
    match: (o) => /^World Food Prize Foundation$/i.test(o.org) && /Youth Institute/i.test(o.title) && !/Global Youth Institute/i.test(o.title),
    nationalId: "world-food-prize-foundation-global-youth-institute",
  },
  {
    slug: "history-day",
    name: "National History Day",
    h1: "National History Day state contests",
    runBy: "each state's National History Day affiliate",
    match: (o) => /^National History Day$/i.test(o.org) && /History Day/i.test(o.title) && /-history-day-state-cont/.test(o.id),
    nationalId: "national-history-day",
  },
];

export const programFamilyPath = (f: ProgramFamily) => `/programs/${f.slug}`;
export const PROGRAMS_PATH = "/programs";

/** The families a listing is a state chapter of (a combined Boys & Girls State is in both). */
export function programFamiliesFor(o: Pick<Opportunity, "id" | "org" | "title">): ProgramFamily[] {
  return PROGRAM_FAMILIES.filter((f) => f.match(o));
}

export function programFamilyBySlug(slug: string | undefined): ProgramFamily | undefined {
  return PROGRAM_FAMILIES.find((f) => f.slug === slug);
}
