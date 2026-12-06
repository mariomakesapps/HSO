import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { allOpportunities } from "@/data/opportunities";
import { HERO_FIELDS, listingDataTag } from "@/lib/embeddedListing";

describe("embedded listing record", () => {
  it("embeds exactly the top panel's fields, as JSON that cannot close its script tag", () => {
    const o = { ...allOpportunities[0], blurb: "A </script><b>test</b>" };
    const tag = listingDataTag(o);
    const json = tag.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, "");
    expect(json).not.toContain("<");
    const parsed = JSON.parse(json);
    expect(parsed.blurb).toBe(o.blurb);
    expect(Object.keys(parsed).every((k) => (HERO_FIELDS as readonly string[]).includes(k))).toBe(true);
    expect(parsed.id).toBe(o.id);
  });

  it("keeps the listing page's first paint free of the catalogue", () => {
    // OpportunityDetail.tsx draws the top panel before the catalogue loads; a static
    // import of a catalogue module here would put the ~400 KB chunk back in front of it.
    const src = readFileSync(path.join(__dirname, "../pages/OpportunityDetail.tsx"), "utf8");
    const staticImports = [...src.matchAll(/^import\s+(?!type\b)[^;]*?from\s+"([^"]+)"/gm)].map((m) => m[1]);
    const heavy = staticImports.filter((m) =>
      /@\/data\/(opportunities|listingDates|listingSeoOverrides|opportunityDetails|removedOpportunities)$|@\/lib\/(pageMeta|related|listingContent|listingSeo)$|OpportunityDetailBody/.test(m),
    );
    expect(heavy).toEqual([]);
  });
});
