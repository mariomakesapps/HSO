import { describe, expect, it } from "vitest";
import { allOpportunities } from "@/data/opportunities";
import { REMOVED_OPPORTUNITY_REDIRECTS } from "@/data/removedOpportunities";
import { GENERATED_DETAILS } from "@/data/opportunityDetails.generated";

describe("catalogue integrity", () => {
  it("gives every listing a unique id, so no two records compete for one page", () => {
    const seen = new Map<string, number>();
    for (const o of allOpportunities) seen.set(o.id, (seen.get(o.id) ?? 0) + 1);
    expect([...seen.entries()].filter(([, n]) => n > 1).map(([id]) => id)).toEqual([]);
  });

  it("never redirects a removed listing to another removed listing", () => {
    const live = new Set(allOpportunities.map((o) => o.id));
    const broken = Object.entries(REMOVED_OPPORTUNITY_REDIRECTS)
      .filter(([, to]) => to.startsWith("/opportunities/"))
      .filter(([, to]) => !live.has(to.slice("/opportunities/".length)));
    expect(broken).toEqual([]);
  });

  it("does not list a removed listing", () => {
    const listed = allOpportunities.filter((o) => o.id in REMOVED_OPPORTUNITY_REDIRECTS).map((o) => o.id);
    expect(listed).toEqual([]);
  });

  it("only keeps long-form detail for live listings, in HSO's plain style", () => {
    const live = new Set(allOpportunities.map((o) => o.id));
    expect(Object.keys(GENERATED_DETAILS).filter((id) => !live.has(id))).toEqual([]);
    const text = Object.values(GENERATED_DETAILS).flatMap((d) => [...d.body, d.eligibility ?? "", d.cost ?? "", ...(d.howToApply ?? [])]);
    expect(text.filter((t) => /\byou(r)?\b|\u2014/i.test(t))).toEqual([]);
  });
});
