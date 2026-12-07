/* Catalogue update of 2026-12-07, from the state-chapter pages read for chapterDetails.generated.ts:
   - cost corrected where the chapter's own page says the delegate pays a fee. These listings shared
     the national blurb's "the sponsoring post normally covers the delegate fee", which these
     chapters' pages do not say, so that clause is dropped from their blurbs.
   - deadline added where the chapter's page gives one and the listing had none.
   Each change's evidence is a comment above it: the official page's own words. */

import type { Opportunity } from "@/data/opportunities";

const BOYS_STATE = (dept: string, tail: string) =>
  `Week-long residential programme in how state government works, run by The American Legion Department of ${dept}. Delegates build a mock state, elect officials and debate bills. ${tail}`;

export const DEC07_FIXES: Record<string, Partial<Opportunity>> = {
  // https://colegionboysstate.org/faqs/ | "Who pays for the boys to attend Colorado American Legion Boys State? Answer: The cost is to attend Colorado Boys State is $250."
  // https://colegionboysstate.org/ | "A $250 delegate registration fee is required for participation at 2027 Colorado Boys State. Online payment is to be made at the time of registration."
  // https://colegionboysstate.org/faqs/ | "When you apply to the program using the application page, the application is sent to headquarters. From there, it is assigned to your local post"
  "the-american-legion-department-of-colorado-colorado-boys-state": {
    cost: "Paid",
    blurb: BOYS_STATE("Colorado", "Students who have completed their junior year apply online and are assigned to a local American Legion post; the delegate registration fee is $250."),
  },
  // https://utahboysstate.org/ | "Program Cost: $350.00 Check or Money Order: $ 350.00 Electronic Pay: $350.00"
  "the-american-legion-department-of-utah-utah-boys-state": {
    cost: "Paid",
    blurb: BOYS_STATE("Utah", "High schools and local posts nominate students who have completed their junior year; the program cost is $350."),
  },
  // https://mdlegion.org/boysstate/ | "Application Deadline: May 1, 2027"
  "the-american-legion-department-of-maryland-maryland-boys-state": { deadline: "2027-05-01" },
  // Science Bowl regionals whose DOE regional page lists "Registration Fee: n/a" (the same reading as the
  // regionals already marked Free, such as Alaska and Colorado), so there is nothing for the school to pay.
  // https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/ (each regional's page)
  "u-s-department-of-energy-south-carolina-regional-science-bowl": { cost: "Free" },
  "u-s-department-of-energy-south-dakota-regional-science-bowl": { cost: "Free" },
  "u-s-department-of-energy-tennessee-regional-science-bowl": { cost: "Free" },
  "u-s-department-of-energy-virginia-regional-science-bowl": { cost: "Free" },
  "u-s-department-of-energy-west-virginia-regional-science-bowl": { cost: "Free" },
  "u-s-department-of-energy-wyoming-regional-science-bowl": { cost: "Free" },
  // https://www.worldfoodprize.org/youth-programs/youth-institutes/florida/ (read 2026-12-07) | "Date: July 11-16, 2027 & July 18-23, 2027 Venue: University of Florida"
  // "Applications include a response to an essay prompt, letter of recommendation, high school transcript, and applicant information."
  // "Cost: There is a $550 registration fee to participate in the Institute." "Eligibility: Eleventh and twelfth grade students are eligible to participate in the Florida Youth Institute."
  // The listing called it a free one-day institute for grades 9-12, which is how the other states' Youth Institutes run, not Florida's.
  "world-food-prize-foundation-florida-youth-institute": {
    cost: "Paid",
    grades: [11, 12],
    blurb: "World Food Prize Foundation Youth Institute at the University of Florida in Gainesville for students in grades 11 and 12, run as two six-day sessions in July. Students apply with an essay, a recommendation and a transcript, research a global food-security problem and present it to agriculture experts, and can then be invited to the Global Youth Institute in Des Moines. The registration fee is $550.",
  },
};
