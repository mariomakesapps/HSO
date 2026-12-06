import { describe, expect, it } from "vitest";
import { allOpportunities } from "@/data/opportunities";
import { isOpportunityIndexable, listingQualityCounts, opportunityMeta } from "@/lib/pageMeta";
import { meetsListingQualityBar } from "@/lib/listingQuality";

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
});
