/**
 * <head> metadata for the site's fixed pages (home, about, donate, legal, guides...).
 *
 * Kept apart from pageMeta.ts, which imports the whole opportunity catalogue: pages
 * like /about and /donate only need these few objects, and importing them from
 * pageMeta made every one of those pages download and parse the full catalogue
 * (several MB of JavaScript) first. pageMeta re-exports everything here, so
 * existing imports and the prerenderer keep working. No catalogue imports here.
 */
import { DONATE_URL, SPONSOR_EMAIL } from "@/lib/support";
import { SOCIAL_LINKS } from "@/lib/siteLinks";

export const SITE_URL = "https://highschoolopportunity.org";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

/**
 * Single source of truth for per-route <head> metadata.
 *
 * Both the React pages (via <SEO />) and the build-time prerenderer
 * (scripts/prerender.mjs) read from here, so the HTML Googlebot receives
 * before it runs any JavaScript is byte-identical to what React renders
 * afterwards. Any divergence between the two is a ranking risk, so keep
 * this module free of browser-only APIs — it has to run in Node too.
 */
export interface PageMeta {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown>[];
  /** Date the page's content last really changed (sitemap <lastmod>). Set in allRoutes(). */
  lastmod?: string;
  /** The link-preview image, when a page has its own (defaults to /og-image.jpg). */
  image?: { url: string; width: number; height: number; alt: string };
}

/** Questions on /donate, shared by the page and its FAQPage structured data. */
export const DONATE_FAQS: { q: string; a: string }[] = [
  {
    q: "Is my donation tax-deductible?",
    a: "HSO is fiscally sponsored by The Hack Foundation (Hack Club), a 501(c)(3) nonprofit with EIN 81-2908499. Donations made through HCB are tax-deductible to the extent allowed by law, and HCB emails a receipt. Check with a tax advisor about your own situation.",
  },
  {
    q: "Do sponsors affect which opportunities HSO lists?",
    a: "No. Sponsors are thanked on this page, but no one can pay for a listing, a higher spot in search results, or a better review. Every opportunity is listed and checked by the same rules.",
  },
  {
    q: "Can I donate without being listed?",
    a: "Yes. Supporters are only named on this page if they ask to be.",
  },
  {
    q: "How do I become a sponsor?",
    a: `Donate any amount through HCB, then email ${SPONSOR_EMAIL} with the name, logo and link you would like listed. You can also email first to talk it through.`,
  },
];

/**
 * Who runs the site, for search engines: ties "High School Opportunity" and
 * "HSO" to this domain (brand searches rank it at 2.7-3.4). sameAs lists the
 * official social profiles from SOCIAL_LINKS; add new ones there.
 */
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const ORGANIZATION: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "High School Opportunity",
  alternateName: "HSO",
  url: `${SITE_URL}/`,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/apple-touch-icon.png`, width: 180, height: 180 },
  description:
    "A free directory of internships, summer programs, scholarships, research programs and competitions for U.S. high school students.",
  sameAs: SOCIAL_LINKS.map((s) => s.href),
  founder: [
    { "@type": "Person", name: "Mario Meraja" },
    { "@type": "Person", name: "Tahmidul Goffar" },
  ],
  award: "1st Place, 2026 Congressional App Challenge, New York's 9th Congressional District",
};

/**
 * Metadata for routes whose React components set their own <head> via useSEO.
 * Mirrored here so the prerenderer emits the same tags; the values must stay
 * in sync with the corresponding page component.
 */
export const STATIC_PAGE_META: Record<string, PageMeta> = {
  "/": {
    title: "High School Opportunity: Internships, Programs, Scholarships",
    description:
      "Find internships, summer programs, scholarships, research programs and competitions for U.S. high school students. Free, deadlines checked.",
    path: "/",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "High School Opportunity",
        alternateName: "HSO",
        url: `${SITE_URL}/`,
        publisher: { "@id": ORGANIZATION_ID },
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      ORGANIZATION,
    ],
  },
  "/about": {
    title: "About High School Opportunity (HSO) | HSO",
    description:
      "HSO is a free, student-run directory of programs for U.S. high schoolers, winner of the 2026 Congressional App Challenge in NY-9. How we check listings.",
    path: "/about",
    image: {
      url: `${SITE_URL}/images/about/hso-congressional-app-challenge-presenting-1200.jpg`,
      width: 1200,
      height: 682,
      alt: "Mario Meraja and Tahmidul Goffar presenting High School Opportunity at the 2026 Congressional App Challenge awards",
    },
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "About High School Opportunity (HSO)",
        url: `${SITE_URL}/about`,
        mainEntity: { "@id": ORGANIZATION_ID },
        primaryImageOfPage: {
          "@type": "ImageObject",
          contentUrl: `${SITE_URL}/images/about/hso-congressional-app-challenge-presenting-1280.webp`,
          width: 1280,
          height: 727,
          caption: "Presenting HSO at the 2026 Congressional App Challenge awards for New York's 9th District.",
        },
      },
      ORGANIZATION,
    ],
  },
  "/contact": {
    title: "Contact HSO | High School Opportunity",
    description:
      "Report an outdated deadline, broken link or wrong detail on an HSO listing, suggest a program we are missing, or reach the student team behind HSO.",
    path: "/contact",
  },
  "/privacy": {
    title: "Privacy Policy | High School Opportunity (HSO)",
    description:
      "How HSO handles your data: browse without an account, saved programs and collections sync through Supabase, and HSO does not sell data or run ad trackers.",
    path: "/privacy",
  },
  "/terms": {
    title: "Terms of Use | High School Opportunity (HSO)",
    description:
      "HSO's terms: we link to programs run by universities, nonprofits and companies, do not guarantee outcomes, and ask you to confirm details on official pages.",
    path: "/terms",
  },
  "/submit": {
    title: "Submit an Opportunity | HSO",
    description:
      "Suggest a U.S.-based high school opportunity for HSO's curated directory of internships, scholarships, research, and summer programs.",
    path: "/submit",
  },
  "/volunteer": {
    title: "HSO Internships (Unpaid) | High School Opportunity",
    description:
      "Three unpaid, remote internships on the student team behind HSO: finding and checking opportunities, running social, and outreach to schools and sponsors.",
    path: "/volunteer",
  },
  "/donate": {
    title: "Donate to or Sponsor High School Opportunity (HSO)",
    description:
      "Support HSO, the free student-run directory of high school opportunities. Donate through HCB by Hack Club (501(c)(3)) or sponsor HSO and be listed here.",
    path: "/donate",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Donate to or Sponsor High School Opportunity (HSO)",
        url: `${SITE_URL}/donate`,
        about: { "@id": ORGANIZATION_ID },
        potentialAction: {
          "@type": "DonateAction",
          target: DONATE_URL,
          recipient: { "@id": ORGANIZATION_ID },
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: DONATE_FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      ORGANIZATION,
    ],
  },
  "/collections": {
    title: "Curated Collections of High School Opportunities | HSO",
    description:
      "Curated lists of high school internships, summer programs, research, competitions and scholarships, grouped by goal: medicine, computer science, law and more.",
    path: "/collections",
  },
  // Account-only surfaces: useful to users, worthless to search, and they
  // would otherwise be crawled as near-duplicate shells.
  "/auth": {
    title: "Sign In to HSO",
    description: "Sign in or create a free HSO account to save opportunities and build collections.",
    path: "/auth",
    noindex: true,
  },
  "/profile": {
    title: "Your HSO Profile — Saved Opportunities",
    description: "Your saved HSO opportunities, collections, and reminder preferences.",
    path: "/profile",
    noindex: true,
  },
  "/unsubscribe": {
    title: "Unsubscribe — HSO",
    description: "Manage or cancel HSO deadline reminder emails.",
    path: "/unsubscribe",
    noindex: true,
  },
};

/**
 * The homepage's metadata with the live catalogue size in the description
 * ("Find 2,400+ internships…"), rounded down to the hundred like the counter on
 * the page. Takes the count as an argument so this file stays free of catalogue
 * imports.
 */
export function homeMeta(total: number): PageMeta {
  const base = STATIC_PAGE_META["/"];
  const rounded = `${(Math.floor(total / 100) * 100).toLocaleString("en-US")}+`;
  return {
    ...base,
    description: `Find ${rounded} internships, summer programs, scholarships, research programs and competitions for U.S. high school students. Free, deadlines checked.`,
  };
}
