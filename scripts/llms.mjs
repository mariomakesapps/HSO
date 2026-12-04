/**
 * llms.txt and llms-full.txt, generated from the same catalogue as the pages.
 *
 * llms.txt (https://llmstxt.org) is a short Markdown map of the site for AI
 * assistants and AI search engines: what HSO is, how listings are checked, and
 * where the hub pages are. llms-full.txt is the whole indexable catalogue as
 * plain Markdown, one compact entry per program, so an assistant can answer
 * "what programs are there for X" from one file instead of crawling thousands of
 * pages. Both use absolute URLs and only list pages that are indexable, so they
 * never point an AI at a page Google is told to skip.
 */

const SITE = "https://highschoolopportunity.org";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const longDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
};

const CATEGORY_ORDER = ["Summer Program", "Internship", "Research", "Competition", "Scholarship", "Fellowship"];
const CATEGORY_PLURAL = {
  "Summer Program": "Summer programs",
  Internship: "Internships",
  Research: "Research programs",
  Competition: "Competitions",
  Scholarship: "Scholarships",
  Fellowship: "Fellowships and year-round programs",
};

const clean = (s) => String(s ?? "").replace(/\s+/g, " ").trim();

function grades(g) {
  const list = [...(g ?? [])].filter((n) => n >= 9 && n <= 12).sort((a, b) => a - b);
  if (!list.length) return "high school";
  return list.length === 1 ? `grade ${list[0]}` : `grades ${list[0]}-${list[list.length - 1]}`;
}

function cost(c, category) {
  if (category === "Competition") return c === "Paid" ? "entry fee" : "free to enter";
  if (c === "Free") return "free";
  if (c === "Stipend") return category === "Scholarship" ? "award" : "paid / stipend";
  return "tuition or fee";
}

function where(o) {
  if (o.format === "Online") return "online";
  const place = clean(o.location).replace(/,?\s*USA$/, "") || "nationwide";
  return o.format === "Hybrid" ? `${place} (or online)` : place;
}

function dates(o, today) {
  const parts = [];
  if (o.opensAt && o.opensAt >= today) parts.push(`opens ${longDate(o.opensAt)}`);
  if (o.deadline && o.deadline >= today) parts.push(`deadline ${longDate(o.deadline)}`);
  return parts.length ? parts.join(", ") : "next dates not posted yet";
}

/** One line of facts, for both files. */
function factLine(o, today) {
  return `${o.category.toLowerCase()}; ${grades(o.grades)}; ${cost(o.cost, o.category)}; ${where(o)}; ${dates(o, today)}`;
}

export function buildLlms(data) {
  const today = data.todayIso();
  const live = data.allOpportunities.filter((o) => data.isOpportunityIndexable(o));
  const byCategory = new Map(CATEGORY_ORDER.map((c) => [c, []]));
  for (const o of live) byCategory.get(o.category)?.push(o);
  for (const list of byCategory.values()) {
    list.sort((a, b) => (b.prestige ?? 0) - (a.prestige ?? 0) || a.title.localeCompare(b.title));
  }
  const free = live.filter((o) => o.cost !== "Paid").length;
  const dated = live.filter((o) => (o.deadline && o.deadline >= today) || (o.opensAt && o.opensAt >= today));
  const upcoming = live
    .filter((o) => o.deadline && o.deadline >= today)
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
    .slice(0, 25);
  const url = (p) => `${SITE}${p}`;
  const page = (o) => url(`/opportunities/${o.id}`);
  const counts = CATEGORY_ORDER.map((c) => `${byCategory.get(c).length} ${CATEGORY_PLURAL[c].toLowerCase()}`).join(", ");

  const about = [
    `HSO (High School Opportunity, ${SITE}) is a free, student-run directory of opportunities for U.S. high school students (grades 9-12). It lists ${live.length.toLocaleString("en-US")} programs: ${counts}. ${free.toLocaleString("en-US")} of them are free or pay students.`,
    "",
    "How listings are checked: every listing links to the program's official page, and its eligibility, cost, format and dates are taken from that page. Deadlines and opening dates are only shown when the official page states them with the year for the coming cycle; otherwise the listing says the next dates are not posted yet. Programs that end, pause or lose their official page are removed. Paid prestige-marketing programs without an institution behind them are not listed.",
    "",
    `Facts on HSO pages were current as of ${longDate(today)}. Always send students to the official program page linked from each listing before they apply.`,
  ];

  const fill = (text, category) => {
    const members = data.allOpportunities.filter((o) => o.category === category); // same counts as the category pages
    return text.replace(/\{n\}/g, String(members.length)).replace(/\{free\}/g, String(members.filter((o) => o.cost !== "Paid").length));
  };
  const hubs = [
    ...data.CATEGORY_SLUGS.map((s) => {
      const m = data.CATEGORY_META[s];
      return `- [${m.h1}](${url(`/categories/${s}`)}): ${clean(fill(m.description, m.category))}`;
    }),
    ...data.SUB_HUBS.map((h) => `- [${h.h1}](${url(data.subHubPath(h))})`),
    `- [Deadlines closing soon](${url("/deadlines")}): every program with an upcoming dated deadline, soonest first (${dated.length} programs with a posted date).`,
    `- [Remote and nationwide programs](${url("/remote")}): online programs and programs open to students in any state.`,
    `- [Programs in New York City](${url("/nyc-programs-for-high-school-students")})`,
    ...(data.stateHubs ? data.stateHubs().map((h) => `- [Programs in ${h.name}](${url(h.path)})`) : []),
  ];
  const guides = data.GUIDE_LINKS.map((g) => `- [${g.label}](${url(g.href)})`);
  const collections = data.curatedCollections.map((c) => `- [${clean(c.title)}](${url(`/collections/${c.id}`)}): ${clean(c.description)}`);

  const llms = [
    "# HSO — High School Opportunity",
    "",
    `> Free directory of ${live.length.toLocaleString("en-US")} internships, summer programs, research programs, competitions, scholarships and fellowships for U.S. high school students, each checked against its official page.`,
    "",
    ...about,
    "",
    "## Find programs",
    "",
    ...hubs,
    "",
    "## Guides",
    "",
    ...guides,
    "",
    "## Curated collections",
    "",
    ...collections,
    "",
    "## Deadlines coming up",
    "",
    ...upcoming.map((o) => `- [${clean(o.title)}](${page(o)}) (${clean(o.org)}): ${factLine(o, today)}`),
    "",
    "## About HSO",
    "",
    `- [About](${url("/about")}): who runs HSO and how listings are reviewed.`,
    `- [Submit a program](${url("/submit")}): suggest a program for the directory.`,
    `- [Contact and corrections](${url("/contact")}): report an outdated deadline or a broken link.`,
    `- [Donate and sponsor](${url("/donate")})`,
    "",
    "## Optional",
    "",
    `- [Full catalogue](${url("/llms-full.txt")}): every listed program in one Markdown file, with grades, cost, place, dates and a short description.`,
    `- [Sitemap](${url("/sitemap.xml")})`,
    "",
  ].join("\n");

  const full = [
    "# HSO — High School Opportunity: full catalogue",
    "",
    `> Every program listed on ${SITE}, grouped by type. Each entry gives the HSO page, the official program page, who it is for, cost, place and the next posted dates, then a short description taken from the official page.`,
    "",
    ...about,
    "",
    "Entry format: **Program** — organizer. Facts: type; grades; cost; place; dates. HSO page and official page links, then the description.",
    "",
    ...CATEGORY_ORDER.flatMap((c) => [
      `## ${CATEGORY_PLURAL[c]} (${byCategory.get(c).length})`,
      "",
      ...byCategory.get(c).flatMap((o) => [
        `### ${clean(o.title)} — ${clean(o.org)}`,
        "",
        `Facts: ${factLine(o, today)}.`,
        `HSO page: ${page(o)} | Official page: ${o.url}`,
        "",
        clean(o.blurb),
        "",
      ]),
    ]),
  ].join("\n");

  return { llms, full, listed: live.length };
}
