import { describe, expect, it } from "vitest";
import { listingDescription, listingTitle, nameMentionsOrg, orgShortName, programName } from "@/lib/listingSeo";

const today = "2026-10-28";

describe("listing SEO templates", () => {
  it("adds the org when the programme name doesn't say it (Treasury)", () => {
    const t = listingTitle(
      { title: "Headquarters Student Internship Program", org: "U.S. Department of the Treasury", deadline: null, opensAt: null },
      { reviewedTitle: "Headquarters Student Internship Program 2026-27 | HSO", today },
    );
    expect(t).toContain("(U.S. Treasury)");
    expect(t.endsWith(" | HSO")).toBe(true);
  });

  it("puts the next deadline and its year in the title", () => {
    const t = listingTitle(
      { title: "USAFA Summer Seminar", org: "United States Air Force Academy", deadline: "2027-01-15", opensAt: null },
      { today },
    );
    // The org name is too long to add (over 28 characters), so it is left out.
    expect(t).toBe("USAFA Summer Seminar 2027: Deadline Jan 15 | HSO");
  });

  it("uses the opening date while applications are not open yet", () => {
    const t = listingTitle(
      { title: "Susan Thompson Buffett Foundation Scholarship", org: "Susan Thompson Buffett Foundation", deadline: "2027-02-01", opensAt: "2026-11-01" },
      { today },
    );
    expect(t).toContain("Opens Nov 1");
    expect(t).not.toContain("(Susan Thompson");
  });

  it("never shows a deadline that has passed", () => {
    const t = listingTitle({ title: "Duke Math Meet", org: "Duke University Mathematics Union", deadline: "2026-10-25", opensAt: null }, { today });
    expect(t).toBe("Duke Math Meet: Eligibility & Cost | HSO");
    // With its facts known, an undated listing's title says what a searcher wants to know.
    const f = listingTitle(
      { title: "Duke Math Meet", org: "Duke University Mathematics Union", deadline: "2026-10-25", opensAt: null, cost: "Free", grades: [9, 10, 11, 12], category: "Competition" },
      { today },
    );
    expect(f).toBe("Duke Math Meet: Free Entry, Grades 9-12 | HSO");
  });

  it("drops a stale reviewed name in favour of the current title", () => {
    expect(programName({ title: "Science Communication Internship Program" }, "Science and Nature Program 2026 Deadline | HSO")).toBe(
      "Science Communication Internship Program",
    );
    expect(programName({ title: "High School Internship Program" }, "High School Internship Program - Lockheed Martin 2026 Deadline | HSO")).toBe(
      "High School Internship Program - Lockheed Martin",
    );
  });

  it("shortens orgs and recognises names that already include them", () => {
    expect(orgShortName("Army Educational Outreach Program (AEOP)")).toBe("AEOP");
    expect(nameMentionsOrg("Caltech Math Meet", "Caltech")).toBe(true);
    expect(nameMentionsOrg("Research Science Institute", "MIT / CEE")).toBe(false);
  });

  it("writes a facts-first description in whole sentences under 155 characters without inventing prices", () => {
    const d = listingDescription(
      {
        blurb: "Free summer research program run by CEE at MIT. Students take a week of STEM classes, then do a five-week research internship.",
        cost: "Free",
        grades: [11],
        location: "Cambridge, Massachusetts, USA",
        format: "In-person",
        deadline: "2026-12-11",
        opensAt: null,
        category: "Summer Program",
        org: "MIT / CEE",
      },
      today,
    );
    expect(d).toBe(
      "Free summer program for grade 11 in Cambridge, Massachusetts. Apply by Dec 11, 2026. Free summer research program run by CEE at MIT.",
    );
    expect(d.length).toBeLessThanOrEqual(155);
    expect(d).not.toMatch(/\$|…/);
  });

  it("never cuts a sentence off: drops the blurb rather than truncating it", () => {
    const d = listingDescription(
      {
        blurb: "A very long opening sentence that goes on and on about the program, its history, its founders, its many partners and everything else it offers students.",
        cost: "Stipend",
        grades: [10, 11, 12],
        location: "Greenville, South Carolina, USA",
        format: "In-person",
        deadline: null,
        opensAt: null,
        category: "Internship",
        org: "Furman University",
      },
      today,
    );
    expect(d).toBe("Paid internship for grades 10-12 in Greenville, South Carolina. Run by Furman University.");
    expect(d).not.toMatch(/…$/);
  });

  it("keeps abbreviations like U.S. inside the first sentence", () => {
    const d = listingDescription(
      {
        blurb: "Open to U.S. students in grades 9-12 at any school. Winners receive cash prizes.",
        cost: "Free",
        grades: [9, 10, 11, 12],
        location: "Nationwide, USA",
        format: "Online",
        deadline: null,
        opensAt: null,
        category: "Competition",
      },
      today,
    );
    expect(d).toBe("Free-to-enter online competition for grades 9-12. Open to U.S. students in grades 9-12 at any school.");
  });
});
