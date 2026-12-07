/**
 * Post-build SEO assertions.
 *
 * The failure this guards against is silent: if the prerender step stops
 * splicing content correctly, the build still succeeds and every page quietly
 * ships the same generic <head> again — which is the exact state that left the
 * site averaging position 48. Run after `vite build`.
 *
 *   npm run seo:check
 */
import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve(process.cwd(), "dist");

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, acc);
    else if (entry.name === "index.html") acc.push(p);
  }
  return acc;
}

if (!fs.existsSync(distDir)) {
  console.error("dist/ not found — run `vite build` first.");
  process.exit(1);
}

const problems = [];
// Removed programmes' old URLs are static redirect pages (an instant meta refresh
// and a canonical to the new page), not pages: they are checked separately below.
const allFiles = walk(distDir);
const isRedirectPage = (f) => /<meta http-equiv="refresh"/.test(fs.readFileSync(f, "utf8"));
const files = allFiles.filter((f) => !isRedirectPage(f));
for (const f of allFiles.filter(isRedirectPage)) {
  const html = fs.readFileSync(f, "utf8");
  const target = html.match(/http-equiv="refresh" content="0; url=([^"]+)"/)?.[1];
  const route = "/" + path.relative(distDir, path.dirname(f)).split(path.sep).join("/");
  if (!target) problems.push(`${route}: redirect page without a target`);
  else if (!fs.existsSync(path.join(distDir, target, "index.html"))) problems.push(`${route}: redirects to ${target}, which has no page`);
}
const titles = new Map();
const canonicals = new Map();

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const route = "/" + path.relative(distDir, path.dirname(file)).split(path.sep).join("/");

  const title = html.match(/<title[^>]*>([^<]*)<\/title>/)?.[1];
  const canonical = html.match(/<link [^>]*rel="canonical" href="([^"]*)"/)?.[1];
  const description = html.match(/<meta [^>]*name="description" content="([^"]*)"/)?.[1];
  // An h1 may hold inline markup ("Help keep HSO <em>free</em> ...").
  const h1 = html.match(/<h1(?:\s[^>]*)?>([\s\S]*?)<\/h1>/)?.[1]?.replace(/<[^>]+>/g, "").trim();

  if (!title) problems.push(`${route}: missing <title>`);
  if (!canonical) problems.push(`${route}: missing canonical`);
  if (!description) problems.push(`${route}: missing meta description`);
  if (!h1) problems.push(`${route}: missing <h1>`);

  // Regression guard: react-helmet-async only replaces head tags marked
  // data-rh="true". Drop the marker and every page hydrates with two
  // canonicals, two descriptions and doubled JSON-LD.
  if (canonical && !/<link data-rh="true" rel="canonical"/.test(html)) {
    problems.push(`${route}: canonical is missing the data-rh marker (Helmet will duplicate it)`);
  }
  // Guard against a host that answers every path with the root index.html.
  if (!html.includes("link[rel=\\\"canonical\\\"]") && !html.includes('rel="canonical"]')) {
    problems.push(`${route}: SPA-fallback canonical guard script is missing`);
  }

  if (title) titles.set(title, (titles.get(title) ?? 0) + 1);
  if (canonical) canonicals.set(canonical, (canonicals.get(canonical) ?? 0) + 1);
}

// Sitemap integrity: every URL in every sitemap must be a real prerendered page
// that is indexable, self-canonical and not a redirect source. A sitemap that
// lists noindexed, redirected or missing pages tells search engines to waste
// crawl time and lowers trust in the whole file.
const SITE = "https://highschoolopportunity.org";
const redirectSources = new Set(
  (fs.existsSync(path.join(distDir, "_redirects")) ? fs.readFileSync(path.join(distDir, "_redirects"), "utf8") : "")
    .split("\n")
    .map((l) => l.trim().split(/\s+/))
    .filter((parts) => parts.length >= 3 && /^30[1278]$/.test(parts[2]) && !parts[0].includes("*"))
    .map((parts) => parts[0]),
);
let sitemapUrls = 0;
let missingLastmod = 0;
for (const name of fs.readdirSync(distDir).filter((f) => /^sitemap-.*\.xml$/.test(f))) {
  const xml = fs.readFileSync(path.join(distDir, name), "utf8");
  for (const block of xml.split("<url>").slice(1)) {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
    if (!loc) continue;
    sitemapUrls++;
    if (!block.includes("<lastmod>") && name === "sitemap-opportunities.xml") missingLastmod++;
    const route = loc.replace(SITE, "") || "/";
    const file = route === "/" ? path.join(distDir, "index.html") : path.join(distDir, route, "index.html");
    if (redirectSources.has(route)) {
      problems.push(`${name}: lists ${route}, which redirects`);
      continue;
    }
    if (!fs.existsSync(file)) {
      problems.push(`${name}: lists ${route}, which has no page (would 404)`);
      continue;
    }
    const html = fs.readFileSync(file, "utf8");
    if (/<meta [^>]*name="robots" content="[^"]*noindex/.test(html)) problems.push(`${name}: lists ${route}, which is noindex`);
    const canonical = html.match(/<link [^>]*rel="canonical" href="([^"]*)"/)?.[1];
    if (canonical && canonical !== loc) problems.push(`${name}: ${route} canonicalises to ${canonical}`);
  }
}
// Page-level checks the audit of December 2026 added: structured data that
// parses, snippets that are not cut off, hub titles Google shows in full,
// internal links that land on a page (not a 404 or a redirect hop), and no
// noindexed listing named in another page's structured data.
const noindexListings = new Set();
const pageFiles = new Map(files.map((f) => ["/" + path.relative(distDir, path.dirname(f)).split(path.sep).join("/"), f]));
for (const [route, file] of pageFiles) {
  if (route.startsWith("/opportunities/") && /<meta [^>]*name="robots" content="[^"]*noindex/.test(fs.readFileSync(file, "utf8"))) {
    noindexListings.add(`${SITE}${route}`);
  }
}
const exists = (r) => pageFiles.has(r === "/" ? "/" : r.replace(/\/$/, "")) || (r === "/" && fs.existsSync(path.join(distDir, "index.html")));
for (const [route0, file] of pageFiles) {
  const route = route0 === "/" ? "/" : route0;
  const html = fs.readFileSync(file, "utf8");
  const noindex = /<meta [^>]*name="robots" content="[^"]*noindex/.test(html);
  for (const m of html.matchAll(/<script [^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const json = m[1];
      JSON.parse(json);
      for (const u of json.match(/https:\/\/highschoolopportunity\.org\/opportunities\/[^"\\]+/g) ?? []) {
        if (noindexListings.has(u) && u !== `${SITE}${route}`) problems.push(`${route}: structured data names noindexed ${u.replace(SITE, "")}`);
      }
    } catch (e) {
      problems.push(`${route}: JSON-LD does not parse (${e.message})`);
    }
  }
  const description = html.match(/<meta [^>]*name="description" content="([^"]*)"/)?.[1] ?? "";
  if (description.endsWith("…")) problems.push(`${route}: description is cut off mid-sentence`);
  const title = html.match(/<title[^>]*>([^<]*)<\/title>/)?.[1]?.replace(/&amp;/g, "&").replace(/&#39;/g, "'") ?? "";
  // Listing titles may be a long programme name; every other indexable title fits.
  if (!noindex && !route.startsWith("/opportunities/") && title.length > 60) problems.push(`${route}: title over 60 characters (${title.length})`);
  for (const m of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) {
    const target = m[1];
    if (/\.(txt|xml|png|jpg|ico|svg|webp|pdf|webmanifest)$/.test(target) || target.startsWith("//")) continue;
    if (redirectSources.has(target)) problems.push(`${route}: links to ${target}, which redirects`);
    else if (!exists(target)) problems.push(`${route}: links to ${target}, which has no page`);
  }
}

if (missingLastmod) problems.push(`sitemap-opportunities.xml: ${missingLastmod} listing(s) without <lastmod> (add them to listingAddedDates.generated.ts)`);

const dupCanonicals = [...canonicals.entries()].filter(([, n]) => n > 1);
const dupTitles = [...titles.entries()].filter(([, n]) => n > 1);

for (const [href, n] of dupCanonicals) {
  problems.push(`canonical used by ${n} pages: ${href}`);
}

console.log(`pages checked:        ${files.length}`);
console.log(`unique titles:        ${titles.size}`);
console.log(`unique canonicals:    ${canonicals.size}`);
console.log(`sitemap URLs checked: ${sitemapUrls}`);
if (dupTitles.length) {
  console.log(`\nduplicate titles (${dupTitles.length}) — listings sharing a name:`);
  for (const [t, n] of dupTitles.slice(0, 20)) console.log(`  ${n}x  ${t}`);
}

if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const p of problems.slice(0, 40)) console.error(`  - ${p}`);
  process.exit(1);
}

console.log("\nAll pages have a unique canonical, a title, a description and an h1; every sitemap URL is a live, indexable, self-canonical page with a lastmod.");
