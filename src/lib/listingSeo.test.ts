import { describe, expect, it } from "vitest";
import { listingDescription, listingTitle, nameMentionsOrg, orgShortName, programName } from "@/lib/listingSeo";

const today = "2026-10-28";

describe("listing SEO templates", () => {
  it("adds the org when the programme name doesn't say it (Treasury)", () => {
    const t = listingTitle(
      { title: "Student Internship Program", org: "U.S. Department of the Treasury", deadline: null, opensAt: null },
      { reviewedTitle: "Student Internship Program 2026-27 | HSO", today },
    );
    expect(t).toContain("(U.S. Treasury)");
    expect(t.endsWith(" | HSO")).toBe(true);
  });

  it("keeps titles to 60 characters, dropping the org and year before the date, never the name", () => {
    const t = listingTitle(
      { title: "Headquarters Student Internship Program", org: "U.S. Department of the Treasury", deadline: "2027-01-15", opensAt: "2026-11-01" },
      { today: "2026-12-01" },
    );
    expect(t).toBe("Headquarters Student Internship Program 2027 | HSO");
    const dated = listingTitle(
      { title: "Student Internship Program", org: "U.S. Department of the Treasury", deadline: "2027-01-15", opensAt: null },
      { today },
    );
    expect(dated).toBe("Student Internship Program 2027: Deadline Jan 15 | HSO");
    // A name longer than the limit is never cut; it drops the suffix instead.
    const long = listingTitle(
      { title: "High School Summer Internship Program at a Very Long Named Research Institute", org: "Institute", deadline: null, opensAt: null },
      { today },
    );
    expect(long).toBe("High School Summer Internship Program at a Very Long Named Research Institute");
  });

  it("uses the opening date while applications are not open yet", () => {
    const t = listingTitle(
      { title: "Buffett Foundation Scholarship", org: "Susan Thompson Buffett Foundation", deadline: "2027-02-01", opensAt: "2026-11-01" },
      { today },
    );
    expect(t).toBe("Buffett Foundation Scholarship 2027: Opens Nov 1 | HSO");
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

  it("writes a description of whole sentences, at most 160 characters, without inventing prices", () => {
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
    // The first sentence already names the organiser, so no "Run by" line.
    expect(d).toBe(
      "Free summer program for grade 11 in Cambridge, Massachusetts. Apply by Dec 11, 2026. Free summer research program run by CEE at MIT.",
    );
    expect(d.length).toBeLessThanOrEqual(160);
    expect(d).not.toMatch(/\$|…/);
  });

  it("never cuts a sentence off: drops a blurb sentence that does not fit rather than truncating it", () => {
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
    expect(d).toBe(
      "Paid internship for grades 10-12 in Greenville, South Carolina. Run by Furman University. Who can apply, cost, how to apply and similar programs.",
    );
    expect(d).not.toMatch(/…$/);
  });

  it("keeps abbreviations like U.S. inside a sentence, and fills toward 140-160 characters", () => {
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
    expect(d).toBe(
      "Free-to-enter online competition for grades 9-12. Open to U.S. students in grades 9-12 at any school. Winners receive cash prizes.",
    );
  });
});
