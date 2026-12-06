import { describe, expect, it } from "vitest";
import { allOpportunities } from "@/data/opportunities";
import { detailFor } from "@/data/opportunityDetails";

const byId = (id: string) => allOpportunities.find((o) => o.id === id)!;

describe("cost field agrees with the verified cost text", () => {
  it("a school-paid entry fee is Paid (USABO, like the AMC and AIME)", () => {
    expect(detailFor("usabo")?.cost).toMatch(/\$125 registration fee/);
    expect(byId("usabo").cost).toBe("Paid");
    expect(byId("amc").cost).toBe("Paid");
  });

  it("internships whose official page says they pay are Stipend", () => {
    expect(byId("the-brooklyn-district-attorney-s-office-high-school-internship").cost).toBe("Stipend");
    expect(byId("salk-institute-for-biological-studies-salk-education-outreach-hi").cost).toBe("Stipend");
  });

  it("IChO's fee is per national team, so the listing stays Free and says so", () => {
    expect(byId("icho").cost).toBe("Free");
    expect(detailFor("icho")?.cost).toMatch(/each national team, not for each student/);
  });

});
