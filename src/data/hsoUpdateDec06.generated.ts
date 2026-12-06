/* Catalogue update of 2026-12-06: cost fields corrected where they disagreed with the cost the
   listing's own verified long-form entry (opportunityDetails.generated.ts) quotes from the official
   page. Free = nothing to pay; Paid = the student or their school pays a fee or tuition;
   Stipend = participants are paid. Each change's evidence is a comment above it. */

import type { Opportunity } from "@/data/opportunities";

export const DEC06_FIXES: Record<string, Partial<Opportunity>> = {
  // https://usabo-trc.org/ | "Once you have registered, please be sure to pay the $125 registration fee/school."
  // (school-paid fee, the same as the AMC 10/12 and AIME listings, which are Paid)
  "usabo": {"cost": "Paid"},
  // https://www.brooklynda.org/internships/ | "The summer cycle provides a nominal weekly stipend."
  "the-brooklyn-district-attorney-s-office-high-school-internship": {"cost": "Stipend"},
  // https://www.salk.edu/about/education-outreach/programs/high-school-scholars/ | "an 8-week paid internship"
  // (the Summer Scholars internship is the program students apply to; Science Day stays free)
  "salk-institute-for-biological-studies-salk-education-outreach-hi": {"cost": "Stipend"},
};
