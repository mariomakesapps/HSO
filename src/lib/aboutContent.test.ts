import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { ABOUT_LEAD, ABOUT_PHOTOS, ABOUT_PHOTOS_AFTER, ABOUT_SECTIONS, aboutPhotoSrc, aboutPlainText } from "@/lib/aboutContent";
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

  it("says who built HSO and the award it won", () => {
    const text = aboutPlainText();
    expect(text).toMatch(/run by students/);
    expect(text).toMatch(/Mario Meraja and Tahmidul Goffar/);
    expect(text).toMatch(/first place in New York's 9th Congressional District/);
    expect(text).toMatch(/Why HSO exists/);
  });

  it("ships Organization JSON-LD with name, url, logo and sameAs", () => {
    const org = STATIC_PAGE_META["/about"].jsonLd?.find((x) => x["@type"] === "Organization");
    expect(org).toMatchObject({ name: "High School Opportunity", url: expect.any(String) });
    expect(org?.logo).toBeTruthy();
    expect((org?.sameAs as string[]).length).toBeGreaterThan(0);
    expect(org?.award).toMatch(/Congressional App Challenge/);
    expect((org?.founder as { name: string }[]).map((f) => f.name)).toEqual(["Mario Meraja", "Tahmidul Goffar"]);
  });

  it("shows the award photos after an existing section, each file present with alt text", () => {
    expect(ABOUT_SECTIONS.some((s) => s.heading === ABOUT_PHOTOS_AFTER)).toBe(true);
    for (const photo of ABOUT_PHOTOS) {
      expect(photo.alt.length, photo.stem).toBeGreaterThan(40);
      for (const w of [640, 1280] as const) {
        expect(fs.existsSync(path.join(process.cwd(), "public", aboutPhotoSrc(photo, w))), aboutPhotoSrc(photo, w)).toBe(true);
      }
    }
    const og = STATIC_PAGE_META["/about"].image!;
    expect(fs.existsSync(path.join(process.cwd(), "public", new URL(og.url).pathname))).toBe(true);
  });
});
