import { describe, expect, it } from "vitest";
import { buildLlms } from "../../scripts/llms.mjs";
import { allOpportunities } from "@/data/opportunities";
import { isOpportunityIndexable } from "@/lib/pageMeta";
import { CATEGORY_META, CATEGORY_SLUGS } from "@/lib/categories";
import { SUB_HUBS, subHubPath } from "@/lib/subHubs";
import { GUIDE_LINKS } from "@/lib/siteLinks";
import { curatedCollections } from "@/data/curatedCollections";
import { todayIso } from "@/lib/listingSeo";

const out = buildLlms({
  allOpportunities,
  isOpportunityIndexable,
  CATEGORY_META,
  CATEGORY_SLUGS,
  SUB_HUBS,
  subHubPath,
  GUIDE_LINKS,
  curatedCollections,
  todayIso,
}) as { llms: string; full: string; listed: number };

describe("llms.txt", () => {
  it("follows the llms.txt shape: one H1, a summary blockquote, then sections", () => {
    const lines = out.llms.split("\n");
    expect(lines[0]).toMatch(/^# /);
    expect(lines.filter((l) => l.startsWith("# "))).toHaveLength(1);
    expect(out.llms).toMatch(/\n> .+\n/);
    expect(out.llms).toContain("## Optional");
  });

  it("uses only absolute links and fills every count", () => {
    for (const text of [out.llms, out.full]) {
      expect(text).not.toMatch(/\]\(\/|\{n\}|\{free\}/);
    }
  });

  it("lists exactly the indexable listings in the full catalogue", () => {
    const listed = out.full.match(/^### /gm)?.length ?? 0;
    expect(listed).toBe(allOpportunities.filter(isOpportunityIndexable).length);
    expect(listed).toBe(out.listed);
  });
});
