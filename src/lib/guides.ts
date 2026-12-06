import type { Opportunity } from "@/data/opportunities";

/**
 * HSO's guides: "best X for high school students" pages built from the checked
 * catalogue rather than hand-typed program facts.
 *
 * Each guide picks its programs from the live listings with a rule (select), ranks
 * them (see rankGuideMembers in pageMeta.ts) and shows only facts the listings carry,
 * which come from each program's official page. So a guide can never name a program
 * HSO has removed, quote last year's deadline, or disagree with the listing it links
 * to. The intro and "how to choose" text is general advice that holds for every
 * program in the guide; it names no program and states no figures.
 *
 * This file holds data only (no catalogue import), so the site's static link lists
 * can import it cheaply. Members, metadata and JSON-LD live in pageMeta.ts.
 */
/** The catalogue-derived part of a guide's top section, embedded in its prerendered HTML. */
export interface GuideTop {
  path: string;
  /** Latest change among the guide's programs (YYYY-MM-DD), if known. */
  updated?: string;
}

export interface Guide {
  slug: string;
  path: string;
  /** Short link text, used in footers, hub pages and llms.txt. */
  label: string;
  /** Plural, lower case, for sentences: "medical internships". */
  noun: string;
  h1: string;
  title: string;
  intro: string[];
  howToChoose: string[];
  select: (o: Opportunity) => boolean;
  /** How many ranked programs the guide shows. */
  limit: number;
  /** The hub page with every matching listing. */
  more: { href: string; label: string };
}

const has = (o: Opportunity, fields: string[]) => (o.fields ?? []).some((f) => fields.includes(f));
const text = (o: Opportunity) => `${o.title} ${o.blurb}`.toLowerCase();
const STEM_FIELDS = ["STEM", "Math", "Engineering", "Computer Science", "Biology", "Physics", "Chemistry", "Astronomy", "Data Science"];
const NYC_PLACE = /Manhattan|Brooklyn|Bronx|Queens|Staten Island|New York, New York/;

export const GUIDES: Guide[] = [
  {
    slug: "top-medical-internships",
    path: "/guides/top-medical-internships",
    label: "Best medical internships",
    noun: "medical internships",
    h1: "Best medical internships for high school students",
    title: "Best Medical Internships for High School Students {year} | HSO",
    intro: [
      "Medical internships for high school students are usually research placements in a hospital, medical school or government lab, sometimes with shadowing or career sessions alongside. Hands-on patient care is rare at this age, so the strongest programs put you on a real research project with a mentor.",
      "The programs below are the most established medical internships and research programs on HSO, with free and paid ones first. Every fact comes from the program's official page, and each name links to its full HSO listing.",
    ],
    howToChoose: [
      "Check location and eligibility first. Many hospital programs only take students from their own city, county or partner schools, and most set a minimum age of 16.",
      "Prefer programs that pair you with a mentor on a defined project; that is what you will be able to write about in a college application.",
      "Plan for winter deadlines. Summer medical programs commonly close between December and March, and many ask for a teacher recommendation and a short essay.",
    ],
    select: (o) =>
      (o.category === "Internship" || o.category === "Research") &&
      (has(o, ["Medicine", "Health", "Healthcare"]) || /\b(medical|hospital|clinical|medicine|biomedical)\b/.test(text(o))),
    limit: 15,
    more: { href: "/categories/internships/medical", label: "All medical internships" },
  },
  {
    slug: "top-research-competitions",
    path: "/guides/top-research-competitions",
    label: "Best research competitions",
    noun: "research competitions",
    h1: "Best research competitions for high school students",
    title: "Best Research Competitions for High Schoolers {year} | HSO",
    intro: [
      "Research competitions judge a project you designed and carried out: science and engineering fairs, research talent searches and symposia where you present a paper or poster. They reward months of work, so they suit students already doing research in a lab, a class or on their own.",
      "These are the most established research competitions on HSO. Each listing links to the official page for the rules, and the dates shown are only the ones that page has posted for the coming cycle.",
    ],
    howToChoose: [
      "Start with the fair or symposium that feeds into the national round where you live. Many national competitions only take students who placed at an affiliated regional or state event.",
      "Match the competition to your project's stage. A finished paper suits a talent search; a project still in progress suits a regional fair with feedback from judges.",
      "Read the rules early. Projects with human subjects, animals or hazardous materials often need approval before you start, not just before you submit.",
    ],
    select: (o) =>
      o.category === "Competition" &&
      (has(o, ["Research"]) || /\b(science fair|research|science and engineering fair|symposium|talent search)\b/.test(text(o))),
    limit: 15,
    more: { href: "/categories/competitions/research", label: "All research competitions" },
  },
  {
    slug: "top-business-summer-programs",
    path: "/guides/top-business-summer-programs",
    label: "Best business summer programs",
    noun: "business summer programs",
    h1: "Best business summer programs for high school students",
    title: "Best Business Summer Programs for High Schoolers {year} | HSO",
    intro: [
      "Business summer programs for high school students range from pre-college courses at business schools to entrepreneurship programs where you build and pitch a venture. Most run one to four weeks, and some offer college credit.",
      "These are the most established business summer programs on HSO, with free and scholarship-funded options first. Costs, grades and dates come from each program's official page.",
    ],
    howToChoose: [
      "Decide what you want out of the summer: a feel for a business major, a startup you actually build, or college credit. The program format usually follows from that.",
      "Look past the university name at the work you will do. A program with a real project or pitch gives you more to show than a lecture series.",
      "Ask about financial aid. Several business programs charge tuition but offer need-based aid, and their aid deadlines can come earlier than the regular one.",
    ],
    select: (o) => o.category === "Summer Program" && has(o, ["Business", "Entrepreneurship", "Finance", "Economics"]),
    limit: 15,
    more: { href: "/categories/summer-programs/business", label: "All business summer programs" },
  },
  {
    slug: "high-school-law-internships",
    path: "/guides/high-school-law-internships",
    label: "High school law internships",
    noun: "law internships and programs",
    h1: "Law internships and programs for high school students",
    title: "Law Internships for High School Students {year} | HSO",
    intro: [
      "Law internships for high school students are rare, and most are run by courts, prosecutors' offices, bar associations and law schools. Alongside them are pre-law summer programs and law institutes where you study cases, hear from lawyers and argue a mock trial.",
      "These are the law internships and programs HSO lists, ranked with paid and free ones first. Each links to its HSO listing and official page.",
    ],
    howToChoose: [
      "Look local first. Court, district attorney and bar association programs usually take students from their own city or county.",
      "If no internship is open to you, a law institute or pre-law summer program gives you the same exposure to legal reasoning, and mock trial is the activity closest to the work.",
      "Expect an application with a short essay and a recommendation. Some government offices also require a background check or a minimum age.",
    ],
    select: (o) =>
      ["Internship", "Summer Program", "Fellowship", "Research"].includes(o.category) &&
      (has(o, ["Law"]) || /\b(law|legal|attorney|judicial|court|pre-law|paralegal)\b/i.test(o.title)),
    limit: 15,
    more: { href: "/categories/internships", label: "All internships" },
  },
  {
    slug: "best-free-summer-programs",
    path: "/guides/best-free-summer-programs",
    label: "Best free summer programs",
    noun: "free summer programs",
    h1: "Best free summer programs for high school students",
    title: "Best Free Summer Programs for High Schoolers {year} | HSO",
    intro: [
      "Free summer programs cover tuition, and often housing, meals and travel, so cost does not have to stop a student from going. Some go further and pay a stipend, and several of the most selective summer programs are free.",
      "These are the most established free summer programs on HSO, including ones that pay a stipend. Each listing shows what is covered and who can apply, from the program's official page.",
    ],
    howToChoose: [
      "Apply broadly. Free programs get many more applicants than seats, so even strong students apply to several.",
      "Start in the fall. The most competitive free programs close in December, January and February and need teacher recommendations.",
      "Check what 'free' covers. Some programs pay for everything including travel; others cover tuition only, or are free only for students in a particular state or school district.",
    ],
    select: (o) => o.category === "Summer Program" && (o.cost === "Free" || o.cost === "Stipend"),
    limit: 15,
    more: { href: "/categories/summer-programs/free", label: "All free summer programs" },
  },
  {
    slug: "best-stem-competitions",
    path: "/guides/best-stem-competitions",
    label: "Best STEM competitions",
    noun: "STEM competitions",
    h1: "Best STEM competitions for high school students",
    title: "Best STEM Competitions for High Schoolers {year} | HSO",
    intro: [
      "STEM competitions for high school students include math and science olympiads, engineering and robotics challenges, computing contests and science fairs. Some are a single exam; others are team builds that last a whole season.",
      "These are the most established STEM competitions on HSO, with free-to-enter ones first. Each name links to its HSO listing with the format, grades and next posted date.",
    ],
    howToChoose: [
      "Begin with contests your school already registers for, then add one that matches a subject or project you are deep in.",
      "Check the ladder. Many olympiads start with a qualifying exam, so the first-round date is the one that matters.",
      "Team competitions need a coach and a club; if your school has none, look for online contests that take individual entries.",
    ],
    select: (o) => o.category === "Competition" && has(o, STEM_FIELDS),
    limit: 15,
    more: { href: "/categories/competitions/stem", label: "All STEM competitions" },
  },
  {
    slug: "best-scholarships-for-seniors",
    path: "/guides/best-scholarships-for-seniors",
    label: "Best scholarships for seniors",
    noun: "scholarships for high school seniors",
    h1: "Best scholarships for high school seniors",
    title: "Best Scholarships for High School Seniors {year} | HSO",
    intro: [
      "Most scholarships for high school students are for seniors heading to college: national merit and leadership awards, need-based programs, awards for a field of study, and state scholarships for students who stay in-state.",
      "These are the most established scholarships for seniors on HSO. Each listing links to the official page for the award, eligibility and the deadline when it is posted.",
    ],
    howToChoose: [
      "Make a list in September. Deadlines run from early fall of senior year to spring, and the biggest national awards close first.",
      "Ask your counselor which awards need a school nomination; you cannot apply to those on your own.",
      "Do not skip smaller and state awards. They get fewer applicants than national ones and often stack with college aid.",
    ],
    select: (o) => o.category === "Scholarship" && (o.grades ?? []).includes(12),
    limit: 15,
    more: { href: "/categories/scholarships/seniors", label: "All scholarships for seniors" },
  },
  {
    slug: "best-nyc-programs",
    path: "/guides/best-nyc-programs",
    label: "Best NYC programs",
    noun: "programs in New York City",
    h1: "Best programs for high school students in New York City",
    title: "Best NYC Programs for High School Students {year} | HSO",
    intro: [
      "New York City has a wide range of programs for high school students: museum teen councils, hospital and lab placements, library internships, university programs and city youth jobs, many of them free or paid.",
      "These are the most established New York City programs on HSO, with free and paid ones first. Every listing links to the program's official page.",
    ],
    howToChoose: [
      "Look for programs that pay. Museum teen councils, library programs and city youth jobs often pay a stipend or wage.",
      "Watch two deadline seasons: the fall for school-year programs and January to March for summer ones.",
      "Check who is eligible. City programs are usually for New York City residents or students at city schools; university programs may be open to anyone who can travel there.",
    ],
    select: (o) => NYC_PLACE.test(o.location),
    limit: 15,
    more: { href: "/nyc-programs-for-high-school-students", label: "All New York City programs" },
  },
];

/**
 * The year a guide is for: the coming summer's year, switching in August, when
 * the next cycle's programs start posting. Titles carry it as "{year}".
 */
export function guideYear(today: string): number {
  const y = Number(today.slice(0, 4));
  return Number(today.slice(5, 7)) >= 8 ? y + 1 : y;
}

export function findGuide(slug: string | undefined): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
