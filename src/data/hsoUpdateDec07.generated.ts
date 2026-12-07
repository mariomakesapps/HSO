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
  // https://www.ksgirlsstate.org/registration1 | "There is no application process to attend." "Delegate Participation Fee: $50 – Paid directly by the delegate/family to ALA Sunflower Girls State. TOTAL TO ATTEND: $500"
  "american-legion-auxiliary-department-of-kansas-sunflower-girls-s": {
    cost: "Paid",
    blurb: "Week-long residential citizenship program run by the American Legion Auxiliary Department of Kansas at the University of Kansas. Delegates build a mock state government, campaign for office and debate legislation, and two go on to ALA Girls Nation. There is no application: students register, often with a local Auxiliary unit covering most of the $500 cost.",
  },
  // https://www.evergreengirlsstate.com/application/ | "Sponsoring Units will pay the $320 reservation fee while the applicant will be required to pay the $210 registration fee." "Independent Enrollment: Applicants pay the full $530"
  "american-legion-auxiliary-department-of-washington-evergreen-gir": {
    cost: "Paid",
    blurb: "Week-long residential citizenship program run by the American Legion Auxiliary Department of Washington at Central Washington University. Delegates build a mock state government, campaign for office and debate legislation, and two go on to ALA Girls Nation. High school juniors are usually sponsored by a local Auxiliary unit and pay $210 of the $530 cost.",
  },
  // https://www.nhboysstate.org/2026-session | "The only costs that an individual student must bear ... are his non-refundable $25.00 application fee, transportation to and from Saint Anselm College, and any desired incidentals"
  "the-american-legion-department-of-new-hampshire-new-hampshire-bo": {
    cost: "Paid",
    blurb: "Week-long residential program in how state government works, run by The American Legion Department of New Hampshire at Saint Anselm College. Delegates build a mock state, elect officials and debate bills. Students apply with a $25 fee, and community sponsors and Legion posts pay the $395 tuition.",
  },
  // https://www.wyoboysstate.org/upcoming-session/prospective-delegates/ | "The cost of attendance at Wyoming Boys' State is $400 and may be sponsored by local American Legion Posts of private sponsors."
  "the-american-legion-department-of-wyoming-wyoming-boys-state": {
    cost: "Paid",
    blurb: "Week-long residential program in how state government works, run by The American Legion Department of Wyoming at the University of Wyoming. Up to 100 high school juniors build a mock state, elect officials and debate bills. The $400 cost may be covered by a local Legion post or a private sponsor.",
  },
  // https://artscouncil.ky.gov/program/poetry-out-loud-program/ returns 404; the Arts Council's current page:
  // https://artscouncil.ky.gov/grants/poetry-out-loud-registration/ | "Poetry Out Loud Registration ... A program of the National Endowment for the Arts in partnership with the Kentucky Arts Council"
  "kentucky-arts-council-poetry-out-loud-kentucky": { url: "https://artscouncil.ky.gov/grants/poetry-out-loud-registration/" },
  // https://cse.umn.edu/bme/bme-high-school-internship-program returns the department's "404 Error Page not found"
  // (re-checked 2026-12-07), and no replacement page for a high school internship exists on the department's site.
  // Held back from the index until a current official page is found, rather than sending students to a dead link.
  "university-of-minnesota-biomedical-high-school-internship": {
    requiresReview: true,
    review_note: "Official program page returns 404 (checked 2026-12-07); no current page found.",
  },
  // https://dhcareerinstitute.org/internship-programs/high-school-summer-internships-program/ and the institute's
  // /programs/ page both return "404 - Page not Found" (re-checked 2026-12-07).
  "dartmouth-hitchcock-career-institute-high-school-foundations-sum": {
    requiresReview: true,
    review_note: "Official program page and the institute's programs page return 404 (checked 2026-12-07).",
  },
  // https://ocfa.org/Residents/FireCadetInterest.aspx now fails (502) | the authority's current page, https://ocfa.org/residents/fire-cadet-interest/:
  // "Fire Cadet Interest Eligibility The Fire Cadet Program is open to both males and females, age 16-21." "Fire Cadet Trainee Academy"
  "orange-county-fire-authority-fire-cadet-program": { url: "https://ocfa.org/residents/fire-cadet-interest/" },
  // The opportunityiowa.gov Poetry Out Loud page now redirects to Humanities Iowa, which runs the program:
  // https://humanitiesiowa.org/poetry-out-loud/ | "The Iowa state contest winner will earn a $200 award and an all-expenses paid trip to Washington, D.C."
  "humanities-iowa-and-the-university-of-iowa-office-of-community-e": { url: "https://humanitiesiowa.org/poetry-out-loud/" },
};
