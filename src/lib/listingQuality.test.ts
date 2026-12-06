import { describe, expect, it } from "vitest";
import { allOpportunities } from "@/data/opportunities";
import { isOpportunityIndexable, listingQualityCounts, opportunityMeta } from "@/lib/pageMeta";
import { meetsListingQualityBar } from "@/lib/listingQuality";
import { STATE_CHAPTER_COPIES } from "@/data/stateChapterCopies";

/** 5-word shingles of a description, for near-duplicate checks. */
function shingles(text: string): Set<string> {
  const w = text.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
  const out = new Set<string>();
  for (let i = 0; i + 5 <= w.length; i++) out.add(w.slice(i, i + 5).join(" "));
  return out;
}

describe("listing content bar", () => {
  it("noindexes a listing with a short description and no verified entry", () => {
    const bays = allOpportunities.find((o) => o.id === "ucsf-bay-area-youth-science")!;
    expect(meetsListingQualityBar(bays)).toBe(false);
    expect(opportunityMeta(bays).noindex).toBe(true);
  });

  it("never asks Google to index a listing under the bar", () => {
    for (const o of allOpportunities) if (isOpportunityIndexable(o)) expect(meetsListingQualityBar(o)).toBe(true);
  });

  it("pulls well under 40% of otherwise indexable listings", () => {
    const { eligible, fail } = listingQualityCounts();
    expect(fail / eligible).toBeLessThan(0.4);
  });

  it("indexes no listing whose description is a near copy of another indexable one", () => {
    // Templated state-chapter copy (the same paragraph, state name swapped) goes on
    // STATE_CHAPTER_COPIES; a chapter with its own description comes off it.
    const indexable = allOpportunities.filter((o) => isOpportunityIndexable(o));
    const sets = indexable.map((o) => shingles(o.blurb));
    const owners = new Map<string, number[]>();
    sets.forEach((set, i) => set.forEach((x) => owners.set(x, [...(owners.get(x) ?? []), i])));
    const shared = new Map<string, number>();
    for (const ids of owners.values()) {
      if (ids.length < 2 || ids.length > 60) continue;
      for (let a = 0; a < ids.length; a++) for (let b = a + 1; b < ids.length; b++) {
        const k = `${ids[a]},${ids[b]}`;
        shared.set(k, (shared.get(k) ?? 0) + 1);
      }
    }
    const copies: string[] = [];
    for (const [k, n] of shared) {
      const [a, b] = k.split(",").map(Number);
      if (n / (sets[a].size + sets[b].size - n) >= 0.6) copies.push(`${indexable[a].id} ~ ${indexable[b].id}`);
    }
    expect(copies).toEqual([]);
  });

  it("lists only real listings as state-chapter copies", () => {
    const ids = new Set(allOpportunities.map((o) => o.id));
    for (const id of STATE_CHAPTER_COPIES) expect(ids.has(id)).toBe(true);
  });
});
