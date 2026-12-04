#!/usr/bin/env node
/**
 * Tell Bing (and the other IndexNow engines: Yandex, Seznam, Naver, Yep) which
 * pages changed, so they recrawl them within hours instead of weeks. Google does
 * not use IndexNow; it reads the sitemap's <lastmod> dates instead.
 *
 * Usage, after the site has been published (the key file must be live first):
 *   npm run indexnow                    # every URL in the sitemaps
 *   npm run indexnow -- --since 2026-12-01   # only URLs whose <lastmod> is on/after that date
 *   npm run indexnow -- --dry-run       # print what would be sent
 *
 * The key is the file public/<key>.txt, which the build copies to the site root;
 * IndexNow fetches it to confirm the submission comes from the site owner.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE = "https://highschoolopportunity.org";
const HOST = new URL(SITE).host;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const args = process.argv.slice(2);
const since = args.includes("--since") ? args[args.indexOf("--since") + 1] : null;
const dryRun = args.includes("--dry-run");

async function findKey() {
  const files = await fs.readdir(path.join(root, "public"));
  for (const f of files) {
    const m = f.match(/^([0-9a-f]{32})\.txt$/);
    if (m && (await fs.readFile(path.join(root, "public", f), "utf8")).trim() === m[1]) return m[1];
  }
  throw new Error("No IndexNow key file (public/<32 hex chars>.txt containing the same key) found.");
}

async function sitemapUrls() {
  const dir = path.join(root, "public");
  const files = (await fs.readdir(dir)).filter((f) => /^sitemap-.*\.xml$/.test(f));
  const urls = [];
  for (const f of files) {
    const xml = await fs.readFile(path.join(dir, f), "utf8");
    for (const block of xml.split("<url>").slice(1)) {
      const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
      const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
      if (!loc) continue;
      if (since && (!lastmod || lastmod.slice(0, 10) < since)) continue;
      urls.push(loc);
    }
  }
  return [...new Set(urls)];
}

const key = await findKey();
const urls = await sitemapUrls();
const extra = since ? [] : [`${SITE}/llms.txt`, `${SITE}/llms-full.txt`];
const all = [...urls, ...extra];
console.log(`${all.length} URL(s) to submit${since ? ` (lastmod on/after ${since})` : ""}.`);
if (dryRun || all.length === 0) {
  console.log(all.slice(0, 20).join("\n") + (all.length > 20 ? `\n… and ${all.length - 20} more` : ""));
  process.exit(0);
}

for (let i = 0; i < all.length; i += 10000) {
  const batch = all.slice(i, i + 10000);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key, keyLocation: `${SITE}/${key}.txt`, urlList: batch }),
  });
  // 200 = accepted, 202 = accepted and the key is still being checked.
  console.log(`Batch ${i / 10000 + 1}: HTTP ${res.status} ${res.statusText}`);
  if (res.status >= 400) {
    console.log(await res.text());
    process.exitCode = 1;
  }
}
