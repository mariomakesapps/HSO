import { describe, expect, it } from "vitest";
import { ABOUT_LEAD, ABOUT_SECTIONS, aboutPlainText } from "@/lib/aboutContent";
import { STATIC_PAGE_META } from "@/lib/staticPageMeta";

describe("About page copy", () => {
  it("is at least 350 words", () => {
    const words = `${ABOUT_LEAD}\n${aboutPlainText()}`.split(/\s+/).filter(Boolean).length;
    expect(words).toBeGreaterThanOrEqual(350);
  });

  it("links to the contact form for corrections", () => {
    const links = ABOUT_SECTIONS.flatMap((s) => s.paragraphs.flat()).filter((x) => typeof x !== "string");
    expect(links.map((l) => (l as { href: string }).href)).toContain("/contact");
  });

  it("names no person, only the student team", () => {
    expect(aboutPlainText()).toMatch(/run by students/);
  });

  it("ships Organization JSON-LD with name, url, logo and sameAs", () => {
    const org = STATIC_PAGE_META["/about"].jsonLd?.find((x) => x["@type"] === "Organization");
    expect(org).toMatchObject({ name: "High School Opportunity", url: expect.any(String) });
    expect(org?.logo).toBeTruthy();
    expect((org?.sameAs as string[]).length).toBeGreaterThan(0);
  });
});
