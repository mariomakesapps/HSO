/* Final review of 2026-11-29. Removes four paid for-profit programs whose organizers
   are not institutions and that market through "nominations" or paid competitions, and
   fixes two blurbs whose wording would go stale, and retires the New York City after-school
   directory import. Each change has its reason above it. */

import type { Opportunity } from "@/data/opportunities";

export const NOV29_FIXES: Record<string, Partial<Opportunity>> = {
  // Existing listing text (checked against morehead-cain.org earlier): "Candidates apply to Carolina by October 15, 2026 for Early Action or January 1, 2027 for Regular Decision". The future Regular Decision date becomes the listing deadline.
  "morehead-cain": {"deadline": "2027-01-01", "blurb": "Full merit scholarship to the University of North Carolina at Chapel Hill covering tuition, housing and four funded summer experiences. Students are considered by applying to Carolina by the Regular Decision deadline of January 1, 2027 (the Early Action deadline was October 15, 2026); school nomination is a separate earlier route."},
  // Wording only: "is open now" removed so the text stays true after the deadline; facts unchanged.
  "leda-scholars-program": {"blurb": "Completely free five-week residential summer at Princeton and Yale for 100 public high school juniors, covering college prep, leadership training, college guidance and SAT/ACT prep, followed by years of support. Applicants need a 3.5+ unweighted GPA and household income of $90,000 or less, and must be U.S. citizens, permanent residents or DACA recipients. Part I of the Summer 2027 application is due December 9, 2026."},
};

export const NOV29_REMOVED: Record<string, string> = {
  // The old national Future City listing now has a live replacement for its high school track:
  // send its URL there rather than to the competitions hub (was set in the October review).
  "future-city": "/opportunities/national-engineers-week-future-city-competition-discovere-future",
  // Removed in the 2026-11-29 listing cleanup (commit "Clean up Listings and remove Weak Links").
  // The spring early-registration copy already redirected to the main Columbia listing, so both now go to the hub.
  "columbia-precollege-ay-weekend": "/categories/summer-programs",
  "columbia-precollege-ay-weekend-early": "/categories/summer-programs",
  // Fall and spring rounds of the same Delaware Academy of Medicine internship; the summer round stays.
  "delamed-dpha-fall": "/opportunities/delamed-dpha-summer",
  "delamed-dpha-spring": "/opportunities/delamed-dpha-summer",
  // Same program added twice by two parallel updates; the Nov 19 copy redirects to the earlier-published listing.
  "florida-state-university-young-scholars-program-ysp": "/opportunities/florida-state-university-office-for-stem-teaching-activities-you",
  "university-of-kentucky-markey-cancer-center-healthcare-experienc": "/opportunities/university-of-kentucky-markey-cancer-center-summer-health-experi",
  // National Student Leadership Conference: a paid, for-profit leadership conference sold largely through 'nomination' marketing. Removed in the final review as not meeting HSO's bar for institution-run opportunities.
  "nslc": "/categories/summer-programs",
  // Envision (National Youth Leadership Forum): paid for-profit programs sold through educator 'nominations'. Removed in the final review.
  "envision": "/categories/summer-programs",
  // BioResearch Academy: a small private company with no institutional host or track record on its site. Removed in the final review.
  "bioresearch-academy-bioresearch-academy": "/categories/summer-programs",
  // SARC (researchcomp.org): a paid 'research competition' from an organizer with no named institution behind it. Removed in the final review.
  "sarc-high-school-academic-research-competition-sarc": "/categories/competitions",
};

/**
 * Whole bulk imports retired in the final review, by id prefix, and where their URLs
 * now go. The New York City DYCD after-school directory import (1,200+ ids over its
 * history): ages 6 and up, one boilerplate sentence each and a link to a city data
 * table rather than a program page. The real New York programs (other ids) stay.
 */
export const NOV29_RETIRED_PREFIXES: Record<string, string> = {
  "nyc-dycd-": "/nyc-programs-for-high-school-students",
};
