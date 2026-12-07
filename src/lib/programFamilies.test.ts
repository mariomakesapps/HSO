import { describe, expect, it } from "vitest";
import { allOpportunities } from "@/data/opportunities";
import { allRoutes, programFamilyMembers } from "@/lib/pageMeta";
import { PROGRAM_FAMILIES, programFamiliesFor, programFamilyPath } from "@/lib/programFamilies";
import { listingHubLinks } from "@/lib/related";

describe("national programs by state (/programs)", () => {
  it("every family lists its state programs and is a sitemap route", () => {
    const routes = new Set(allRoutes().map((r) => r.path));
    expect(routes.has("/programs")).toBe(true);
    for (const f of PROGRAM_FAMILIES) {
      expect(programFamilyMembers(f).length, f.slug).toBeGreaterThan(10);
      expect(routes.has(programFamilyPath(f)), f.slug).toBe(true);
    }
  });

  it("the national listing is not counted as one of its own state programs", () => {
    for (const f of PROGRAM_FAMILIES) {
      if (f.nationalId) expect(programFamilyMembers(f).some((o) => o.id === f.nationalId), f.slug).toBe(false);
    }
  });

  it("a state chapter links to its family page, and a combined Boys & Girls State to both", () => {
    const alabama = allOpportunities.find((o) => o.id === "the-american-legion-department-of-alabama-alabama-boys-state")!;
    expect(listingHubLinks(alabama).map((l) => l.href)).toContain("/programs/boys-state");
    const california = allOpportunities.find((o) => o.title === "California Boys & Girls State")!;
    expect(programFamiliesFor(california).map((f) => f.slug)).toEqual(["boys-state", "girls-state"]);
  });
});
