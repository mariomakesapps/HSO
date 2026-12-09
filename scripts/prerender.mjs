/**
 * Build-time prerenderer.
 *
 * The app is a client-rendered SPA, which meant every one of the ~3,300 URLs
 * served byte-identical HTML: the same generic <title>, the same meta
 * description, no canonical, and no page content until React booted. Googlebot
 * had to render JavaScript before it could tell any two pages apart.
 *
 * This walks every known route and writes a real HTML file per URL with the
 * correct <head> and a crawlable content block, so the raw response is already
 * unique and complete. React still takes over on mount and replaces the
 * container's children, exactly as it does today.
 */
import { build } from "esbuild";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const SITE_URL = "https://highschoolopportunity.org";

/**
 * Import an esbuild in-memory result as a module.
 *
 * Nothing is written to disk: hosted build environments (Lovable, CI images)
 * may mount the project read-only or prune node_modules/.cache between steps,
 * and a prerender that depends on scratch files fails there for no good reason.
 */
export function importBundle(result) {
  const code = result.outputFiles[0].text;
  const file = path.join(os.tmpdir(), `hso-prerender-${crypto.randomUUID()}.mjs`);
  return fs.writeFile(file, code, "utf8")
    .then(() => import(pathToFileURL(file).href))
    .finally(() => fs.rm(file, { force: true }));
}

/**
 * The route metadata lives in TypeScript under src/ and imports through the
 * "@/" alias, so bundle it to a throwaway ESM module Node can import directly.
 * This keeps a single source of truth rather than duplicating title and
 * description strings in the build script.
 */
async function loadRouteData(root) {
  const result = await build({
    stdin: {
      contents: `
        export { allRoutes, opportunityMeta, categoryMeta, remoteMeta, deadlinesMeta, STATIC_PAGE_META,
                 isOpportunityIndexable } from "@/lib/pageMeta";
        export { REMOTE_META, remoteOpportunities } from "@/lib/remote";
        export { DEADLINES_META, deadlineBuckets } from "@/lib/deadlines";
        export { allOpportunities } from "@/data/opportunities";
        export { CATEGORY_META, CATEGORY_SLUGS } from "@/lib/categories";
        export { REMOVED_OPPORTUNITY_REDIRECTS, RETIRED_ID_PREFIXES } from "@/data/removedOpportunities";
        export { nycMeta } from "@/lib/pageMeta";
        export { NYC_META, nycFeatured } from "@/lib/nyc";
        export { detailFor } from "@/data/opportunityDetails";
        export { similarListings, listingHubLinks } from "@/lib/related";
        export { listingGlance, whoCanApply, keyDates, howToApply } from "@/lib/listingContent";
        export { opportunityFaqs } from "@/lib/pageMeta";
        export { collectionsIndexMeta } from "@/lib/collectionsIndexMeta";
        export { ABOUT_LEAD, ABOUT_SECTIONS, ABOUT_PHOTOS, ABOUT_PHOTOS_AFTER, aboutPhotoSrc } from "@/lib/aboutContent";
        export { listingDataTag } from "@/lib/embeddedListing";
        export { chapterDetailTag } from "@/lib/embeddedChapterDetail";
        export { CHAPTER_DETAILS } from "@/data/chapterDetails.generated";
        export { hubTopTag, pageDataTag } from "@/lib/embeddedPageData";
        export { homeTop } from "@/lib/homeTopData";
        export { categoryTop, subHubTop, stateTop, guideTop } from "@/lib/hubTops";
        export { collectionMeta, collectionMembers, subHubMeta, subHubMembers, categoryCrumbName } from "@/lib/pageMeta";
        export { SUB_HUBS, CATEGORY_GUIDES, subHubPath, subHubsFor } from "@/lib/subHubs";
        export { hubStats, glanceParagraphs, hubFaqs } from "@/lib/hubStats";
        export { monthYear } from "@/lib/listingFacts";
        export { todayIso } from "@/lib/listingSeo";
        export { listingLastModified } from "@/data/listingDates";
        export { curatedSections, curatedCollections } from "@/data/curatedCollections";
        export { HUB_LINKS, GUIDE_LINKS } from "@/lib/siteLinks";
        export { homeMeta } from "@/lib/staticPageMeta";
        export { GUIDES, guideYear } from "@/lib/guides";
        export { stateHubs } from "@/lib/states";
        export { stateMembers, stateMeta, statesIndexMeta } from "@/lib/pageMeta";
        export { programFamilyMembers, programFamilyMeta, programFamilyNational, programsIndexMeta } from "@/lib/pageMeta";
        export { PROGRAM_FAMILIES, programFamilyPath, programFamiliesFor } from "@/lib/programFamilies";
        export { familyRow, familyDataUrl } from "@/lib/programFamilyRows";
        export { guideMembers, guideMeta, guidePool, guidesFor } from "@/lib/pageMeta";
        export { guideRow, longDate } from "@/lib/listingFacts";
        export { latestLastModified } from "@/data/listingDates";
      `,
      resolveDir: root,
      loader: "ts",
    },
    bundle: true,
    format: "esm",
    platform: "node",
    target: "node18",
    write: false,
    logLevel: "error",
    alias: { "@": path.join(root, "src") },
  });

  return importBundle(result);
}

/**
 * Content pages whose text lives in their React component (donate, volunteer,
 * privacy, terms): render the component itself to static HTML at build time and
 * ship its <main> as the crawlable body, so the raw HTML always says exactly what
 * the page says (the donate FAQ in its JSON-LD included). The Supabase client is
 * swapped for an inert stub here; these pages only use it when a form is sent.
 */
const SSR_PAGES = { "/donate": "Donate", "/volunteer": "Volunteer", "/privacy": "Privacy", "/terms": "Terms" };

async function loadStaticRenderer(root) {
  const imports = Object.values(SSR_PAGES).map((name) => `import ${name} from "@/pages/${name}";`).join("\n");
  const table = Object.entries(SSR_PAGES).map(([p, name]) => `${JSON.stringify(p)}: ${name}`).join(", ");
  const result = await build({
    stdin: {
      contents: `
        import { createElement } from "react";
        import { renderToStaticMarkup } from "react-dom/server.browser";
        import { MemoryRouter } from "react-router-dom";
        import { HelmetProvider } from "react-helmet-async";
        ${imports}
        const PAGES = { ${table} };
        export function renderStaticPage(route) {
          const Page = PAGES[route];
          if (!Page) return null;
          return renderToStaticMarkup(
            createElement(HelmetProvider, null, createElement(MemoryRouter, { initialEntries: [route] }, createElement(Page))),
          );
        }
      `,
      resolveDir: root,
      loader: "tsx",
    },
    bundle: true,
    format: "esm",
    platform: "node",
    target: "node18",
    write: false,
    logLevel: "error",
    jsx: "automatic",
    alias: { "@": path.join(root, "src") },
    plugins: [
      {
        name: "ssr-supabase-stub",
        setup(b) {
          b.onResolve({ filter: /integrations\/supabase\/client$/ }, () => ({ path: "supabase-stub", namespace: "ssr-stub" }));
          b.onLoad({ filter: /.*/, namespace: "ssr-stub" }, () => ({ contents: "export const supabase = {};", loader: "js" }));
        },
      },
    ],
  });
  return importBundle(result);
}

/** A rendered page's <main> content, without forms, icons or inline styles, as a crawlable body. */
function ssrBody(markup) {
  const main = markup.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1];
  if (!main) return null;
  const cleaned = main
    .replace(/<form[\s\S]*?<\/form>/g, "")
    .replace(/<svg[\s\S]*?<\/svg>/g, "")
    .replace(/<(button|input|textarea|select)[^>]*>[\s\S]*?<\/\1>/g, "")
    .replace(/<(input|textarea)[^>]*\/?>/g, "")
    .replace(/ (class|style)="[^"]*"/g, "");
  return shell(`        ${cleaned}`);
}


const ESCAPE_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ESCAPE_MAP[c]);

/** JSON-LD sits inside a <script> block, so only </script> needs neutralising. */
const escapeJsonLd = (obj) =>
  JSON.stringify(obj).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");

function headFor(meta) {
  const url = `${SITE_URL}${meta.path}`;
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description ?? "");
  const image = escapeHtml(meta.image?.url ?? `${SITE_URL}/og-image.jpg`);
  const imageWidth = meta.image?.width ?? 1200;
  const imageHeight = meta.image?.height ?? 640;

  // Every tag below is also managed by react-helmet-async at runtime. Helmet
  // only clears tags it recognises as its own — those carrying data-rh="true",
  // the same marker its server renderer emits. Without it, Helmet appends a
  // second copy on mount and each page ends up with two canonicals, two
  // descriptions and doubled JSON-LD.
  const RH = `data-rh="true"`;

  const tags = [
    `<title ${RH}>${title}</title>`,
    `<meta ${RH} name="description" content="${description}" />`,
    `<link ${RH} rel="canonical" href="${escapeHtml(url)}" />`,
    meta.noindex
      ? // noindex,follow: kept out of the index, but its links still count.
        `<meta ${RH} name="robots" content="noindex,follow" />`
      : `<meta ${RH} name="robots" content="index,follow,max-image-preview:large,max-snippet:-1" />`,
    `<meta ${RH} property="og:type" content="website" />`,
    `<meta ${RH} property="og:site_name" content="High School Opportunity" />`,
    `<meta ${RH} property="og:url" content="${escapeHtml(url)}" />`,
    `<meta ${RH} property="og:title" content="${title}" />`,
    `<meta ${RH} property="og:description" content="${description}" />`,
    `<meta ${RH} property="og:image" content="${image}" />`,
    `<meta ${RH} property="og:image:width" content="${imageWidth}" />`,
    `<meta ${RH} property="og:image:height" content="${imageHeight}" />`,
    `<meta ${RH} name="twitter:card" content="summary_large_image" />`,
    `<meta ${RH} name="twitter:title" content="${title}" />`,
    `<meta ${RH} name="twitter:description" content="${description}" />`,
    `<meta ${RH} name="twitter:image" content="${image}" />`,
  ];

  for (const schema of meta.jsonLd ?? []) {
    tags.push(`<script ${RH} type="application/ld+json">${escapeJsonLd(schema)}</script>`);
  }

  tags.push(FALLBACK_GUARD);

  return tags.join("\n    ");
}

/**
 * Safety net for hosts that answer every path with the root index.html instead
 * of resolving <route>/index.html (a blanket SPA rewrite).
 *
 * Without this, such a host would serve the HOMEPAGE's canonical on every URL —
 * actively telling Google that all 1,800 pages duplicate the homepage, which is
 * worse than shipping no canonical at all. The guard notices that the document
 * it is running in describes a different URL than the one requested, repairs the
 * canonical from the address bar, and drops the structured data that describes
 * the wrong page. React and Helmet then set the real values a moment later.
 *
 * On a correctly-resolving host the comparison matches and this does nothing.
 */
const FALLBACK_GUARD = `<script>(function(){try{
var l=document.querySelector('link[rel="canonical"]');if(!l)return;
var p=location.pathname.replace(/\\/+$/,'')||'/';
var here=${JSON.stringify(SITE_URL)}+(p==='/'?'/':p);
if(l.getAttribute('href')===here)return;
l.setAttribute('href',here);
var d=document.querySelectorAll('script[type="application/ld+json"]');
for(var i=0;i<d.length;i++)d[i].parentNode.removeChild(d[i]);
}catch(e){}})();</script>`;

/**
 * Content shipped inside #root. React's createRoot().render() discards these
 * children on mount, so this is purely what a crawler sees pre-render — the
 * same approach the existing index.html already used for the homepage. It is
 * visually hidden to avoid a flash of unstyled content before hydration.
 */
const HIDDEN =
  "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;padding:0;margin:-1px;";

/**
 * Links to every hub and guide, appended to every prerendered page the way the
 * site footer appears on every rendered one. Built once in prerender() so the
 * category, hub and guide lists come from the same source as the app.
 */
let SITE_LINKS_HTML = "";

function siteLinksHtml(data) {
  return `
        <h2>Browse HSO</h2>
        ${linkList([
          ...data.CATEGORY_SLUGS.map((s) => ({ href: `/categories/${s}`, label: data.CATEGORY_META[s].h1 })),
          ...data.HUB_LINKS,
          ...data.GUIDE_LINKS,
        ])}`;
}

function shell(inner) {
  return `<div style="${HIDDEN}">\n${inner}${SITE_LINKS_HTML}\n      </div>`;
}

function linkList(items) {
  return `<ul>${items
    .map((i) => `<li><a href="${escapeHtml(i.href)}">${escapeHtml(i.label)}</a></li>`)
    .join("")}</ul>`;
}

function opportunityBody(opp, data) {
  const today = data.todayIso();
  const checked = data.listingLastModified(opp.id);
  const slug = data.CATEGORY_SLUGS.find(
    (s) => data.CATEGORY_META[s].category === opp.category,
  );
  const p = (t) => `<p>${escapeHtml(t)}</p>`;

  // The same sections, in the same order and words, as the listing page
  // (src/pages/OpportunityDetail.tsx), all built by src/lib/listingContent.ts and
  // src/lib/related.ts from this listing's own fields.
  const glance = data
    .listingGlance(opp, today, checked)
    .map(
      (f) =>
        `<dt>${escapeHtml(f.label)}</dt><dd>${
          f.href ? `<a href="${escapeHtml(f.href)}">${escapeHtml(f.value)}</a>` : escapeHtml(f.value)
        }</dd>`,
    )
    .join("");
  const dates = data.keyDates(opp, today);
  const faqs = data.opportunityFaqs(opp);
  const similar = data.similarListings(opp, 8);
  const hubs = data.listingHubLinks(opp);

  // Long-form copy, where we have it (verified against the program's own page).
  // Its cost, eligibility, application steps and FAQ are folded into the sections below.
  const d = data.detailFor(opp.id);
  const about = !d
    ? ""
    : `
        <h2>About this program</h2>
        ${d.body.map(p).join("\n        ")}`;

  const crumbs = `<nav aria-label="Breadcrumb"><a href="/">Home</a> / ${
    slug ? `<a href="/categories/${slug}">${escapeHtml(data.categoryCrumbName(slug))}</a> / ` : ""
  }${escapeHtml(opp.title)}</nav>`;

  return shell(`        ${crumbs}
        <main>
        <p>${escapeHtml(opp.org)}</p>
        <h1>${escapeHtml(opp.title)}</h1>
        ${p(opp.blurb)}
        <p>Subjects: ${escapeHtml((opp.fields ?? []).join(", "))}</p>
        <p><a href="${escapeHtml(opp.url)}">Visit the official program page</a></p>
        <h2>At a glance</h2>
        <dl>${glance}</dl>${about}
        <h2>Who can apply</h2>
        ${data.whoCanApply(opp).map(p).join("\n        ")}
        ${dates.length ? `<h2>Key dates</h2>\n        ${p(dates.join(" "))}` : ""}
        <h2>How to apply</h2>
        <ol>${data.howToApply(opp, today).map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ol>
        <p><a href="${escapeHtml(opp.url)}">Go to the official ${escapeHtml(opp.title)} page</a></p>
        ${
          faqs.length
            ? `<h2>Frequently asked questions</h2>
        ${faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3>${p(f.a)}`).join("\n        ")}`
            : ""
        }
        <p>${checked ? `Last checked ${escapeHtml(data.longDate(checked))}. ` : ""}${
          d ? `Program details checked on ${escapeHtml(d.source.checked)} against <a href="${escapeHtml(d.source.url)}">the program's own page</a>.` : ""
        }</p>
        ${
          similar.length
            ? `<h2>Similar programs</h2>
        ${linkList(similar.map((o) => ({ href: `/opportunities/${o.id}`, label: `${o.title} (${o.org}, ${o.location.replace(/,?\s*USA$/, "") || "Nationwide"})` })))}`
            : ""
        }
        ${hubs.length ? `<h2>More like this</h2>\n        ${linkList(hubs)}` : ""}
        </main>`);
}

function categoryBody(slug, data) {
  const meta = data.CATEGORY_META[slug];
  const list = data.allOpportunities.filter((o) => o.category === meta.category);

  return shell(`        <h1>${escapeHtml(meta.h1)}</h1>
        <p>${escapeHtml(meta.intro)}</p>
        <h2>About ${escapeHtml(meta.h1.toLowerCase())}</h2>
        ${meta.guide.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n        ")}
        ${data
          .glanceParagraphs(meta.h1.replace(/ for high school students$/i, "").toLowerCase(), data.hubStats(list))
          .map((p) => `<p>${escapeHtml(p)}</p>`)
          .join("\n        ")}
        ${
          data.subHubsFor(slug).length || (data.CATEGORY_GUIDES[slug] ?? []).length
            ? `<h2>Browse by subject</h2>
        ${linkList([
          ...data.subHubsFor(slug).map((h) => ({ href: data.subHubPath(h), label: h.h1 })),
          ...(data.CATEGORY_GUIDES[slug] ?? []),
        ])}`
            : ""
        }
        <h2>Programs (${list.length})</h2>
        ${linkList(
          // Every indexable listing, so none is left without a link in the HTML;
          // noindexed rows stay in the app's list but get no link from here.
          list.filter((o) => data.isOpportunityIndexable(o)).map((o) => ({ href: `/opportunities/${o.id}`, label: o.title })),
        )}
        <h2>Frequently asked questions</h2>
        ${meta.faqs
          .map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`)
          .join("\n        ")}
        <h2>Browse more categories</h2>
        ${linkList(
          data.CATEGORY_SLUGS.filter((s) => s !== slug).map((s) => ({
            href: `/categories/${s}`,
            label: data.CATEGORY_META[s].h1,
          })),
        )}`);
}

/**
 * The remote / nationwide view spans every category, so it gets its own body
 * rather than the generic static-page one — it is the page that serves students
 * in the states this catalogue barely covers, and it needs real crawlable
 * content to rank for "online competitions" and "remote internships".
 */
function deadlinesBody(data) {
  const meta = data.DEADLINES_META;
  const buckets = data.deadlineBuckets();
  const parts = [];

  parts.push("        <h1>" + escapeHtml(meta.h1) + "</h1>");
  parts.push("        <p>" + escapeHtml(meta.intro) + "</p>");

  for (const bucket of buckets) {
    parts.push(
      "        <h2>" + escapeHtml(bucket.title) + " (" + bucket.items.length + ")</h2>",
    );
    parts.push("        <p>" + escapeHtml(bucket.blurb) + "</p>");
    parts.push(
      "        " +
        linkList(
          bucket.items.slice(0, 200).map((o) => ({
            href: "/opportunities/" + o.id,
            label: o.title + " - " + o.org + (o.deadline ? " (closes " + o.deadline + ")" : ""),
          })),
        ),
    );
  }

  parts.push("        <h2>How to use a deadline list</h2>");
  for (const p of meta.guide) parts.push("        <p>" + escapeHtml(p) + "</p>");
  parts.push("        <h2>Frequently asked questions</h2>");
  for (const f of meta.faqs) {
    parts.push("        <h3>" + escapeHtml(f.q) + "</h3><p>" + escapeHtml(f.a) + "</p>");
  }
  parts.push("        <h2>Browse by category</h2>");
  parts.push(
    "        " +
      linkList(
        data.CATEGORY_SLUGS.map((s) => ({
          href: "/categories/" + s,
          label: data.CATEGORY_META[s].h1,
        })),
      ),
  );

  return shell(parts.join("\n"));
}

function remoteBody(data) {
  const meta = data.REMOTE_META;
  const list = data.remoteOpportunities();

  return shell(`        <h1>${escapeHtml(meta.h1)}</h1>
        <p>${escapeHtml(meta.intro)}</p>
        <h2>Why remote and nationwide programs matter</h2>
        ${meta.guide.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n        ")}
        <h2>Remote and nationwide programs (${list.length})</h2>
        ${linkList(
          // Every indexable listing, so none is left without a link in the HTML;
          // noindexed rows stay in the app's list but get no link from here.
          list.filter((o) => data.isOpportunityIndexable(o)).map((o) => ({ href: `/opportunities/${o.id}`, label: o.title })),
        )}
        <h2>Frequently asked questions</h2>
        ${meta.faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join("\n        ")}
        <h2>Browse by category</h2>
        ${linkList(
          data.CATEGORY_SLUGS.map((s) => ({
            href: `/categories/${s}`,
            label: data.CATEGORY_META[s].h1,
          })),
        )}`);
}

function collectionsIndexBody(meta, data) {
  return shell(`        <h1>Curated collections</h1>
        <p>${escapeHtml(meta.description ?? "")}</p>
        ${data.curatedSections
          .map(
            (section) => `<h2>${escapeHtml(section.title)}</h2>
        ${linkList(
          section.collections.map((c) => ({
            href: `/collections/${c.id}`,
            label: `${c.title}: ${c.description} (${data.collectionMembers(c).length} programs)`,
          })),
        )}`,
          )
          .join("\n        ")}`);
}

function collectionBody(c, data) {
  const members = data.collectionMembers(c);
  const items = members
    .map(
      (o) =>
        `<li><a href="/opportunities/${escapeHtml(o.id)}">${escapeHtml(o.title)}</a>: ${escapeHtml(o.org)}. ${escapeHtml(
          o.category,
        )}, ${escapeHtml(o.location)}. ${escapeHtml(o.blurb)}</li>`,
    )
    .join("");
  return shell(`        <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/collections">Collections</a> / ${escapeHtml(c.title)}</nav>
        <h1>${escapeHtml(c.title)}</h1>
        <p>${escapeHtml(c.description)}</p>
        <h2>Programs in this collection (${members.length})</h2>
        <ul>${items}</ul>
        <p><a href="/collections">Browse all curated collections</a></p>`);
}

function subHubBody(hub, data) {
  const parent = data.CATEGORY_META[hub.parent];
  const members = data.subHubMembers(hub);
  const stats = data.hubStats(members);
  return shell(`        <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/categories/${hub.parent}">${escapeHtml(parent.h1)}</a> / ${escapeHtml(hub.h1)}</nav>
        <h1>${escapeHtml(hub.h1)}</h1>
        ${hub.intro.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n        ")}
        <h2>At a glance</h2>
        ${data.glanceParagraphs(hub.label, stats).map((p) => `<p>${escapeHtml(p)}</p>`).join("\n        ")}
        ${hub.guide ? `<p><a href="${hub.guide.href}">${escapeHtml(hub.guide.label)}</a></p>` : ""}
        <h2>Programs (${members.length})</h2>
        ${linkList(members.map((o) => ({ href: `/opportunities/${o.id}`, label: o.title })))}
        <h2>Frequently asked questions</h2>
        ${data
          .hubFaqs(hub.label, stats)
          .map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`)
          .join("\n        ")}
        <h2>More ${escapeHtml(parent.h1.toLowerCase())}</h2>
        ${linkList([
          { href: `/categories/${hub.parent}`, label: `All ${parent.h1.toLowerCase()}` },
          ...data.subHubsFor(hub.parent)
            .filter((h) => h.slug !== hub.slug)
            .map((h) => ({ href: data.subHubPath(h), label: h.h1 })),
        ])}`);
}

/**
 * The homepage, crawlable. It is HSO's strongest page, so the static HTML passes
 * that strength on with plain links: what HSO is, the next deadlines, notable
 * programs, and every category, topic page, guide and collection. Only indexable
 * listings are linked, so no link points at a page Google is told to skip.
 */
function homeBody(meta, data) {
  const today = data.todayIso();
  const live = data.allOpportunities.filter((o) => data.isOpportunityIndexable(o));
  const free = data.allOpportunities.filter((o) => o.cost !== "Paid").length;
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const short = (iso) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}, ${iso.slice(0, 4)}`;
  const upcoming = live
    .filter((o) => o.deadline && o.deadline >= today)
    .sort((a, b) => a.deadline.localeCompare(b.deadline) || (b.prestige ?? 0) - (a.prestige ?? 0))
    .slice(0, 20);
  const upcomingIds = new Set(upcoming.map((o) => o.id));
  const notable = live
    .filter((o) => (o.prestige ?? 0) >= 3 && !upcomingIds.has(o.id))
    .sort((a, b) => {
      const da = (a.deadline && a.deadline >= today ? a.deadline : "9999") ;
      const db = (b.deadline && b.deadline >= today ? b.deadline : "9999");
      return da.localeCompare(db) || a.title.localeCompare(b.title);
    })
    .slice(0, 30);
  const count = (cat) => data.allOpportunities.filter((o) => o.category === cat).length;

  return shell(`        <h1>Find internships, summer programs and scholarships.</h1>
        <p>HSO (High School Opportunity) is a free, student-run directory of ${data.allOpportunities.length.toLocaleString("en-US")} internships, summer programs, research programs, competitions, scholarships and fellowships for U.S. high school students, ${free.toLocaleString("en-US")} of them free or paid. Every listing links to the program's official page, and deadlines are only shown when that page posts them for the coming cycle.</p>
        <h2>Deadlines coming up</h2>
        ${linkList(upcoming.map((o) => ({ href: `/opportunities/${o.id}`, label: `${o.title} (${o.org}) — apply by ${short(o.deadline)}` })))}
        <p><a href="/deadlines">See every upcoming deadline</a></p>
        <h2>Notable programs</h2>
        ${linkList(notable.map((o) => ({ href: `/opportunities/${o.id}`, label: `${o.title} — ${o.org}` })))}
        <h2>Browse by type</h2>
        ${linkList(data.CATEGORY_SLUGS.map((s) => ({ href: `/categories/${s}`, label: `${data.CATEGORY_META[s].h1} (${count(data.CATEGORY_META[s].category)})` })))}
        <h2>Popular topics</h2>
        ${linkList([
          ...data.SUB_HUBS.map((h) => ({ href: data.subHubPath(h), label: h.h1 })),
          { href: "/remote", label: "Remote and nationwide programs" },
          { href: "/nyc-programs-for-high-school-students", label: "Programs in New York City" },
        ])}
        <h2>Programs by state</h2>
        ${linkList(data.stateHubs().map((h) => ({ href: h.path, label: `Programs in ${h.name}` })))}
        <h2>Guides</h2>
        ${linkList(data.GUIDE_LINKS.map((g) => ({ href: g.href, label: g.label })))}
        <h2>Curated collections</h2>
        ${linkList(data.curatedCollections.map((c) => ({ href: `/collections/${c.id}`, label: c.title })))}
        <h2>About HSO</h2>
        ${linkList([
          { href: "/about", label: "About HSO and how listings are checked" },
          { href: "/submit", label: "Submit an opportunity" },
          { href: "/contact", label: "Contact & corrections" },
          { href: "/donate", label: "Donate to or sponsor HSO" },
        ])}`);
}

/** A state page (src/lib/states.ts): every indexable program that takes place in the state. */
function stateBody(h, data) {
  const members = data.stateMembers(h);
  const label = `programs in ${h.name}`;
  const stats = data.hubStats(members);
  return shell(`        <nav aria-label="Breadcrumb"><a href="/">Home</a> / ${escapeHtml(h.name)}</nav>
        <h1>Programs for high school students in ${escapeHtml(h.name)}</h1>
        <p>Internships, summer programs, research, competitions and scholarships that take place in ${escapeHtml(h.name)}, from universities, hospitals, museums, state agencies and other organizations. Online and nationwide programs open to ${escapeHtml(h.name)} students are on the <a href="/remote">remote and nationwide page</a>.</p>
        <h2>At a glance</h2>
        ${data.glanceParagraphs(label, stats).map((p) => `<p>${escapeHtml(p)}</p>`).join("\n        ")}
        <h2>Programs in ${escapeHtml(h.name)} (${members.length})</h2>
        ${linkList(members.map((o) => ({ href: `/opportunities/${o.id}`, label: `${o.title} — ${o.org}` })))}
        <h2>Frequently asked questions</h2>
        ${data.hubFaqs(label, stats).map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join("\n        ")}
        <h2>Other states</h2>
        ${linkList([
          ...data.stateHubs().filter((x) => x.slug !== h.slug).map((x) => ({ href: x.path, label: x.name })),
          { href: "/nyc-programs-for-high-school-students", label: "New York City" },
        ])}`);
}

/** A data-driven guide (src/lib/guides.ts): comparison table and ranked list, all from checked listings. */
function guideBody(g, data) {
  const today = data.todayIso();
  const members = data.guideMembers(g);
  const pool = data.guidePool(g);
  const updated = data.latestLastModified(members.map((o) => o.id));
  const rows = members.map((o, i) => {
    const r = data.guideRow(o, today);
    return `<tr><td>${i + 1}</td><td><a href="/opportunities/${o.id}">${escapeHtml(o.title)}</a><br>${escapeHtml(o.org)}</td><td>${escapeHtml(r.grades)}</td><td>${escapeHtml(r.cost)}</td><td>${escapeHtml(r.where)}</td><td>${escapeHtml(r.next)}</td></tr>`;
  });
  const items = members.map((o, i) => {
    const r = data.guideRow(o, today);
    return `<li><h3>${i + 1}. <a href="/opportunities/${o.id}">${escapeHtml(o.title)}</a></h3>
          <p>${escapeHtml(o.org)}</p>
          <p>${escapeHtml(o.blurb)}</p>
          <p>Grades ${escapeHtml(r.grades)} · ${escapeHtml(r.cost)} · ${escapeHtml(r.where)} · ${escapeHtml(r.next)}</p>
          <p><a href="/opportunities/${o.id}">Full listing</a> · <a href="${escapeHtml(o.url)}">Official page</a></p></li>`;
  });
  return shell(`        <nav aria-label="Breadcrumb"><a href="/">Home</a> / ${escapeHtml(g.label)}</nav>
        <h1>${escapeHtml(g.h1)} (${data.guideYear(today)})</h1>
        ${updated ? `<p>Updated ${escapeHtml(data.longDate(updated))}</p>` : ""}
        ${g.intro.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n        ")}
        <h2>Compare at a glance</h2>
        <table><thead><tr><th>#</th><th>Program</th><th>Grades</th><th>Cost</th><th>Where</th><th>Next date</th></tr></thead>
        <tbody>${rows.join("")}</tbody></table>
        <h2>The programs</h2>
        <ol>${items.join("\n        ")}</ol>
        <h2>How to choose</h2>
        <ul>${g.howToChoose.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>
        <h2>How this list is made</h2>
        <p>The ${members.length} programs above are picked from the ${pool.length} ${escapeHtml(g.noun)} HSO lists. They are ranked by how established the program is (HSO's editorial rating), then by whether it is free or pays students, then by whether its next date is posted. Every fact comes from the program's official page; check that page before you apply.</p>
        <p><a href="${g.more.href}">${escapeHtml(g.more.label)} (${pool.length})</a></p>
        <h2>More guides</h2>
        ${linkList(data.GUIDES.filter((x) => x.slug !== g.slug).map((x) => ({ href: x.path, label: x.label })))}`);
}

/** The About page: the same copy as src/pages/About.tsx, from src/lib/aboutContent.ts. */
function aboutBody(meta, data) {
  const piece = (x) =>
    typeof x === "string" ? escapeHtml(x) : `<a href="${escapeHtml(x.href)}">${escapeHtml(x.label)}</a>`;
  const photos = data.ABOUT_PHOTOS.map(
    (ph) =>
      `<figure><img src="${data.aboutPhotoSrc(ph, 1280)}" srcset="${data.aboutPhotoSrc(ph, 640)} 640w, ${data.aboutPhotoSrc(ph, 1280)} 1280w" width="${ph.width}" height="${ph.height}" alt="${escapeHtml(ph.alt)}" loading="lazy" decoding="async"><figcaption>${escapeHtml(ph.caption)}</figcaption></figure>`,
  ).join("\n        ");
  const sections = data.ABOUT_SECTIONS.map(
    (s) => `<h2>${escapeHtml(s.heading)}</h2>
        ${s.paragraphs.map((p) => `<p>${p.map(piece).join("")}</p>`).join("\n        ")}${
          s.heading === data.ABOUT_PHOTOS_AFTER ? `\n        ${photos}` : ""
        }`,
  ).join("\n        ");
  return shell(`        <h1>A discovery layer for ambitious high schoolers.</h1>
        <p>${escapeHtml(data.ABOUT_LEAD)}</p>
        ${sections}
        <h2>What you'll find</h2>
        ${linkList(
          data.CATEGORY_SLUGS.map((slug) => ({
            href: `/categories/${slug}`,
            label: data.CATEGORY_META[slug].h1.replace(/^./, (c) => c.toUpperCase()),
          })),
        )}
        <h2>Have an opportunity to add?</h2>
        ${linkList([
          { href: "/submit", label: "Submit an opportunity" },
          { href: "/donate", label: "Donate or sponsor" },
        ])}`);
}

/** /states: every state page with its number of programs (src/pages/StatesIndex.tsx). */
function statesIndexBody(data) {
  return shell(`        <h1>Programs for high school students by state</h1>
        <p>Internships, summer programs, research, competitions and scholarships that take place in each state. Online and nationwide programs open to students anywhere are on the <a href="/remote">remote and nationwide page</a>, and New York City has <a href="/nyc-programs-for-high-school-students">a page of its own</a>. Programs such as Boys State, Science Bowl and Poetry Out Loud that run in every state are compared on the <a href="/programs">national programs by state</a> pages.</p>
        <h2>States</h2>
        ${linkList(data.stateHubs().map((h) => ({ href: h.path, label: `Programs for high school students in ${h.name} (${data.stateMembers(h).length} programs)` })))}`);
}

/** A family page's data: its rows (with each member's verified summary) and national listing. */
function familyPageData(f, data) {
  const today = data.todayIso();
  const national = data.programFamilyNational(f);
  return {
    path: data.programFamilyPath(f),
    rows: data.programFamilyMembers(f).map((o) => data.familyRow(o, today, data.detailFor(o.id)?.body?.[0])),
    ...(national ? { national: { id: national.id, title: national.title } } : {}),
  };
}

/** /programs/<slug> (src/pages/ProgramFamily.tsx), drawn from the same rows the page ships with. */
function programFamilyBody(f, page) {
  const rows = page.rows
    .map((r) => `<li><h3><a href="/opportunities/${escapeHtml(r.id)}">${escapeHtml(r.title)}</a></h3><p>${escapeHtml(r.facts)}</p>${r.summary ? `<p>${escapeHtml(r.summary)}</p>` : ""}</li>`)
    .join("\n        ");
  return shell(`        <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/programs">State programs</a> / ${escapeHtml(f.name)}</nav>
        <main>
        <h1>${escapeHtml(f.h1)}</h1>
        <p>These programs are run separately by ${escapeHtml(f.runBy)}, so dates, places and costs differ from one to the next. HSO lists ${page.rows.length} of them. Where a state program has posted its own details, the summary below is taken from its official page; each name links to the full listing.${
          page.national ? ` For the program as a whole, see <a href="/opportunities/${escapeHtml(page.national.id)}">${escapeHtml(page.national.title)}</a>.` : ""
        }</p>
        <h2>State programs</h2>
        <ul>
        ${rows}
        </ul>
        </main>`);
}

/** /programs (src/pages/ProgramsIndex.tsx). */
function programsIndexBody(data) {
  return shell(`        <h1>National programs run state by state</h1>
        <p>Some of the best-known programs for high school students are run separately in each state, each with its own dates, host and application. Each page below lists every state program HSO has for one of them.</p>
        <h2>Programs</h2>
        <ul>
        ${data.PROGRAM_FAMILIES.map((f) => `<li><a href="${data.programFamilyPath(f)}">${escapeHtml(f.h1)}</a><p>Run separately by ${escapeHtml(f.runBy)}. HSO lists ${data.programFamilyMembers(f).length} of them, with dates, costs and official links.</p></li>`).join("\n        ")}
        </ul>`);
}

function staticBody(meta, data) {
  return shell(`        <h1>${escapeHtml(meta.title.replace(/\s*\|\s*HSO.*$/, ""))}</h1>
        <p>${escapeHtml(meta.description ?? "")}</p>
        <h2>Explore the site</h2>
        ${linkList([
          { href: "/", label: "Home — find opportunities" },
          { href: "/about", label: "About HSO" },
          { href: "/submit", label: "Submit an opportunity" },
          { href: "/volunteer", label: "Volunteer with HSO" },
          { href: "/donate", label: "Donate to or sponsor HSO" },
          { href: "/contact", label: "Contact & corrections" },
          { href: "/privacy", label: "Privacy policy" },
          { href: "/terms", label: "Terms of use" },
        ])}`);
}

const ROOT_OPEN = '<div id="root">';

/**
 * Strip the template's own head tags so they cannot compete with the per-page
 * ones, then splice in this route's head and body.
 */
function stripTemplateHead(template) {
  return template
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, "")
    .replace(
      /<meta\s+property="og:(?:type|title|description|image|image:width|image:height|image:alt|site_name)"[^>]*>\s*/gi,
      "",
    )
    .replace(/<meta\s+name="twitter:(?:card|title|description|image)"[^>]*>\s*/gi, "")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, "");
}

/**
 * Replace the contents of #root by index rather than regex. Vite hoists the
 * module script into <head>, so there is no reliable trailing marker to anchor
 * a lazy match against — an earlier regex here silently left the template's
 * placeholder content on every page.
 */
function renderPage(template, head, body) {
  const stripped = stripTemplateHead(template);

  const headClose = stripped.indexOf("</head>");
  const rootStart = stripped.indexOf(ROOT_OPEN);
  const bodyClose = stripped.indexOf("</body>");
  if (headClose === -1 || rootStart === -1 || bodyClose === -1) {
    throw new Error("index.html template is missing </head>, #root, or </body>");
  }

  const rootContentStart = rootStart + ROOT_OPEN.length;
  const rootClose = stripped.lastIndexOf("</div>", bodyClose);
  if (rootClose < rootContentStart) {
    throw new Error("could not locate the closing </div> for #root");
  }

  const withHead =
    stripped.slice(0, headClose) + `  ${head}\n  ` + stripped.slice(headClose);

  // Head insertion shifted every later offset; recompute against the new string.
  const shift = withHead.length - stripped.length;
  return (
    withHead.slice(0, rootContentStart + shift) +
    body +
    withHead.slice(rootClose + shift)
  );
}

/**
 * The New York hub, crawlable: links every New York program in the catalogue so
 * each one is a click away from an indexable hub page.
 */
function nycBody(data) {
  const featured = data.nycFeatured();
  const meta = data.NYC_META;

  return shell(`        <h1>${escapeHtml(meta.h1)}</h1>
        <p>${escapeHtml(meta.intro)}</p>
        <h2>Programs in New York City (${featured.length})</h2>
        ${linkList(featured.map((o) => ({ href: `/opportunities/${o.id}`, label: o.title })))}
        <h2>How to use this page</h2>
        ${meta.guide.map((p) => `<p>${escapeHtml(p)}</p>`).join("\n        ")}
        <h2>Frequently asked questions</h2>
        ${meta.faqs
          .map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`)
          .join("\n        ")}
        <h2>Browse by category</h2>
        ${linkList(
          data.CATEGORY_SLUGS.map((s) => ({
            href: `/categories/${s}`,
            label: data.CATEGORY_META[s].h1,
          })),
        )}`);
}

/**
 * The page a genuinely unknown URL gets.
 *
 * It must not be the homepage. Every unresolved path used to fall through the
 * blanket `/* -> /index.html 200` rule, so a deleted programme answered 200 with
 * the homepage's title, the homepage's H1 and `robots: index,follow` — a soft 404
 * that Search Console reports as "Discovered, currently not indexed".
 */
function notFoundMeta() {
  return {
    path: "/404",
    title: "Page not found | HSO",
    description:
      "That page is not part of the HSO catalogue. Browse internships, summer programs, competitions, scholarships and research placements for high school students.",
    noindex: true,
  };
}

function notFoundBody(data) {
  return shell(`        <h1>Page not found</h1>
        <p>That page is not part of the HSO catalogue. It may have been a program that is no longer listed.</p>
        <h2>Browse by category</h2>
        ${linkList(
          data.CATEGORY_SLUGS.map((s) => ({
            href: `/categories/${s}`,
            label: data.CATEGORY_META[s].h1,
          })),
        )}
        <p><a href="/deadlines">See what closes next</a> or <a href="/">search the whole catalogue</a>.</p>`);
}

/**
 * llms.txt and llms-full.txt for AI assistants and AI search (scripts/llms.mjs).
 * Written to public/ as well so the checked-in copies stay current, like the sitemaps.
 */
async function writeLlmsFiles(root, distDir, data) {
  const { buildLlms } = await import("./llms.mjs");
  const { llms, full } = buildLlms(data);
  for (const dir of [path.join(root, "public"), distDir]) {
    await fs.writeFile(path.join(dir, "llms.txt"), llms, "utf8");
    await fs.writeFile(path.join(dir, "llms-full.txt"), full, "utf8");
  }
}

/**
 * Rewrite the deployed _redirects so removed programmes 301 at the edge and any
 * unknown path returns a real 404 instead of the SPA shell. Static files are
 * matched before these rules on Netlify, so every prerendered route still wins.
 * There is no catch-all rewrite: only the app-only routes below boot the SPA.
 *
 * Lovable's built-in hosting ignores this file; the rules take effect only on a
 * host that reads _redirects (Netlify, Cloudflare Pages).
 */
/**
 * App-only routes: account pages. They are the only paths rewritten to the SPA
 * shell; every other path without a file gets a real 404 instead of a 200 copy
 * of the homepage. /collections/:id is not one: every collection page that
 * exists is a curated one with a prerendered file, so rewriting the rest only
 * turned unknown collection URLs into soft 404s (200 with the homepage's HTML).
 */
export const CLIENT_ONLY_ROUTES = ["/auth", "/profile", "/unsubscribe"];

async function writeRedirects(distDir, data) {
  const entries = Object.entries(data.REMOVED_OPPORTUNITY_REDIRECTS ?? {});
  const lines = [
    "# Generated by scripts/prerender.mjs — edit src/data/removedOpportunities.ts, not this file.",
    "",
    "# Programmes that are no longer listed. Each one was indexed and some still rank,",
    "# so they move permanently to the listing that replaced them or to their category.",
    ...entries
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([id, target]) => `/opportunities/${id}  ${target}  301`),
    "",
    "# Retired bulk imports, by id prefix.",
    ...Object.entries(data.RETIRED_ID_PREFIXES ?? {}).map(([prefix, target]) => `/opportunities/${prefix}*  ${target}  301`),
    "",
    "# Any other unknown programme URL is not a page we have: answer 404, not 200.",
    "/opportunities/*  /404.html  404",
    "",
    "# Routes that exist only in the app (no prerendered file) boot the SPA.",
    ...CLIENT_ONLY_ROUTES.map((r) => `${r.replace(/:[a-z]+/gi, "*")}  /index.html  200`),
    "",
    "# Anything else with no file is not a page: the host serves 404.html with a 404.",
    "",
  ];
  await fs.writeFile(path.join(distDir, "_redirects"), lines.join("\n"), "utf8");
  return entries.length;
}

/**
 * A static redirect page at each removed programme's old URL.
 *
 * Hosts that read _redirects answer these URLs with a 301. Lovable's hosting does
 * not: an old URL got the homepage's HTML with a 200, a duplicate of the
 * homepage to a crawler, and the redirect only happened once the app ran. It does
 * serve real files, so each old URL gets a tiny page with an instant meta refresh
 * and a canonical to where the programme went, which Google treats as a
 * permanent redirect. No app script: the page only forwards.
 */
async function writeRedirectPages(distDir, data) {
  let written = 0;
  for (const [id, target] of Object.entries(data.REMOVED_OPPORTUNITY_REDIRECTS ?? {})) {
    const dir = path.join(distDir, "opportunities", id);
    const file = path.join(dir, "index.html");
    // Never shadow a live listing's page.
    if (await fs.access(file).then(() => true, () => false)) continue;
    const href = escapeHtml(target);
    const abs = escapeHtml(`${SITE_URL}${target}`);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(
      file,
      `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>This program has moved | HSO</title>
<link rel="canonical" href="${abs}">
<meta http-equiv="refresh" content="0; url=${href}">
</head>
<body>
<p>This program is no longer listed on HSO. <a href="${href}">Continue to ${href}</a>.</p>
</body>
</html>
`,
      "utf8",
    );
    written++;
  }
  return written;
}

/**
 * Which page component renders each fixed route (see the routes in src/App.tsx).
 * Used to preload that page's code from its prerendered HTML.
 */
const STATIC_PAGE_SOURCES = {
  "/": "Index",
  "/about": "About",
  "/contact": "Contact",
  "/privacy": "Privacy",
  "/terms": "Terms",
  "/submit": "Submit",
  "/volunteer": "Volunteer",
  "/donate": "Donate",
  "/collections": "Collections",
};

/**
 * <link rel="modulepreload"> tags for a page component and everything it imports.
 *
 * Without them the browser found the page's code only after the main bundle ran,
 * and the catalogue data only after the page's code ran: three downloads one
 * after another, which on a phone connection delayed the first paint by seconds.
 * Listing them in each prerendered page lets them download in parallel with the
 * main bundle. Reads Vite's build manifest; files the template already loads
 * are skipped. Returns "" if there is no manifest, so prerendering still works.
 */
async function loadPreloader(distDir) {
  let manifest;
  try {
    manifest = JSON.parse(await fs.readFile(path.join(distDir, ".vite", "manifest.json"), "utf8"));
  } catch {
    return () => "";
  }
  const collect = (key, out = new Set()) => {
    const chunk = manifest[key];
    if (!chunk || out.has(chunk.file)) return out;
    out.add(chunk.file);
    for (const dep of chunk.imports ?? []) collect(dep, out);
    return out;
  };
  const entryKey = Object.keys(manifest).find((k) => manifest[k].isEntry);
  const loadedByTemplate = entryKey ? collect(entryKey) : new Set();
  const cache = new Map();
  return (page) => {
    if (!page) return "";
    if (!cache.has(page)) {
      // A page's chunk is keyed by its source path, unless Rollup also put modules
      // it shares with another chunk in it (Index.tsx and IndexBody.tsx share the
      // hero helpers); then the key is "_<Name>-<hash>.js" and only `name` matches.
      const key =
        manifest[`src/pages/${page}.tsx`] !== undefined
          ? `src/pages/${page}.tsx`
          : Object.keys(manifest).find((k) => manifest[k].name === page && manifest[k].isDynamicEntry);
      const files = [...collect(key)].filter((f) => f.endsWith(".js") && !loadedByTemplate.has(f));
      // The big data chunks (the catalogue, per-listing SEO metadata) start early
      // but at low priority, so they do not hold up the main bundle and the first
      // paint; the page's own code keeps normal priority.
      const big = (f) => /(^|\/)(_hso-precompiled|pageMeta)/.test(f);
      cache.set(
        page,
        files
          .map((f) => `<link rel="modulepreload" crossorigin href="/${f}"${big(f) ? ' fetchpriority="low"' : ""}>`)
          .join("\n  "),
      );
    }
    return cache.get(page);
  };
}

export async function prerender({ root, distDir }) {
  const templatePath = path.join(distDir, "index.html");
  const template = await fs.readFile(templatePath, "utf8");
  const data = await loadRouteData(root);
  SITE_LINKS_HTML = siteLinksHtml(data);

  const pages = [];
  const preloadsFor = await loadPreloader(distDir);
  const renderer = await loadStaticRenderer(root);

  for (const [routePath, meta] of Object.entries(data.STATIC_PAGE_META)) {
    if (routePath === "/collections") {
      const index = data.collectionsIndexMeta();
      pages.push({ meta: index, body: collectionsIndexBody(index, data), page: "Collections" });
    } else if (routePath === "/about") {
      pages.push({ meta, body: aboutBody(meta, data), page: "About" });
    } else if (routePath === "/") {
      const home = data.homeMeta(data.allOpportunities.length);
      // The hero's counts and upcoming deadlines, so it draws before the catalogue loads.
      pages.push({ meta: home, body: homeBody(home, data), page: "Index", extraHead: data.pageDataTag(data.homeTop()) });
    } else {
      const rendered = SSR_PAGES[routePath] ? ssrBody(renderer.renderStaticPage(routePath)) : null;
      pages.push({ meta, body: rendered ?? staticBody(meta, data), page: STATIC_PAGE_SOURCES[routePath] });
    }
  }
  pages.push({ meta: data.statesIndexMeta(), body: statesIndexBody(data), page: "StatesIndex" });
  pages.push({ meta: data.programsIndexMeta(), body: programsIndexBody(data), page: "ProgramsIndex" });
  for (const f of data.PROGRAM_FAMILIES) {
    const page = familyPageData(f, data);
    // In-app visits have no embedded data; the page fetches this file instead.
    const file = path.join(distDir, data.familyDataUrl(f.slug));
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, JSON.stringify(page), "utf8");
    pages.push({ meta: data.programFamilyMeta(f), body: programFamilyBody(f, page), page: "ProgramFamily", extraHead: data.pageDataTag(page) });
  }
  for (const h of data.stateHubs()) {
    pages.push({ meta: data.stateMeta(h), body: stateBody(h, data), page: "StateHub", extraHead: data.hubTopTag(data.stateTop(h)) });
  }
  for (const g of data.GUIDES) {
    pages.push({ meta: data.guideMeta(g), body: guideBody(g, data), page: "Guide", extraHead: data.pageDataTag(data.guideTop(g)) });
  }
  for (const hub of data.SUB_HUBS) {
    pages.push({ meta: data.subHubMeta(hub), body: subHubBody(hub, data), page: "SubHub", extraHead: data.hubTopTag(data.subHubTop(hub)) });
  }
  for (const c of data.curatedCollections) {
    pages.push({ meta: data.collectionMeta(c), body: collectionBody(c, data), page: "SharedCollection" });
  }
  pages.push({ meta: data.remoteMeta(), body: remoteBody(data), page: "RemoteNationwide" });
  pages.push({ meta: data.deadlinesMeta(), body: deadlinesBody(data), page: "Deadlines" });
  pages.push({ meta: data.nycMeta(), body: nycBody(data), page: "NycPrograms" });
  for (const slug of data.CATEGORY_SLUGS) {
    pages.push({ meta: data.categoryMeta(slug), body: categoryBody(slug, data), page: "Category", extraHead: data.hubTopTag(data.categoryTop(slug)) });
  }
  for (const opp of data.allOpportunities) {
    // The listing's own record, so the page draws its top panel before the catalogue
    // loads; hub pages (above) embed their at-a-glance text the same way.
    pages.push({
      meta: data.opportunityMeta(opp),
      body: opportunityBody(opp, data),
      page: "OpportunityDetail",
      extraHead: data.listingDataTag(opp) + data.chapterDetailTag(opp.id, data.CHAPTER_DETAILS[opp.id]),
    });
  }

  let written = 0;
  let noindexed = 0;

  for (const { meta, body, extraHead, page } of pages) {
    const preloads = preloadsFor(page);
    const html = renderPage(
      template,
      headFor(meta) + (preloads ? `\n  ${preloads}` : "") + (extraHead ? `\n  ${extraHead}` : ""),
      body,
    );
    const outPath =
      meta.path === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, meta.path, "index.html");

    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, html, "utf8");
    written++;
    if (meta.noindex) noindexed++;
  }

  // 404.html sits at the dist root, which is where both Cloudflare Pages and
  // Netlify look for it. It is deliberately not in `pages`: it must never reach
  // allRoutes() or the sitemap.
  const nf = notFoundMeta();
  await fs.writeFile(
    path.join(distDir, "404.html"),
    renderPage(template, headFor(nf) + (preloadsFor("NotFound") ? `\n  ${preloadsFor("NotFound")}` : ""), notFoundBody(data)),
    "utf8",
  );

  const redirects = await writeRedirects(distDir, data);
  await writeRedirectPages(distDir, data);
  await writeLlmsFiles(root, distDir, data);

  return { written, noindexed, indexable: written - noindexed, redirects, listings: data.allOpportunities.filter((o) => data.isOpportunityIndexable(o)).length };
}
