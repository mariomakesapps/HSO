/* Catalogue update of 2026-12-10: 2027 deadlines and opening dates newly posted on the programs'
   official pages (scheduled re-check of listings that showed no upcoming date). Each change's
   evidence is a comment above it: the official page and the sentence quoted from it. */

import type { Opportunity } from "@/data/opportunities";

export const DEC10_FIXES: Record<string, Partial<Opportunity>> = {
  // https://www.societyforscience.org/regeneron-sts/frequently-asked-questions/ | The 2028 application will open June 1, 2027 and close in early November 2027. (Verified. 2027 cycle closed November 5, 2026; next cycle (STS 2028) opens June 1, 2027 with only a vague early-November 2027 close.)
  "regeneron-sts": {"opensAt": "2027-06-01"},
  // https://www.abt.org/faq/summer-programs/ | The portal will open for priority video submissions on November 1, 2026, and will close on December 14, 2026. The portal for general video submissions will open on December 15, 2026, and will close on February 8, 2027. (Final general video-audition deadline. Priority video deadline December 14, 2026. In-person audition tour dates (e.g. New York January 3) are also an option; registration closes when full or the Thursday before each audition.)
  "american-ballet-theatre-summer-intensives": {"deadline": "2027-02-08"},
  // https://alaskalegionauxiliary.org/ala-girls-state-application/ | Applications are due no later than April 1, 2027 (Verified. Student delegate application (the January 31, 2027 date on the same page is for volunteers and junior counselors).)
  "american-legion-auxiliary-department-of-alaska-alaska-girls-stat": {"deadline": "2027-04-01"},
  // https://www.georgiagirlsstate.org/selection-criteria | All applications must be completed by May 25, 2027. (Verified. Page also asks applicants to complete applications by May 1 (no year given) so schools can verify them, and unit registration fees are due April 20 (page typo '207'). Delegates are selected and sponsored by units/schools.)
  "american-legion-auxiliary-department-of-georgia-georgia-girls-st": {"deadline": "2027-05-25"},
  // https://www.ksgirlsstate.org/registration1 | Registration deadline is May 1, 2027 (No application process; registration with $450 fee (usually unit-sponsored) due by May 1, 2027. Session June 6-11, 2027.)
  "american-legion-auxiliary-department-of-kansas-sunflower-girls-s": {"deadline": "2027-05-01"},
  // https://mdboysgirlsstate.org/girls-state | Apply Nov. 15, 2026–May 1, 2027 (Applications opened Nov 15, 2026 (already past); session June 20-25, 2027.)
  "american-legion-auxiliary-department-of-maryland-maryland-girls": {"deadline": "2027-05-01"},
  // https://alamigs.wufoo.com/forms/zmg9ueg1rq5oy2/ | THE DEADLINE FOR APPLYING IS APRIL 30, 2027! (Quote is in the description of the official 2027 delegate application form linked from michalaux.org/girls-state/. Session June 13-19, 2027 at MSU.)
  "american-legion-auxiliary-department-of-michigan-michigan-girls": {"deadline": "2027-04-30"},
  // https://nevadagirlsstate.net/ | Registration closes June 10, 2027 (Candidate June 3, 2027 NOT confirmed. The live homepage says June 10, 2027, and the Schools page lists 'June 10 Registration closes' (no year). Session June 17 to 23, 2027.)
  "american-legion-auxiliary-department-of-nevada-nevada-girls-stat": {"deadline": "2027-06-10"},
  // https://okgirlsstate.com/ala-units/ | April 20, 2027: Delegate registration must be completed online by delegates by 11:59pm. (Verified on the ALA units page. Units must submit sponsored student names by March 1, 2027 and complete delegate selection by April 1, 2027. The student's own deadline is April 20.)
  "american-legion-auxiliary-department-of-oklahoma-oklahoma-girls": {"deadline": "2027-04-20"},
  // https://www.alavgs.org/2027-session | The deadline to register is April 15, 2027. (Registration begins 'in early 2027' (no exact date). Session May 30-June 5, 2027 at Lipscomb University.)
  "american-legion-auxiliary-department-of-tennessee-tennessee-girl": {"deadline": "2027-04-15"},
  // https://www.girls-state.org/ | Registration is open through May 1, 2027. (No application process; delegates must be sponsored by an ALA unit or high school. Session June 13-19, 2027.)
  "american-legion-auxiliary-department-of-texas-texas-girls-state": {"deadline": "2027-05-01"},
  // https://www.amnh.org/learn-teach/teens/science-communication-internship-program | Application Deadline: January 3, 2027 at 11:59 pm ET (Verified. Page says 'Applications for SCIP cohort 2026-2027 are now open!')
  "amnh-scip": {"deadline": "2027-01-03"},
  // https://youthworks.oedworks.com/ | Youth Application Period: January 4 – February 27, 2027 (Verified. Program runs June 28 – July 30, 2027.)
  "baltimore-city-mayor-s-office-of-employment-development-youthwor": {"deadline": "2027-02-27", "opensAt": "2027-01-04"},
  // https://precollege.barnard.edu/precollege-admissions | Final Application Deadline April 15, 2027 (Verified. Applications opened December 1, 2026, before today, so no opensAt is given. Financial aid deadline and end of automatic fee waiver: February 15, 2027.)
  "barnard-athena-summer-innovation": {"deadline": "2027-04-15"},
  // https://precollege.barnard.edu/precollege-admissions | Final Application Deadline April 15, 2027 (Verified. The same admissions page covers all institutes. Applications opened December 1, 2026, before today, so no opensAt is given. Financial aid deadline: February 15, 2027.)
  "barnard-college-health-and-society-institute": {"deadline": "2027-04-15"},
  // https://precollege.barnard.edu/precollege-admissions | Final Application Deadline April 15, 2027 (Applications opened December 1, 2026; financial aid deadline and end of automatic fee waiver February 15, 2027. Session July 6-August 13, 2027.)
  "barnard-college-pre-baccalaureate-program": {"deadline": "2027-04-15"},
  // https://precollege.barnard.edu/precollege-admissions | Final Application Deadline April 15, 2027 (Now NextGen Leadership Institute (Session I June 28-July 16, Session II July 19-August 6, 2027). Applications opened December 1, 2026; financial aid deadline February 15, 2027.)
  "barnard-college-the-young-women-s-leadership-institute": {"deadline": "2027-04-15"},
  // https://www.bigelow.org/education/keller-bloom.html | Applications for 2027 will open January 1, 2027. Applications are due April 2nd, 2027
  "bigelow-laboratory-for-ocean-sciences-keller-bloom-program": {"deadline": "2027-04-02", "opensAt": "2027-01-01"},
  // https://precollege.brown.edu/apply | Summer 2027 Application Dates and Deadlines ... Application Opens | Wednesday, January 27, 2027 ... Application Deadline | Friday, May 7, 2027 (General Brown Pre-College deadline on the Apply page (the program page links to it; BELL Alaska runs July 12-23, 2027). The page says applications may close early if programs fill.)
  "brown-university-brown-environmental-leadership-lab-alaska": {"deadline": "2027-05-07", "opensAt": "2027-01-27"},
  // https://precollege.brown.edu/apply | Summer 2027 Application Dates and Deadlines ... Application Opens | Wednesday, January 27, 2027 ... Application Deadline | Friday, May 7, 2027 (General Brown Pre-College deadline on the Apply page (STEM 9/10 runs July 11-23, 2027). The page says applications may close early if programs fill.)
  "brown-university-pre-college-programs-stem-for-rising-9th-and-10": {"deadline": "2027-05-07", "opensAt": "2027-01-27"},
  // https://www.calacademy.org/careers-in-science-cis-intern-program | Careers in Science applications are now closed. Applications will be open February 1-March 30, 2027. (Found on the main program page (the listing URL is the FAQ page, which has no dates).)
  "california-academy-of-sciences-careers-in-science": {"deadline": "2027-03-30", "opensAt": "2027-02-01"},
  // https://www.cmu.edu/pre-college/academic-programs/art.html | Basic Application Deadline ... March 1, 2027 ... Scholarship Application Deadline ... February 1, 2027 (Basic deadline is March 1, 2027, with rolling decisions. The February 1, 2027 deadline is for scholarship applicants only (and, per the FAQ, international applicants).)
  "carnegie-mellon-university-school-of-art-pre-college-art": {"deadline": "2027-03-01"},
  // https://www.childrenscolorado.org/research-innovation/training-and-internships/ | Applications will be accepted between December 1, 2026 and February 1, 2027. (Application window opened December 1, 2026 (already open).)
  "children-s-hospital-colorado-child-health-research-internship": {"deadline": "2027-02-01"},
  // https://www.chla.org/research/training-education-career-planning-and-development-tecpad/samuels-family-la-hip-high-school-internship-program | For the class of 2027, the application will open on Monday, November 9, 2026 and will close Monday, February 1, 2027. (Application already open since November 2026. Listing URL redirects to this page.)
  "children-s-hospital-los-angeles-samuels-family-latino-african-am": {"deadline": "2027-02-01"},
  // https://www.meteorvhs.com/apply | Applications due: January 8th, 2027 (Program's own site (METEOR v 3, Children's National); listing page has no dates. Page says 'Applications are open!'. Summer 2027: June 28th, 2027 - August 13th, 2027.)
  "childrens-national-hospital-meteor-research-program": {"deadline": "2027-01-08"},
  // https://ccf.infoready4.com/#freeformCompetitionDetail/2040089 | Open Date: Thursday, October 22, 2026 at 9:25 am Internal Submission Deadline: Saturday, December 12, 2026 at 12:00 am (a 12:00 am Dec 12 deadline closes at the end of Dec 11)
  "cleveland-clinic-lerner-research-institute-high-school-summer-re": {"deadline": "2026-12-11"},
  // https://manoa.hawaii.edu/engineering/admissions/k-12-outreach/jesse-internship.php | Deadline: Monday, February 15th, 2027 at 11:59 pm HST (The 2027 program runs June 1-July 9, 2027. The application is open now.)
  "college-of-engineering-university-of-hawaii-at-manoa-jesse-inter": {"deadline": "2027-02-15"},
  // https://biz.colostate.edu/academics/high-school-programs/global-business-academy/program | Early Admission Deadline: Feb 15, 2027 Early Scholarship Deadline: Feb 15, 2027 Application Deadline: May 1, 2027 (Reported the final regular deadline (May 1, 2027). The early admission and early scholarship deadline is Feb 15, 2027. The program runs July 11-21, 2027.)
  "colorado-state-university-college-of-business-global-business-ac": {"deadline": "2027-05-01"},
  // https://www.houstontx.gov/education/high-school | Hire Houston Youth (HHY) is an initiative that connects youth ages 16-24 with internships, jobs, and other opportunities throughout the Houston area. (the old link, hirehoustonyouth.org, now carries injected casino spam links; this is the City of Houston's own page for the program)
  "city-of-houston-mayor-s-office-of-education-and-youth-engagement": {"url": "https://www.houstontx.gov/education/high-school"},
};
