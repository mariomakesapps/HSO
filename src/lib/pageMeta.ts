import { allOpportunities, type Opportunity } from "@/data/opportunities";
import { CATEGORY_META, CATEGORY_SLUGS, categoryCrumbName, type CategorySlug } from "@/lib/categories";
import { NYC_META, NYC_PATH, isBulkDirectoryImport, nycFeatured } from "@/lib/nyc";
import { GUIDES, guideYear, type Guide } from "@/lib/guides";
import { stateHubs, stateListings, type StateHub } from "@/lib/states";
import { REMOTE_META, REMOTE_PATH, remoteOpportunities } from "@/lib/remote";
import { PAGE_SEO, REVIEWED_TITLES } from "@/data/listingSeoOverrides";
import { DEADLINES_META, DEADLINES_PATH, deadlineBuckets } from "@/lib/deadlines";
import { descriptionKey, listingDescription, listingTitle, orgShortName, todayIso } from "@/lib/listingSeo";
import { listingPageFaqs } from "@/lib/listingContent";
import { latestLastModified, listingLastModified } from "@/data/listingDates";
import { curatedCollections, type CuratedCollection } from "@/data/curatedCollections";
import { SUB_HUBS, subHubPath, type SubHub } from "@/lib/subHubs";
import { academicCycle, hubFaqs, hubStats, type HubStats } from "@/lib/hubStats";
import { PROGRAM_FAMILIES, PROGRAMS_PATH, programFamilyPath, type ProgramFamily } from "@/lib/programFamilies";
import { CHAPTER_DETAILS } from "@/data/chapterDetails.generated";
import { DEFAULT_OG_IMAGE, SITE_URL, STATIC_PAGE_META, type PageMeta } from "@/lib/staticPageMeta";

// The fixed pages' metadata lives in staticPageMeta.ts (no catalogue import); re-exported here.
export { SITE_URL, DEFAULT_OG_IMAGE, STATIC_PAGE_META, DONATE_FAQS, type PageMeta } from "@/lib/staticPageMeta";

/** Google truncates descriptions around 160 chars; keep them under that. */
function clampDescription(raw: string, limit = 158): string {
  return raw.length > limit ? `${raw.slice(0, limit - 3)}…` : raw;
}

/**
 * Listings named in a page's ItemList structured data: only indexable ones. A
 * list item tells Google the listing matters on this page; a noindexed listing
 * should not get that signal (the visible lists still show every listing).
 */
const listed = (list: Opportunity[]) => list.filter((o) => isOpportunityIndexable(o));

/** Google shows about 60 characters of a title; longer ones are cut off mid-phrase. */
export const TITLE_LIMIT = 60;
export const DESCRIPTION_RANGE = [140, 160] as const;

/** The first title that fits, else the last (shortest) candidate. */
export function fitTitle(candidates: string[]): string {
  return candidates.find((t) => t.length <= TITLE_LIMIT) ?? candidates[candidates.length - 1];
}

/** "X for High School Students" -> "X for High Schoolers", the shorter wording of the same phrase. */
const schoolers = (s: string) => s.replace(/ for High School Students\b/, " for High Schoolers");

/**
 * Title candidates for a hub page, longest first: the full name with the school
 * year, the shorter "High Schoolers" wording, then without the year, then
 * without the " | HSO" suffix (the site name shows above the title in results).
 */
export function hubTitle(name: string, cycle: string): string {
  return fitTitle([
    `${name} (${cycle}) | HSO`,
    `${schoolers(name)} (${cycle}) | HSO`,
    `${name} | HSO`,
    `${schoolers(name)} | HSO`,
    name,
    schoolers(name),
  ]);
}

/**
 * A meta description built from whole sentences: the first is always used, each
 * later one only if it still fits under 160 characters. Nothing is cut off
 * mid-word with an ellipsis.
 */
export function fitDescription(sentences: (string | string[])[]): string {
  const [first, ...rest] = sentences;
  let out = Array.isArray(first) ? first.find((s) => s.length <= DESCRIPTION_RANGE[1]) ?? first[first.length - 1] : first;
  for (const slot of rest) {
    // A slot may offer shorter wordings of the same sentence; the first that fits is used.
    const options = (Array.isArray(slot) ? slot : [slot]).filter(Boolean);
    const fits = options.find((s) => `${out} ${s}`.length <= DESCRIPTION_RANGE[1]);
    if (fits) out = `${out} ${fits}`;
  }
  return out.length <= DESCRIPTION_RANGE[1] ? out : clampDescription(out);
}

/** "Most deadlines fall in March and January." from a hub's busiest months, if it has dated listings. */
function monthsSentence(stats: HubStats): string {
  const [a, b] = stats.topMonths;
  if (!a) return "";
  return b ? `Most deadlines fall in ${a} and ${b}.` : `Most deadlines fall in ${a}.`;
}

/**
 * Indexing gate for opportunity pages: every listing is indexable unless it is
 * broken for a visitor: missing core fields, no working official link, flagged
 * for manual review, or a bulk directory import with no page of its own.
 *
 * This is the one indexing rule: the robots tag, the sitemap, related listings,
 * sub-hubs and the hub link lists all use it, so they always agree.
 */
const indexableCache = new WeakMap<Opportunity, boolean>();
export function isOpportunityIndexable(opp: Opportunity): boolean {
  // Called for every listing by guides, hubs and related lists on each page, so
  // the answer is kept per record (catalogue records are never mutated).
  let known = indexableCache.get(opp);
  if (known === undefined) {
    known = passesBaseIndexChecks(opp);
    indexableCache.set(opp, known);
  }
  return known;
}

/** The indexing checks: U.S. row, core fields, working link, not under review. */
function passesBaseIndexChecks(opp: Opportunity): boolean {
  const hasCoreFields = !!(opp.title && opp.org && opp.location && opp.blurb);
  const linkOk =
    !!opp.url && opp.url.startsWith("http") && opp.url !== "#" && opp.link_quality !== "broken";
  return hasCoreFields && linkOk && opp.requiresReview !== true && !isBulkDirectoryImport(opp);
}

export function opportunityPath(id: string): string {
  return `/opportunities/${id}`;
}

/**
 * Programme names repeat across the catalogue: seven listings are called "High
 * School Internship Program" and three are called "Teen Council". Titled by name
 * alone they become duplicate <title>s, which is one of the few things Search
 * Console flags outright and which makes the results page useless to a reader
 * who cannot tell the Cleveland Clinic one from the Scripps one.
 *
 * Computed once from the catalogue rather than hand-maintained, so a new listing
 * that collides is disambiguated automatically.
 */
const DUPLICATE_TITLES: ReadonlySet<string> = (() => {
  const seen = new Map<string, number>();
  for (const o of allOpportunities) seen.set(o.title, (seen.get(o.title) ?? 0) + 1);
  return new Set([...seen.entries()].filter(([, n]) => n > 1).map(([t]) => t));
})();

/** October 2026 review: reviewed title tags and descriptions override the generated ones. */
function withPageSeo(meta: PageMeta): PageMeta {
  const o = PAGE_SEO[meta.path];
  if (!o) return meta;
  const title = o[0] ?? meta.title;
  // A reviewed title that runs past what Google shows loses the " | HSO" suffix
  // (the site name already shows above the title in results), never its words.
  return {
    ...meta,
    title: fitTitle([title, title.replace(/ \| HSO$/, "")]),
    description: o[1] ?? meta.description,
  };
}

/**
 * Listings whose generated description would match another listing's (state
 * chapters sharing a blurb, or blurbs that only differ after the cut).
 *
 * Only listings that open with the same facts sentence can share a snippet, so
 * full snippets are built only within this listing's group, not for the whole
 * catalogue on every page view. Groups are worked out once per day, since
 * descriptions depend on the date.
 */
let groupsDay = "";
let groups = new Map<string, Opportunity[]>();
const collides = new Map<string, boolean>();
function descriptionCollides(opp: Opportunity, today: string): boolean {
  if (groupsDay !== today) {
    groups = new Map();
    for (const o of allOpportunities) {
      const k = descriptionKey(o);
      const g = groups.get(k);
      if (g) g.push(o);
      else groups.set(k, [o]);
    }
    collides.clear();
    groupsDay = today;
  }
  const cached = collides.get(opp.id);
  if (cached !== undefined) return cached;
  const group = groups.get(descriptionKey(opp)) ?? [];
  const mine = listingDescription(opp, today);
  const result = group.some((o) => o !== opp && listingDescription(o, today) === mine);
  collides.set(opp.id, result);
  return result;
}

/** Sentences of a paragraph, not split after abbreviations such as "St.", "D.C." or "p.m.". */
function sentencesOf(text: string): string[] {
  const out: string[] = [];
  let start = 0;
  const re = /[.!?](?=\s+[A-Z0-9"“])/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const before = text.slice(Math.max(0, m.index - 4), m.index + 1);
    if (/(\bSt|\bMt|\bDr|D\.C|U\.S|a\.m|p\.m|\bNo)\.$/.test(before)) continue;
    out.push(text.slice(start, m.index + 1).trim());
    start = m.index + 1;
  }
  const rest = text.slice(start).trim();
  if (rest) out.push(rest);
  return out;
}

/**
 * A state chapter's snippet, from its own verified detail (chapterDetails.generated.ts)
 * instead of the national blurb every chapter shares: its dates, host and place first.
 * Undefined for listings without chapter detail.
 */
function chapterDescription(opp: Opportunity): string | undefined {
  const detail = CHAPTER_DETAILS[opp.id];
  if (!detail) return undefined;
  const sentences = sentencesOf(detail.body.join(" "));
  let first = sentences[0];
  if (!first || first.length > DESCRIPTION_RANGE[1]) return undefined;
  if (!first.toLowerCase().includes(opp.title.toLowerCase())) {
    const named = `${opp.title}: ${first}`;
    if (named.length <= DESCRIPTION_RANGE[1]) first = named;
  }
  return fitDescription([
    first,
    ...sentences.slice(1, 3),
    ["Who can apply, cost, how to apply and the official link.", "Who can apply, cost and how to apply.", "Cost and how to apply."],
  ]);
}

export function opportunityMeta(opp: Opportunity): PageMeta {
  const url = `${SITE_URL}${opportunityPath(opp.id)}`;
  const today = todayIso();
  const lastChecked = listingLastModified(opp.id);
  const faqs = opportunityFaqs(opp);

  return {
    // The newest reviewed title supplies the programme name; the org, year and the
    // next date come from the listing's live data (listingSeo.ts), so titles never
    // show a stale cycle and always say who runs the programme. Reviewed
    // descriptions carried frozen dates, so the snippet is the live facts-first
    // template instead.
    title: listingTitle(opp, {
      reviewedTitle: REVIEWED_TITLES[opp.id],
      today,
      forceOrg: DUPLICATE_TITLES.has(opp.title),
    }),
    // Listings that share a blurb would share a snippet: lead with their own name.
    // A snippet that would duplicate another listing's leads with its own name.
    description: chapterDescription(opp) ?? listingDescription(
      opp,
      today,
      descriptionCollides(opp, today)
        ? `${opp.title}, ${opp.org}`.length <= 70 ? `${opp.title}, ${opp.org}` : `${opp.title} (${orgShortName(opp.org)})`
        : undefined,
    ),
    path: opportunityPath(opp.id),
    noindex: !isOpportunityIndexable(opp),
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "EducationalOccupationalProgram",
        name: opp.title,
        description: opp.blurb,
        url,
        // The official page is the program's, not the organisation's home page, so it
        // is the program's sameAs (and the offer's url), not the provider's url.
        provider: { "@type": "Organization", name: opp.org },
        ...(opp.url?.startsWith("http") ? { sameAs: opp.url } : {}),
        // schema.org's own wording for the mode: "online", "onsite" or "blended".
        educationalProgramMode: opp.format === "Online" ? "online" : opp.format === "Hybrid" ? "blended" : "onsite",
        // The kind of program; occupationalCategory is for occupation codes (O*NET).
        programType: opp.category,
        audience: {
          "@type": "EducationalAudience",
          educationalRole: "student",
          audienceType: `High school students, grades ${[...opp.grades].sort((a, b) => a - b).join(", ")}`,
        },
        ...(opp.format !== "Online" && opp.location ? { location: programPlace(opp.location) } : {}),
        isAccessibleForFree: opp.cost !== "Paid",
        // A price only where the catalogue knows it: free and stipend listings cost
        // nothing to take part in. Paid listings carry no amount, so no Offer.
        ...(opp.cost !== "Paid" && opp.url?.startsWith("http")
          ? { offers: { "@type": "Offer", price: 0, priceCurrency: "USD", url: opp.url, category: opp.cost === "Stipend" ? "Free, pays a stipend" : "Free" } }
          : {}),
        inLanguage: "en-US",
        ...(opp.opensAt ? { applicationStartDate: opp.opensAt } : {}),
        ...(opp.deadline ? { applicationDeadline: opp.deadline } : {}),
        ...(lastChecked ? { dateModified: lastChecked } : {}),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          // Names match the visible breadcrumb ("Home / Summer programs for high school students / …").
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: categoryNameForCategory(opp.category),
            item: categoryUrlForCategory(opp.category),
          },
          { "@type": "ListItem", position: 3, name: opp.title, item: url },
        ],
      },
      // FAQ schema for exactly the questions the page shows (listingPageFaqs).
      ...(faqs.length
        ? [
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };
}

/**
 * The FAQ a listing page shows: its verified long-form FAQ first, then questions
 * answered from its own fields, 3 to 5 in all (listingContent.ts). Each answer
 * names the program and carries its own dates, cost, grades and place.
 */
export function opportunityFaqs(opp: Opportunity) {
  return listingPageFaqs(opp, todayIso());
}

/** A listing's location as a schema.org Place, with a postal address when it names a city and state. */
function programPlace(location: string): Record<string, unknown> {
  const parts = location.split(",").map((p) => p.trim()).filter(Boolean);
  if (parts.length === 3 && parts[2] === "USA")
    return {
      "@type": "Place",
      name: location,
      address: { "@type": "PostalAddress", addressLocality: parts[0], addressRegion: parts[1], addressCountry: "US" },
    };
  return { "@type": "Place", name: location };
}

/**
 * Breadcrumbs used to point every level-2 crumb at the homepage, which told
 * Google the category step carried no distinct destination. Point it at the
 * real category page so the crumb passes internal link equity.
 */
/** The category's name as the visible breadcrumb shows it: "Summer programs". */
export { categoryCrumbName };

function categoryNameForCategory(category: Opportunity["category"]): string {
  const slug = CATEGORY_SLUGS.find((s) => CATEGORY_META[s].category === category);
  return slug ? categoryCrumbName(slug) : category;
}

function categoryUrlForCategory(category: Opportunity["category"]): string {
  const slug = CATEGORY_SLUGS.find((s) => CATEGORY_META[s].category === category);
  return slug ? `${SITE_URL}/categories/${slug}` : `${SITE_URL}/`;
}

/**
 * Category descriptions carry {n} and {free} rather than a hard-coded count.
 *
 * A number in a meta description is the thing that earns the click on a listing
 * page, but a number typed into a string goes stale the moment the catalogue
 * changes. These are filled from the live list at build time instead, so the
 * snippet Google shows always matches what is actually on the page.
 */
function fillCounts(template: string, total: number, free: number): string {
  return template
    .replace(/\{n\}/g, String(total))
    .replace(/\{free\}/g, String(free));
}

function categoryMetaBase(slug: CategorySlug): PageMeta {
  const meta = CATEGORY_META[slug];
  const url = `${SITE_URL}/categories/${slug}`;
  const list = allOpportunities.filter((o) => o.category === meta.category);
  const freeCount = list.filter((o) => o.cost === "Free" || o.cost === "Stipend").length;
  const description = fillCounts(meta.description, list.length, freeCount);

  return {
    title: meta.title,
    description,
    path: `/categories/${slug}`,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: meta.h1,
        description,
        url,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: list.length,
          itemListElement: listed(list).slice(0, 20).map((o, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}${opportunityPath(o.id)}`,
            name: o.title,
          })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: meta.h1, item: url },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: meta.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

/**
 * The deadline tracker. Like /remote this is a cross-cutting view, not a Category.
 *
 * The ItemList is a build-time snapshot of what was closing when the site was
 * built; the page recomputes on load. Rebuilding refreshes both.
 */
function deadlinesMetaBase(): PageMeta {
  const url = `${SITE_URL}${DEADLINES_PATH}`;
  const closing = deadlineBuckets().flatMap((b) => (b.id === "opening-soon" ? [] : b.items));

  return {
    title: DEADLINES_META.title,
    description: DEADLINES_META.description,
    path: DEADLINES_PATH,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: DEADLINES_META.h1,
        description: DEADLINES_META.description,
        url,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: closing.length,
          itemListElement: listed(closing).slice(0, 25).map((o, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}${opportunityPath(o.id)}`,
            name: o.title,
          })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: DEADLINES_META.h1, item: url },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: DEADLINES_META.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

/**
 * The cross-category remote / nationwide view. Not a Category — see lib/remote.ts.
 */
function remoteMetaBase(): PageMeta {
  const url = `${SITE_URL}${REMOTE_PATH}`;
  const list = remoteOpportunities();

  return {
    title: REMOTE_META.title,
    description: REMOTE_META.description,
    path: REMOTE_PATH,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: REMOTE_META.h1,
        description: REMOTE_META.description,
        url,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: list.length,
          itemListElement: listed(list).slice(0, 20).map((o, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}${opportunityPath(o.id)}`,
            name: o.title,
          })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: REMOTE_META.h1, item: url },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: REMOTE_META.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}


/** Every URL the prerenderer and sitemap generator should emit. */
/**
 * The New York hub. Like /remote and /deadlines this is a cross-cutting view
 * rather than a Category: every New York program in one place.
 */
function nycMetaBase(): PageMeta {
  const url = `${SITE_URL}${NYC_PATH}`;
  const featured = nycFeatured();

  return {
    title: NYC_META.title,
    description: NYC_META.description,
    path: NYC_PATH,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: NYC_META.h1,
        description: NYC_META.description,
        url,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: featured.length,
          itemListElement: listed(featured).slice(0, 20).map((o, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}${opportunityPath(o.id)}`,
            name: o.title,
          })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: NYC_META.h1, item: url },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: NYC_META.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

/**
 * Last real change to each static page: the git date its page source (or, for
 * collections, the curated list) last changed on main. Update the date when the
 * page's content changes; the homepage takes the catalogue's latest change.
 */
const STATIC_LASTMOD: Record<string, string> = {
  "/about": "2026-12-09",
  "/contact": "2026-08-25",
  "/privacy": "2026-11-01",
  "/terms": "2026-11-01",
  "/submit": "2026-07-20",
  "/volunteer": "2026-09-21",
  "/donate": "2026-11-15",
  "/collections": "2026-08-26",
};

const idsOf = (list: Opportunity[]) => list.map((o) => o.id);

/** Listings in a curated collection that are live in the catalogue, in the collection's order. */
export function collectionMembers(c: CuratedCollection): Opportunity[] {
  const byId = new Map(allOpportunities.map((o) => [o.id, o]));
  return c.opportunityIds.map((id) => byId.get(id)).filter((o): o is Opportunity => !!o);
}

/** Metadata for a curated collection page (/collections/:id), shared by the app and the prerender. */
const CATEGORY_NOUN: Record<Opportunity["category"], [string, string]> = {
  "Summer Program": ["summer program", "summer programs"],
  Internship: ["internship", "internships"],
  Scholarship: ["scholarship", "scholarships"],
  Research: ["research program", "research programs"],
  Competition: ["competition", "competitions"],
  Fellowship: ["fellowship", "fellowships"],
  Volunteer: ["volunteer program", "volunteer programs"],
};

/** "Includes 7 summer programs, 3 research programs and 2 internships." from a collection's members. */
function collectionMix(members: Opportunity[]): string[] {
  const counts = new Map<Opportunity["category"], number>();
  for (const o of members) counts.set(o.category, (counts.get(o.category) ?? 0) + 1);
  if (counts.size < 2) return [];
  const parts = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([cat, n]) => `${n} ${CATEGORY_NOUN[cat]?.[n === 1 ? 0 : 1] ?? cat}`);
  return [
    `Includes ${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}.`,
    // Shorter: the two largest kinds only.
    parts.length > 2 ? `Mostly ${parts[0]} and ${parts[1]}.` : "",
  ].filter(Boolean);
}

/** "7 are free and 5 pay a stipend." from a collection's members' cost field. */
function collectionCosts(members: Opportunity[]): string {
  const free = members.filter((o) => o.cost === "Free").length;
  const stipend = members.filter((o) => o.cost === "Stipend").length;
  const paid = members.filter((o) => o.cost === "Paid").length;
  const parts = [
    free ? `${free} ${free === 1 ? "is" : "are"} free` : "",
    stipend ? `${stipend} ${stipend === 1 ? "pays" : "pay"} a stipend or award` : "",
    paid ? `${paid} ${paid === 1 ? "charges" : "charge"} tuition or a fee` : "",
  ].filter(Boolean);
  if (!parts.length) return "";
  return `${parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : parts[0]}.`.replace(/^./, (c) => c.toUpperCase());
}

export function collectionMeta(c: CuratedCollection): PageMeta {
  const members = collectionMembers(c);
  const url = `${SITE_URL}/collections/${c.id}`;
  return {
    title: fitTitle([`${c.title} for High Schoolers | HSO`, `${c.title} | HSO`, c.title]),
    description: fitDescription([
      c.description,
      [`${members.length} programs with deadlines and official links.`, `${members.length} programs with official links.`, `${members.length} programs.`],
      collectionMix(members),
      collectionCosts(members),
    ]),
    path: `/collections/${c.id}`,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: c.title,
        description: c.description,
        url,
        numberOfItems: listed(members).length,
        itemListElement: listed(members).map((o, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: o.title,
          url: `${SITE_URL}${opportunityPath(o.id)}`,
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Collections", item: `${SITE_URL}/collections` },
          { "@type": "ListItem", position: 3, name: c.title, item: url },
        ],
      },
    ],
  };
}

/** Indexable listings on a sub-hub page, in catalogue order. */
export function subHubMembers(hub: SubHub): Opportunity[] {
  return allOpportunities.filter((o) => hub.match(o) && isOpportunityIndexable(o));
}

/** Metadata for a subject sub-hub (/categories/:parent/:sub), shared by the app and the prerender. */
export function subHubMeta(hub: SubHub): PageMeta {
  const members = subHubMembers(hub);
  const stats = hubStats(members);
  const parent = CATEGORY_META[hub.parent];
  const path = subHubPath(hub);
  const url = `${SITE_URL}${path}`;
  const cycle = academicCycle(todayIso());
  const counts = [
    // "224 free summer programs ..., 224 free" says nothing; scholarships are awards, not costs.
    hub.parent === "scholarships" || stats.free === stats.total ? "" : `${stats.free} free`,
    hub.parent === "scholarships" || !stats.stipend ? "" : `${stats.stipend} paying a stipend`,
    stats.online ? `${stats.online} online` : "",
  ].filter(Boolean);
  const lead = `${stats.total} ${hub.label}${/high school/i.test(hub.label) ? "" : " for high school students"}`;
  return {
    title: hubTitle(hub.name, cycle),
    description: fitDescription([
      counts.length ? `${lead}: ${counts.join(", ")}.` : `${lead}.`,
      "Deadlines, eligibility and official links, checked by HSO.",
      monthsSentence(stats),
      stats.grade9 && stats.grade9 < stats.total ? `${stats.grade9} take 9th graders.` : "",
    ]),
    path,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: hub.h1,
        url,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: members.length,
          itemListElement: listed(members).slice(0, 50).map((o, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: o.title,
            url: `${SITE_URL}${opportunityPath(o.id)}`,
          })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: parent.h1, item: `${SITE_URL}/categories/${hub.parent}` },
          { "@type": "ListItem", position: 3, name: hub.h1, item: url },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: hubFaqs(hub.label, stats).map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

export function allRoutes(): PageMeta[] {
  const catalogueLatest = latestLastModified(idsOf(allOpportunities));
  return [
    ...Object.values(STATIC_PAGE_META).map((m) => ({
      ...m,
      lastmod: m.path === "/" ? catalogueLatest : STATIC_LASTMOD[m.path],
    })),
    ...GUIDES.map((g) => ({ ...guideMeta(g), lastmod: latestLastModified(idsOf(guideMembers(g))) })),
    { ...statesIndexMeta(), lastmod: latestLastModified(idsOf(stateHubs().flatMap((h) => stateMembers(h)))) },
    { ...programsIndexMeta(), lastmod: latestLastModified(idsOf(PROGRAM_FAMILIES.flatMap((f) => programFamilyMembers(f)))) },
    ...PROGRAM_FAMILIES.map((f) => ({ ...programFamilyMeta(f), lastmod: latestLastModified(idsOf(programFamilyMembers(f))) })),
    ...stateHubs().map((h) => ({ ...stateMeta(h), lastmod: latestLastModified(idsOf(stateMembers(h))) })),
    { ...remoteMeta(), lastmod: latestLastModified(idsOf(remoteOpportunities())) },
    { ...deadlinesMeta(), lastmod: latestLastModified(idsOf(allOpportunities.filter((o) => o.deadline || o.opensAt))) },
    { ...nycMeta(), lastmod: latestLastModified(idsOf(allOpportunities.filter((o) => /New York, New York/.test(o.location)))) },
    ...CATEGORY_SLUGS.map((slug) => ({
      ...categoryMeta(slug),
      lastmod: latestLastModified(idsOf(allOpportunities.filter((o) => o.category === CATEGORY_META[slug].category))),
    })),
    ...SUB_HUBS.map((hub) => ({ ...subHubMeta(hub), lastmod: latestLastModified(idsOf(subHubMembers(hub))) })),
    // A collection page changes when its list changes or a listing on it does.
    ...curatedCollections.map((c) => {
      const latest = latestLastModified(c.opportunityIds) ?? "";
      return { ...collectionMeta(c), lastmod: latest > STATIC_LASTMOD["/collections"] ? latest : STATIC_LASTMOD["/collections"] };
    }),
    ...allOpportunities.map((opp) => ({ ...opportunityMeta(opp), lastmod: listingLastModified(opp.id) })),
  ];
}

export const categoryMeta = (slug: CategorySlug): PageMeta => withPageSeo(categoryMetaBase(slug));
export const deadlinesMeta = (): PageMeta => withPageSeo(deadlinesMetaBase());
export const remoteMeta = (): PageMeta => withPageSeo(remoteMetaBase());
export const nycMeta = (): PageMeta => withPageSeo(nycMetaBase());

/**
 * A guide's ranked programs: indexable listings that match its rule, most
 * established first (HSO's editorial tier), then the ones that are free or pay
 * students, then the ones with an upcoming posted date, then by name. The same
 * order everywhere: the guide page, its JSON-LD and the listings' back-links.
 */
const guideCache = new Map<string, Opportunity[]>();
export function guideMembers(g: Guide): Opportunity[] {
  const cached = guideCache.get(g.slug);
  if (cached) return cached;
  const today = todayIso();
  const score = (o: Opportunity) =>
    (o.prestige ?? 0) * 10 +
    (o.cost === "Free" || o.cost === "Stipend" ? 3 : 0) +
    ((o.deadline && o.deadline >= today) || (o.opensAt && o.opensAt >= today) ? 2 : 0) +
    (o.link_precision === "exact_program_page" || o.link_quality === "exact_program" ? 1 : 0);
  // One program per organiser and per name, so a guide is not ten state chapters
  // of the same competition: the best-ranked one stands in for the rest.
  const key = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const seenOrg = new Set<string>();
  const seenTitle = new Set<string>();
  const list: Opportunity[] = [];
  for (const o of allOpportunities
    .filter((x) => isOpportunityIndexable(x) && g.select(x))
    .sort((a, b) => score(b) - score(a) || a.title.localeCompare(b.title))) {
    if (seenOrg.has(key(o.org)) || seenTitle.has(key(o.title))) continue;
    seenOrg.add(key(o.org));
    seenTitle.add(key(o.title));
    list.push(o);
    if (list.length === g.limit) break;
  }
  guideCache.set(g.slug, list);
  return list;
}

/** Every listing that matches a guide's rule (the guide shows the top `limit`). */
export function guidePool(g: Guide): Opportunity[] {
  return allOpportunities.filter((o) => isOpportunityIndexable(o) && g.select(o));
}

/** The guides a listing is featured in, for a "Featured in" link on its page. */
export function guidesFor(opp: Opportunity): Guide[] {
  return GUIDES.filter((g) => guideMembers(g).some((o) => o.id === opp.id));
}

export function guideMeta(g: Guide): PageMeta {
  const members = guideMembers(g);
  const pool = guidePool(g);
  const url = `${SITE_URL}${g.path}`;
  const updated = latestLastModified(idsOf(members));
  const description = clampDescription(
    `The ${members.length} most established ${g.noun} on HSO, compared by cost, grades, place and deadline. Every fact checked on the official page.`,
    155,
  );
  const year = guideYear(todayIso());
  return {
    title: g.title.replace("{year}", String(year)),
    description,
    path: g.path,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: `${g.h1} (${year})`,
        description,
        mainEntityOfPage: url,
        // The same name as the site's Organization and WebSite data everywhere else.
        author: { "@type": "Organization", name: "High School Opportunity", url: `${SITE_URL}/` },
        publisher: {
          "@type": "Organization",
          name: "High School Opportunity",
          url: `${SITE_URL}/`,
          logo: { "@type": "ImageObject", url: `${SITE_URL}/apple-touch-icon.png` },
        },
        image: DEFAULT_OG_IMAGE,
        ...(updated ? { dateModified: updated } : {}),
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: g.h1,
        numberOfItems: members.length,
        itemListOrder: "https://schema.org/ItemListOrderDescending",
        itemListElement: members.map((o, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}${opportunityPath(o.id)}`,
          name: o.title,
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: g.label, item: url },
        ],
      },
    ],
  };
}

/** A state page's listings: indexable programs that take place in the state, most established first. */
export function stateMembers(h: StateHub): Opportunity[] {
  return stateListings(h.name)
    .filter((o) => isOpportunityIndexable(o))
    .sort((a, b) => (b.prestige ?? 0) - (a.prestige ?? 0) || a.title.localeCompare(b.title));
}

/** A family's indexable state programs, by name (src/lib/programFamilies.ts). */
const familyCache = new Map<string, Opportunity[]>();
export function programFamilyMembers(f: ProgramFamily): Opportunity[] {
  const cached = familyCache.get(f.slug);
  if (cached) return cached;
  const members = allOpportunities
    .filter((o) => f.match(o) && isOpportunityIndexable(o))
    .sort((a, b) => a.location.localeCompare(b.location) || a.title.localeCompare(b.title));
  familyCache.set(f.slug, members);
  return members;
}

/** The national listing for a family, when HSO has one and it is indexable. */
export function programFamilyNational(f: ProgramFamily): Opportunity | undefined {
  const o = f.nationalId ? allOpportunities.find((x) => x.id === f.nationalId) : undefined;
  return o && isOpportunityIndexable(o) ? o : undefined;
}

/** Metadata for /programs/<slug>, shared by the app and the prerender. */
export function programFamilyMeta(f: ProgramFamily): PageMeta {
  const members = programFamilyMembers(f);
  const url = `${SITE_URL}${programFamilyPath(f)}`;
  // The season these programs run in: "2026-27" -> 2027, the year of the dates on the page.
  const season = `20${academicCycle(todayIso()).slice(-2)}`;
  return {
    title: f.title ?? fitTitle([`${f.name} by State: ${season} Dates and Locations | HSO`, `${f.name} by State: Dates and Locations | HSO`, `${f.name} by State | HSO`]),
    description: fitDescription([
      `All ${members.length} ${f.name} programs HSO lists, run by ${f.runBy}.`,
      [
        "Dates, host campuses, costs and deadlines from each state program's official page, with links.",
        "Dates, costs and deadlines from each state program's official page.",
        "Each with its official link.",
      ],
    ]),
    path: programFamilyPath(f),
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: f.h1,
        url,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: members.length,
          itemListElement: members.map((o, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: o.title,
            url: `${SITE_URL}${opportunityPath(o.id)}`,
          })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "State programs", item: `${SITE_URL}${PROGRAMS_PATH}` },
          { "@type": "ListItem", position: 3, name: f.name, item: url },
        ],
      },
    ],
  };
}

/** Metadata for /programs, the index of program families. */
export function programsIndexMeta(): PageMeta {
  const url = `${SITE_URL}${PROGRAMS_PATH}`;
  const total = PROGRAM_FAMILIES.reduce((n, f) => n + programFamilyMembers(f).length, 0);
  return {
    title: "National Programs Run State by State | HSO",
    description: fitDescription([
      `Boys State, Girls State, Science Bowl, Science Olympiad, Poetry Out Loud, FFA and more: ${PROGRAM_FAMILIES.length} national programs that run as separate state programs, ${total} in all.`,
      ["Each page lists every state's program with its dates and links.", "Each with its state programs."],
    ]),
    path: PROGRAMS_PATH,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "National programs run state by state",
        url,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: PROGRAM_FAMILIES.length,
          itemListElement: PROGRAM_FAMILIES.map((f, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: f.h1,
            url: `${SITE_URL}${programFamilyPath(f)}`,
          })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "State programs", item: url },
        ],
      },
    ],
  };
}

export const STATES_PATH = "/states";

/** Metadata for /states, the index of state pages, shared by the app and the prerender. */
export function statesIndexMeta(): PageMeta {
  const hubs = stateHubs();
  const url = `${SITE_URL}${STATES_PATH}`;
  return {
    title: "Programs for High School Students by State | HSO",
    description: fitDescription([
      `Internships, summer programs, competitions and scholarships for high school students in ${hubs.length} states, each with its own list of programs and deadlines.`,
      "New York City has a page of its own.",
    ]),
    path: STATES_PATH,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Programs for high school students by state",
        url,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: hubs.length,
          itemListElement: hubs.map((h, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `Programs for high school students in ${h.name}`,
            url: `${SITE_URL}${h.path}`,
          })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Programs by state", item: url },
        ],
      },
    ],
  };
}

export function stateMeta(h: StateHub): PageMeta {
  const members = stateMembers(h);
  const stats = hubStats(members);
  const url = `${SITE_URL}${h.path}`;
  const cycle = academicCycle(todayIso());
  return {
    title: hubTitle(`${h.name} Programs for High School Students`, cycle),
    description: clampDescription(
      `${stats.total} internships, summer programs, competitions and scholarships for high school students in ${h.name}, ${stats.free + stats.stipend} free or paying a stipend. Deadlines checked.`,
    ),
    path: h.path,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: `Programs for high school students in ${h.name}`,
        url,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: members.length,
          itemListElement: listed(members).slice(0, 20).map((o, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}${opportunityPath(o.id)}`,
            name: o.title,
          })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: h.name, item: url },
        ],
      },
    ],
  };
}
