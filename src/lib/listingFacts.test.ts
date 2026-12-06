import { describe, expect, it } from "vitest";
import { allOpportunities } from "@/data/opportunities";
import { detailFor } from "@/data/opportunityDetails";
import { opportunityFaqs, opportunityMeta } from "@/lib/pageMeta";
import { howToApply, keyDates, listingGlance, listingPageFaqs, weekdayDate, whoCanApply } from "@/lib/listingContent";

const today = "2026-10-28";
const base = {
  id: "test-program",
  title: "Test Program",
  org: "Test Org",
  category: "Summer Program" as const,
  fields: ["Biology"],
  cost: "Free" as const,
  grades: [10, 11],
  location: "Boston, Massachusetts, USA",
  format: "In-person" as const,
  url: "https://www.example.org/program",
  deadline: null,
  opensAt: null,
};

describe("listing page sections", () => {
  it("writes real dates, and leaves the key dates out when none is posted", () => {
    expect(keyDates(base, today)).toEqual([]);
    expect(weekdayDate("2027-01-25")).toBe("Monday, January 25, 2027");
    expect(keyDates({ ...base, opensAt: "2026-12-01", deadline: "2027-01-15" }, today)).toEqual([
      "Applications open Tuesday, December 1, 2026.",
      "The deadline is Friday, January 15, 2027.",
      "That is an application window of 45 days.",
    ]);
    expect(keyDates({ ...base, deadline: "2026-10-01" }, today)[0]).toContain("The last posted deadline was October 1, 2026.");
  });

  it("builds who can apply and the glance list from the fields only", () => {
    expect(whoCanApply(base)).toEqual([
      "Test Program is for high school sophomores and juniors (grades 10 and 11). It takes place in person in Boston, Massachusetts.",
    ]);
    const glance = listingGlance(base, today, "2026-10-20");
    expect(glance.map((r) => r.label)).toEqual([
      "Organization", "Type", "Subjects", "Location", "Format", "Grades", "Cost", "Official page", "Last checked",
    ]);
    expect(glance.find((r) => r.label === "Official page")).toEqual({ label: "Official page", value: "example.org", href: base.url });
    expect(glance.find((r) => r.label === "Last checked")?.value).toBe("October 20, 2026");
  });

  it("never states an amount the catalogue does not hold", () => {
    const paid = { ...base, cost: "Paid" as const };
    const text = [...howToApply(paid, today), ...listingPageFaqs(paid, today).map((f) => f.a)].join(" ");
    expect(text).not.toMatch(/\$\d/);
    expect(howToApply(paid, today)[0]).toBe("Check that you are in grade 10 or 11 and can attend in person in Boston, Massachusetts.");
  });

  it("asks 3 to 5 questions on every listing (more only when they are all verified)", () => {
    for (const opp of allOpportunities) {
      const faqs = listingPageFaqs(opp, today);
      expect(faqs.length).toBeGreaterThanOrEqual(3);
      expect(faqs.length).toBeLessThanOrEqual(Math.max(5, detailFor(opp.id)?.faqs?.length ?? 0));
    }
    const faqs = listingPageFaqs({ ...base, cost: "Stipend", deadline: "2027-02-01" }, today);
    expect(faqs.map((f) => f.q)).toEqual([
      "When is the Test Program deadline?",
      "Is Test Program free?",
      "Who can apply to Test Program?",
      "Is Test Program in person or online?",
      "Does Test Program pay a stipend?",
    ]);
  });

  it("marks up exactly the FAQ the page shows", () => {
    for (const opp of allOpportunities) {
      const ld = opportunityMeta(opp).jsonLd?.find((j) => j["@type"] === "FAQPage") as
        | { mainEntity: { name: string; acceptedAnswer: { text: string } }[] }
        | undefined;
      const shown = opportunityFaqs(opp);
      expect(ld?.mainEntity.map((q) => q.name)).toEqual(shown.map((f) => f.q));
      expect(ld?.mainEntity.map((q) => q.acceptedAnswer.text)).toEqual(shown.map((f) => f.a));
    }
  });
});
