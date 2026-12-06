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
});
