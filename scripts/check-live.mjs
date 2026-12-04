#!/usr/bin/env node
/**
 * Checks that the live host serves real status codes (the SEO report's Task 1.1).
 * Run from your own computer after publishing or moving hosts:
 *
 *   npm run check:live
 *
 * Every line must say PASS. On Lovable's built-in hosting the redirect and 404
 * lines fail, because that host ignores _redirects and vercel.json.
 */
const SITE = process.argv[2] ?? "https://highschoolopportunity.org";

const checks = [
  { path: "/opportunities/ai4all", expect: [301, 308], note: "removed listing redirects permanently" },
  { path: "/opportunities/nyc-dycd-out-of-school-time-george-conliffe-center", expect: [301, 308], note: "retired NYC row redirects" },
  { path: "/opportunities/this-is-fake-123", expect: [404], note: "unknown listing is a real 404" },
  { path: "/this-is-fake-123", expect: [404], note: "unknown page is a real 404" },
  { path: "/opportunities/nasa-moon-base-challenge", expect: [200], note: "live listing" },
  { path: "/categories/summer-programs", expect: [200], note: "category page" },
  { path: "/robots.txt", expect: [200], note: "robots.txt" },
  { path: "/sitemap.xml", expect: [200], note: "sitemap" },
  { path: "/llms.txt", expect: [200], note: "llms.txt" },
];

let failed = 0;
for (const c of checks) {
  const res = await fetch(SITE + c.path, { redirect: "manual" });
  const ok = c.expect.includes(res.status);
  if (!ok) failed++;
  const where = res.headers.get("location") ? ` -> ${res.headers.get("location")}` : "";
  console.log(`${ok ? "PASS" : "FAIL"}  ${res.status}${where}  ${c.path}  (${c.note}; expected ${c.expect.join(" or ")})`);
}
console.log(failed ? `\n${failed} check(s) failed.` : "\nAll checks passed.");
process.exitCode = failed ? 1 : 0;
