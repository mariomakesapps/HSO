/**
 * The About page's text, shared by the page (src/pages/About.tsx) and the
 * prerender (scripts/prerender.mjs), so the HTML crawlers get and the page
 * visitors see say the same thing.
 *
 * Every statement here describes something the site or its data actually does:
 * official links on every listing, dated catalogue updates with the official
 * wording each correction rests on (src/data/hsoUpdate*.generated.ts), removed
 * listings redirecting to a category page (removedOpportunities.ts), the
 * link check (scripts/check-urls.mjs, repair-missing-opportunity-links.mjs),
 * the "Last checked" date on listing pages (listingDates.ts), the contact and
 * submit forms, the Hack Club fiscal sponsorship (Donate page), and the 2026
 * Congressional App Challenge award (NY-9 ceremony slide and certificates, shown
 * by the founders on 2026-12-09). "Why HSO exists" is the founders' own account
 * of why they built it (2026-12-09); its links point to the pages that serve that
 * aim. Keep it that way when editing: no claims the code, data or a record of the
 * award cannot back.
 *
 * A paragraph is a list of pieces: plain text, or an internal link.
 */
export type AboutPiece = string | { href: string; label: string };

export interface AboutSection {
  heading: string;
  paragraphs: AboutPiece[][];
}

/** The page's opening line, under the heading. */
export const ABOUT_LEAD =
  "We started HSO because the best opportunities are often hidden in PDFs, departmental pages, and word-of-mouth. Students with the most resources find them. We want every motivated student to have the same map.";

export const ABOUT_SECTIONS: AboutSection[] = [
  {
    heading: "Why HSO exists",
    paragraphs: [
      [
        "Where you go to high school shapes what you hear about. At well-funded schools, a college office or a bulletin board down the hall posts research internships, summer programs and scholarships every week, and counselors and alumni point students to the ones worth applying to. At many schools with fewer resources, and in towns and neighborhoods far from universities and labs, nobody is collecting that list. Students miss programs they could have applied to, simply because no one told them.",
      ],
      [
        "HSO exists to even that out. We gather those opportunities in one free place that any student can search, whatever school they attend and wherever they live, with no account needed. Every listing says what it costs, because cost is often what stops a student from applying, and many programs are free or pay students a stipend. You can look for programs ",
        { href: "/states", label: "in your state" },
        ", find ",
        { href: "/remote", label: "online and nationwide programs" },
        " open to students anywhere, or start with ",
        { href: "/guides/best-free-summer-programs", label: "the best free summer programs" },
        ".",
      ],
    ],
  },
  {
    heading: "What HSO is and who it's for",
    paragraphs: [
      [
        "High School Opportunity (HSO) is a free directory of internships, research programs, summer programs, scholarships, competitions and fellowships for high school students in the United States. Programs come from universities, hospitals, national labs, government agencies, nonprofits, companies and competition organizers.",
      ],
      [
        "It's for students in grades 9 to 12 who want to find something worth applying to, and for the parents, teachers and counselors who help them look. You can search and filter the whole catalogue without an account. A free account lets you save listings and build your own collections.",
      ],
      [
        "We don't run any of the programs we list. HSO points you to them. Every listing links to the program's official page, and that page is where you apply.",
      ],
    ],
  },
  {
    heading: "Who runs HSO",
    paragraphs: [
      [
        "HSO is run by students. It was built by Mario Meraja and Tahmidul Goffar, and a small student team finds programs, checks listings and keeps the site going. HSO is fiscally sponsored by The Hack Foundation (Hack Club), a 501(c)(3) nonprofit, and donations go through HCB, Hack Club's platform for student-led projects. ",
        { href: "/donate", label: "Read about donating and sponsorship" },
        ". If you're a student and want to help, see the ",
        { href: "/volunteer", label: "unpaid, remote HSO internships" },
        ".",
      ],
      [
        "In 2026 HSO won first place in New York's 9th Congressional District in the ",
        { href: "/opportunities/congressional-app", label: "Congressional App Challenge" },
        ", the competition for student-built apps that members of Congress run in their districts. The award was presented by Representative Yvette D. Clarke.",
      ],
    ],
  },
  {
    heading: "How listings are found and checked",
    paragraphs: [
      [
        "The team looks for programs on university, lab, hospital, nonprofit and competition websites, and anyone can ",
        { href: "/submit", label: "submit an opportunity" },
        ". Submissions are saved for review, and a program is only listed with a link to its official page.",
      ],
      [
        "Dates, costs, stipends and eligibility come from that official page. When we correct a listing, we check it against the official page and keep a note of the wording the change is based on. Since October 2026 the catalogue has been updated in dated batches at least once a week.",
      ],
      [
        "If a program hasn't posted its next dates yet, the listing leaves them out rather than guessing, and a deadline that has passed is marked as passed. We also run a link check across the catalogue and flag links that need a closer look. When an official page stops describing a program, the listing comes down and its address redirects to the closest category page. Each listing shows the date it was last checked, where we have one.",
      ],
    ],
  },
  {
    heading: "Found something wrong?",
    paragraphs: [
      [
        "Programs change their dates and pages often, so a listing can fall behind. If you spot an outdated deadline, a broken link or a wrong detail, tell us through the ",
        { href: "/contact", label: "contact and corrections form" },
        ". Include the listing's link and, if you can, the official page that shows the right information. Reports are saved for the team, and a correction is checked against the official page before the listing changes.",
      ],
    ],
  },
];

/**
 * Photos from the 2026 Congressional App Challenge awards (New York's 9th
 * District), shown under "Who runs HSO". Each is served as WebP at 640 and
 * 1280 px wide (public/images/about/, camera metadata stripped); width and
 * height are the 1280 px version's, so the page reserves the right space.
 */
export interface AboutPhoto {
  /** File name stem in /images/about/: "<stem>-640.webp" and "<stem>-1280.webp". */
  stem: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export const ABOUT_PHOTOS: AboutPhoto[] = [
  {
    stem: "hso-congressional-app-challenge-presenting",
    width: 1280,
    height: 727,
    alt: "Mario Meraja speaking into a microphone beside Tahmidul Goffar, in front of a screen announcing High School Opportunity as 1st place in the 2026 Congressional App Challenge Awards for New York's 9th District",
    caption: "Presenting HSO at the 2026 Congressional App Challenge awards for New York's 9th District.",
  },
  {
    stem: "hso-congressional-app-challenge-mario",
    width: 1280,
    height: 1040,
    alt: "Mario Meraja holding his Certificate of Special Congressional Recognition in front of the 1st place slide for High School Opportunity",
    caption: "Mario Meraja with his Certificate of Special Congressional Recognition.",
  },
  {
    stem: "hso-congressional-app-challenge-tahmidul",
    width: 1280,
    height: 960,
    alt: "Tahmidul Goffar holding his Certificate of Special Congressional Recognition and giving a thumbs-up beside the 1st place slide for High School Opportunity",
    caption: "Tahmidul Goffar with his Certificate of Special Congressional Recognition.",
  },
];

/** The section the photos follow. */
export const ABOUT_PHOTOS_AFTER = "Who runs HSO";

export const aboutPhotoSrc = (p: AboutPhoto, w: 640 | 1280) => `/images/about/${p.stem}-${w}.webp`;

/** Plain text of the About copy, for word counts and tests. */
export function aboutPlainText(): string {
  return ABOUT_SECTIONS.map((s) =>
    [s.heading, ...s.paragraphs.map((p) => p.map((x) => (typeof x === "string" ? x : x.label)).join(""))].join("\n"),
  ).join("\n");
}
