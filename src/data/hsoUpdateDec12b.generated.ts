/* Catalogue update of 2026-12-12: 2027 deadlines and opening dates newly posted on the programs' official
   pages (continued re-check of listings that showed no upcoming date), and links to pages that moved.
   Each change's evidence is a comment above it: the official page and the text quoted from it. */

import type { Opportunity } from "@/data/opportunities";

export const DEC12B_FIXES: Record<string, Partial<Opportunity>> = {
  // https://plasticsurgery.stanford.edu/research/stars.html | The application and letter of recommendation are due by January 1, 2027. (Page also says: Applications for STaRS 2027 are now open. Program June 14 to August 5, 2027.)
  "stanford-medicine-division-of-plastic-and-reconstructive-surgery": {"deadline": "2027-01-01"},
  // https://summerinstitutes.spcs.stanford.edu/admissions-si | Thursday, March 4, 2027 at 11:59pm Pacific Time (Listed under 'Application Deadline' on the Summer 2027 Admissions page; one admissions round. Homepage says the 2027 application is now open.)
  "stanford-pre-collegiate-studies-stanford-pre-collegiate-summer-i": {"deadline": "2027-03-04"},
  // https://summerhumanities.spcs.stanford.edu/admissions-humanities | Monday, February 1, 2027 at 11:59 pm Pacific Time (Listed under 'Application Deadline' on the Summer 2027 Admissions page; one admissions round. Homepage says the 2027 application is now open.)
  "stanford-pre-collegiate-studies-stanford-summer-humanities-insti": {"deadline": "2027-02-01"},
  // https://giv.org/institutes/ | Applications for the 2027 Institutes will be open on January 5th, 2027! (The listing URL redirects to /institutes/. The deadline on the apply page was not checked: Firecrawl credits ran out.)
  "state-vermont-giv": {"opensAt": "2027-01-05", "url": "https://giv.org/institutes/"},
  // https://sep.ucsf.edu/programs/high-school-students/intern-program/ | The 2027 program application will open on Friday, January 15. (Page's '2027 Timeline' lists 'February 15: Applications due' without a year in the line, and FAQ says 'Sunday, February 15th' (a 2026 weekday), so deadline not recorded.)
  "ucsf-science-health-education-partnership-high-school-intern-pro": {"opensAt": "2027-01-15"},
  // https://site.eng.ua.edu/ | Official registration for both camp sessions will open Feb. 1, 2027.
  "university-of-alabama-styslinger-college-of-engineering-site": {"opensAt": "2027-02-01"},
  // https://www.umass.edu/juniper-young-writers/ | Application deadline: March 15, 2027. (On-campus residential program (July 25 - August 7, 2027). Applications open in January (no day). Separate online program deadline: April 5, 2027.)
  "university-of-massachusetts-amherst-juniper-institute-for-young": {"deadline": "2027-03-15"},
  // https://rogeltrainees.med.umich.edu/trainees/k-12/hero | 2027 Applications open January 11 at the link below ... 2027 APPLICATION DEADLINES March 8: Student Application due (Year appears in the '2027 APPLICATION DEADLINES' heading above the March 8 line. Recommendation letters due March 15. Program July 12-23, 2027.)
  "university-of-michigan-rogel-cancer-center-healthcare-experien-2": {"deadline": "2027-03-08", "opensAt": "2027-01-11"},
  // https://www.unco.edu/nhs/centers-institutes/mathematics-science-teaching-institute/frontiers-science-institute/fsi-application/ | February 15, 2027 | Application Deadline (Applications opened October 1, 2026 (already open). Program June 6-July 17, 2027.)
  "university-of-northern-colorado-frontiers-of-science-institute-f": {"deadline": "2027-02-15", "url": "https://www.unco.edu/nhs/centers-institutes/mathematics-science-teaching-institute/frontiers-science-institute/"},
  // https://www.nypl.org/remote-learning-resources/teen-center-ambassadors | (official page moved from https://nypl.org/remote-learning-resources/teen-civics-ambassadors) (Not a dead link: program renamed Teen Center Ambassadors (previously Teen Civics Ambassadors). Page says 'The application period to be a Teen Center Ambassador is currently closed.' No dates posted.)
  "nypl-teen-civics-ambassadors": {"url": "https://www.nypl.org/remote-learning-resources/teen-center-ambassadors"},
  // https://umaine.edu/earlycollege/fits/ | (official page moved from https://umaine.edu/earlycollege/?p=5477) (2027 program dates posted (July 11 - August 7, 2027) but only 'Applications Open February 2027' (no day); no deadline.)
  "university-of-maine-early-college-fieldwork-innovations-and-tech": {"url": "https://umaine.edu/earlycollege/fits/"},
  // https://fyp.uoregon.edu/sail/summer | (official page moved from https://sail.uoregon.edu/summer/) (Page still shows 2026 programs ('ALL PROGRAMS ARE CURRENTLY FULL'); open until filled, no 2027 dates.)
  "university-of-oregon-summer-academy-to-inspire-learning-sail": {"url": "https://fyp.uoregon.edu/sail/summer"},
  // https://hs.sas.upenn.edu/summer-programs/academies/mathematics | (official page moved from https://hs.sas.upenn.edu/summer-programs/academies/2-week/mathematics) (NOT CHECKED: program page shows 'Session 1 program dates: July 11 - July 24, 2027' and 'Apply now' but no deadline; Firecrawl credits ran out before a dates/deadlines page could be checked.)
  "university-of-pennsylvania-summer-high-school-programs-mathemati": {"url": "https://hs.sas.upenn.edu/summer-programs/academies/mathematics"},
};
