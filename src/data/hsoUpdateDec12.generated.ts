/* Catalogue update of 2026-12-12: 2027 deadlines and opening dates newly posted on the programs' official
   pages (continued re-check of listings that showed no upcoming date), and links to pages that moved.
   Each change's evidence is a comment above it: the official page and the text quoted from it. */

import type { Opportunity } from "@/data/opportunities";

export const DEC12_FIXES: Record<string, Partial<Opportunity>> = {
  // https://www.dmns.org/about/teen-science-scholars/ | THE 2027 TEEN SCIENCE SCHOLAR APPLICATION WILL OPEN TUESDAY, JANUARY 5 & CLOSE MONDAY, FEBRUARY 22 (The year comes from '2027 ... APPLICATION' in the same sentence, not printed next to each date. The weekdays fit 2027: Tue Jan 5 and Mon Feb 22. Downgrade to none if strict year-next-to-date matching is required.)
  "denver-museum-of-nature-science-teen-science-scholar-internship": {"deadline": "2027-02-22", "opensAt": "2027-01-05"},
  // https://commstudies.utexas.edu/forensics/utnif | Wednesday, June 16, 2027: registration closes. (Registration is open now, first come first served. All tuition is due by Wednesday, May 26, 2027. The old IE page redirects to the main UTNIF page.)
  "department-of-communication-studies-the-university-of-texas-at-a": {"deadline": "2027-06-16", "url": "https://commstudies.utexas.edu/forensics/utnif"},
  // https://sites.duke.edu/dukerep/ | Student Application deadline: February 15th, 2027 (Application release was listed as November 2026. The teacher recommendation deadline (February 19th, 2027) is excluded.)
  "duke-university-biomedical-engineering-duke-research-in-engineer": {"deadline": "2027-02-15"},
  // https://case.fiu.edu/opportunities/internships-jobs/summer-research-internship/ | Application period — January 4–March 15, 2027
  "florida-international-university-summer-research-internship": {"deadline": "2027-03-15", "opensAt": "2027-01-04"},
  // https://med.fsu.edu/outreach/summer-institute | Application Due Date: February 14, 2027 (The 2027 application link is live. Fee is now $2,000.)
  "florida-state-university-college-of-medicine-summer-institute-at": {"deadline": "2027-02-14"},
  // https://www.furman.edu/bridges-to-brighter-future/ | Applications open December 14, 2026, and close January 9, 2027. (Ninth graders in Greenville County apply directly.)
  "furman-university-bridges-to-a-brighter-future": {"deadline": "2027-01-09", "opensAt": "2026-12-14"},
  // https://diversity.smhs.gwu.edu/programs/community-outreach-programs/dc-happ | Students must submit all required application materials by Friday, February 5th, 2027, at 11:59 PM. (Summer 2027 cohort; program June 21 - July 15.)
  "george-washington-university-school-of-medicine-and-health-scien": {"deadline": "2027-02-05"},
  // https://gtri.gatech.edu/stem/high-school-summer-internship | The pre-application closes on Sunday, January 24, 2027 at 11:59 p.m. (ET). (Pre-application deadline; no dated opening on page (existing opensAt left as is).)
  "georgia-tech-research-institute-high-school-summer-internship": {"deadline": "2027-01-24"},
  // https://girlsgarage.org/program/young-womens-design-and-building-institute/ | Applications for 2027 opens February 1st, 2027 (Schedule lists 'March 1 Applications due' without a year, so no deadline recorded.)
  "girls-garage-young-women-s-design-and-building-institute": {"opensAt": "2027-02-01"},
  // https://home.hamptonu.edu/academics/summer/precollege/deadlines/ | January 31, 2027 | Application deadline for Rising Senior Program Participants. These students are accepted on a rolling basis and will be notified as such. (Rising Senior track, rolling. Other tracks (Pre-College, Summer Bridge, Summer Only) due April 1, 2027.)
  "hampton-university-pre-college-program-rising-seniors": {"deadline": "2027-01-31"},
  // https://hiprc.org/training/high-school/insight-hs/ | Application open date: March 1 – April 30, 2027 ... 2027 Summer Applications will open on March 1st, 2027. (Application window March 1 - April 30, 2027; rolling admission, so it may fill earlier. Tuition payment also due April 30, 2027.)
  "harborview-injury-prevention-and-research-center-university-of-w": {"deadline": "2027-04-30", "opensAt": "2027-03-01"},
  // https://uofuhealth.utah.edu/huntsman/education-training/pathmaker/scholars | 2027 Summer Program Information Application Deadline: February 1, 2027 (Program dates May 24–July 29, 2027.)
  "huntsman-cancer-institute-university-of-utah-pathmaker-scholars": {"deadline": "2027-02-01"},
  // https://cancer.iu.edu/education/summer/future-scientist.html | Applications open Nov. 15, 2026 and close Feb. 28, 2027. (Applications already open since 2026-11-15 (not a future opening). Program June 1 – July 22, 2027.)
  "iu-melvin-and-bren-simon-comprehensive-cancer-center-future-scie": {"deadline": "2027-02-28"},
  // https://www.jhuapl.edu/education/stem-outreach/aspire | The 2027 ASPIRE application opens Jan. 1, 2027. (No 2027 deadline posted yet on main or application-process page.)
  "johns-hopkins-applied-physics-laboratory-aspire-high-school-inte": {"opensAt": "2027-01-01"},
  // https://sare.cellbio.jhmi.edu/ | The application portal for Summer, 2027 opens on Nov. 1, 2026, Applications and all supporting materials must be submitted by January 15, 2027. (Portal opened 2026-11-01 (already open); SARE 2027 runs June 21 to August 13.)
  "johns-hopkins-initiative-for-careers-in-science-and-medicine-sum": {"deadline": "2027-01-15"},
  // https://www.kucancercenter.org/training-education/high-school-undergraduate/summer-research-program | Application Deadline: March 1, 2027 at noon (Page currently says applications closed, check back in January for Summer 2027; 2027 program June 14 - July 23.)
  "ku-cancer-ace": {"deadline": "2027-03-01"},
  // https://lsc.org/education/educators/partners-in-science | Return a completed application by 11:59 PM EDT Sunday, January 17, 2027 (2027 application now open; recommendation forms due January 31, 2027 (not a student deadline).)
  "liberty-science-center-partners-in-science": {"deadline": "2027-01-17"},
  // https://www.lsu.edu/eng/future/summer-camps/ | eXploreCS High | June 7 - 11 | Commuter | 10 - 12 | April 30, 2027 (Summer 2027 offerings table; registration via precollege.lsu.edu.)
  "louisiana-state-university-college-of-engineering-division-of-co": {"deadline": "2027-04-30"},
  // https://manhattan.edu/academics/engineering/high-school-programs | Applications open: January 15, 2027 Applications close: February 28, 2027 (Program August 1-7, 2027; acceptance by March 15, 2027.)
  "manhattan-university-school-of-engineering-residential-summer-en": {"deadline": "2027-02-28", "opensAt": "2027-01-15"},
  // https://www.ll.mit.edu/outreach/llrise | Applications for the 2027 program will open January 4, 2027. ... March 18, 2027 10:00 PM EST | Application deadline. Applications must be submitted online by 10:00 PM EST or earlier. (Deadline 10:00 PM EST; recommendations due March 18, 2027 11:59 PM. Page also carries stale text ('Applications for the 2027 program are now closed', table headed 'Important dates for 2026 Workshop') but all table dates are 2027.)
  "massachusetts-institute-of-technology-llrise-workshop": {"deadline": "2027-03-18", "opensAt": "2027-01-04"},
  // https://www.mcw.edu/education/pathway-programs/for-high-school-students | Applications will be open February 15th through April 23rd, 2027 (Dates are for the ACS HERO two-week program ($500 stipend) on this umbrella page; opening Feb 15 shares the range's 2027 year. Other sub-programs (AIM, 500 Stars, SUPREMES, STEP-UP) list only month/day dates without years.)
  "medical-college-of-wisconsin-health-science-and-medical-career-p": {"deadline": "2027-04-23"},
  // https://www.ll.mit.edu/outreach/llcipher | Applications for the 2027 program will open February 8, 2027. ... April 12, 2027 10:00 PM EST | Application deadline. Applications must be submitted online by 10:00 PM EST or earlier. (Deadline 10:00 PM EST; teacher recommendation due April 16, 2027. Page also has stale banner 'Applications for the 2027 program are now closed.' Workshop August 2-6, 2027.)
  "mit-lincoln-laboratory-llcipher": {"deadline": "2027-04-12", "opensAt": "2027-02-08"},
  // https://morehouse.edu/academics/programs/summer-academy/summer-pre-college-program | Application Deadline: March 15, 2027 (Application opened November 16, 2026 (already open). Decisions April 5, 2027.)
  "morehouse-college-summer-pre-college-program": {"deadline": "2027-03-15"},
  // https://icahn.mssm.edu/research/tisch/education/sparked | 2027 application cycle is now open. Please follow up the link to submit your application: https://forms.gle/6GkC8SEW2oN2wyKf7. Applications are due March 14, 2027. (Application is open now. Internship runs July 12 to August 20, 2027.)
  "mount-sinai-tisch-cancer-center-icahn-school-of-medicine-at-moun": {"deadline": "2027-03-14"},
  // https://www.nasa.gov/ames/genelab-for-high-schools/ | Applications for the 2027 program will open on January 21, 2027 and will remain open until February 14, 2027 (May close early once 1,000 applications are received.)
  "nasa-ames-research-center-genelab-for-high-schools-gl4hs": {"deadline": "2027-02-14", "opensAt": "2027-01-21"},
  // https://aqua.org/education/programs/youth-exhibit-guide | Online applications are open from December 1, 2026, to January 19, 2027. (Already open. Teacher recommendations are due January 26, 2027.)
  "national-aquarium-youth-exhibit-guide-program": {"deadline": "2027-01-19"},
  // https://www.nationwidechildrens.org/about-us/population-health-and-wellness/healthy-neighborhoods-healthy-families/workforce-development/youth-employment-program | Registration will open Feb. 8, 2027 and close March 19, 2027 at 4 p.m. (Closes at 4 p.m.)
  "nationwide-children-s-hospital-youth-young-adult-employment-prog": {"deadline": "2027-03-19", "opensAt": "2027-02-08"},
  // https://precollege.ncsu.edu/vetcamp/ | Application Opens Friday, January 29, 2027 at 9:00 a.m. EST Application Deadline Friday, March 26, 2027 at 5:00 p.m. EST (Quote joins two table cells. Cost now listed as $800.)
  "nc-state-college-of-veterinary-medicine-vetcamp": {"deadline": "2027-03-26", "opensAt": "2027-01-29"},
  // https://ncmn.unl.edu/hs-interns/ | Applications Due: March 15, 2027 (Teacher reference due March 14, 2027; start date June 1, 2027.)
  "nebraska-center-for-materials-and-nanoscience-university-of-nebr": {"deadline": "2027-03-15"},
  // https://k12stem.engineering.nyu.edu/programs/cs4cs | Applications Open Feb 1, 2027 ... Application Deadline: March 24, 2027 (Decisions by May 19, 2027; program June 30-July 30, 2027.)
  "new-york-university-computer-science-for-cyber-security-cs4cs": {"deadline": "2027-03-24", "opensAt": "2027-02-01"},
  // https://journalism.nyu.edu/our-work/institute-projects/urban-journalism-workshop/ | The app deadline is January 31, 2027 by 11:59 PM. (Applications are live now; workshop July 25-31, 2027.)
  "new-york-university-the-urban-journalism-workshop": {"deadline": "2027-01-31"},
  // https://www.cc.nih.gov/training/students/summer-internships | Application closes January 26, 2027 (The 2027 NIH SIP application is open now; program June 14-August 6, 2027.)
  "nih-clinical-center-clinical-center-summer-internship-program": {"deadline": "2027-01-26"},
  // https://www.nist.gov/ship | Student applications & all supporting documents must be submitted by 11:59 pm ET on Tues, Feb 9, 2027. (Letters of recommendation are due Fri, Feb 12, 2027. Program runs June 21 - Aug 6, 2027.)
  "nist-summer-high-school-intern-program-ship": {"deadline": "2027-02-09"},
  // https://www.ncssm.edu/summer/step-up-to-stem | Applications will remain open until 5 p.m. (Eastern Standard Time) on February 3, 2027 (Portal already opened December 1, 2026 (past date, so no opensAt).)
  "north-carolina-school-of-science-and-mathematics-step-up-to-stem": {"deadline": "2027-02-03"},
  // https://www.feinberg.northwestern.edu/sites/sqlifts/research/summer-research-program.html | Applications open. | January 1, 2027 12:00 AM CST ... Applications close. ... January 24, 2027 5:00 PM CST (Dates are from the High School Applicants column (undergrads close January 29, 2027). The listing URL is only a hub page. Dates are on the SQLIFTS program page.)
  "northwestern-university-feinberg-school-of-medicine-kimberly-que": {"deadline": "2027-01-24", "opensAt": "2027-01-01", "url": "https://www.feinberg.northwestern.edu/sites/sqlifts/research/summer-research-program.html"},
  // https://sps.northwestern.edu/pre-college/college-bridge/ | The Summer 2027 application will open January 17, 2027 ... Application Deadline: April 1, 2027
  "northwestern-university-northwestern-pre-college-college-bridge": {"deadline": "2027-04-01", "opensAt": "2027-01-17"},
  // https://zintellect.com/Opportunity/Details/ORNL-NGSI-Summer-2027 | Application Deadline 2/25/2027 3:00:00 PM Eastern Time Zone (Old ornl.gov URL redirects to the ORNL homepage. Summer 2027 NGSI posting is on ORISE's Zintellect application system (ORNL's official portal). Appointments start June 7, 2027. Eligible counties now also include McMinn, Monroe, Morgan and Sevier.)
  "oak-ridge-national-laboratory-next-generation-stem-internships-p": {"deadline": "2027-02-25", "url": "https://zintellect.com/Opportunity/Details/ORNL-NGSI-Summer-2027"},
  // https://cpe.newschool.edu/youth-and-pre-college/parsons-new-york-summer-intensive-studies/ | May 1, 2027: Deadline for general application (Applications opened November 1, 2026 and are reviewed on a rolling basis. Deadline for international students needing a visa is April 1, 2027. Scholarship deadline is Feb 8, 2027. Program runs June 28-July 16, 2027.)
  "parsons-school-of-design-the-new-school-parsons-new-york-summer": {"deadline": "2027-05-01"},
  // https://engineering.tamu.edu/aerospace/prospective-students/undergraduate/camp-soar.html | Camp SOAR 2027 will have two sessions. Session A will be June 13-18, 2027. Session B will be July 11-16, 2027. Applications for both sessions open January 1, 2027 and a link to apply will be posted here. (No deadline posted yet)
  "texas-a-m-university-department-of-aerospace-engineering-camp-so": {"opensAt": "2027-01-01"},
  // https://orlegion.org/programs/boys-state/ | Dates: June 21-27 2027. Application is now ready!! ... The Deadline for application submission is MAY 16th 2027 (Application is turned in via the sponsoring Legion Post, which sends it to Dept. Headquarters)
  "the-american-legion-department-of-oregon-oregon-boys-state": {"deadline": "2027-05-16"},
  // https://medicine.osu.edu/departments/neuroscience/outreach-and-events/summer-camp | Explorations in Neuroscience Summer Camp 2027 June 6-11, 2027 Applications open January 2027 Application deadline: March 12, 2027 (Applications open January 2027 (no day given, so no opensAt).)
  "the-ohio-state-university-college-of-medicine-department-of--2": {"deadline": "2027-03-12"},
  // https://cancer.osu.edu/for-cancer-researchers/education-and-training/for-high-school-students/creates | Application deadline: January 31, 2027 (Program dates June 7 – July 30, 2027.)
  "the-ohio-state-university-comprehensive-cancer-center-the-james": {"deadline": "2027-01-31"},
  // https://education.ucdavis.edu/young-scholars-program | The application portal will open on January 1, 2027. (Page also says 'Applications for the 2027 program will open on January 1 and close on March 1.' but the March 1 close date has no year attached, so not recorded as deadline)
  "uc-davis-school-of-education-uc-davis-young-scholars-program": {"opensAt": "2027-01-01"},
  // https://precollege.berkeley.edu/summer-computer-science-academy | Application opens: Monday, February 1, 2027 9:00am (Pacific Time) - Application closes: Monday, March 8, 2027 11:59pm (Pacific Time) (Cancellation deadline April 8, 2027)
  "university-of-california-berkeley-berkeley-summer-computer-scien": {"deadline": "2027-03-08", "opensAt": "2027-02-01"},
  // https://precollege.berkeley.edu/residential | Application opens: Monday, February 1, 2027 9:00am (Pacific Time) - Application closes: Monday, March 8, 2027 11:59pm (Pacific Time) (Dates from the Residential Track page; homepage lists no application dates. Commuter track dates not checked)
  "university-of-california-berkeley-uc-berkeley-pre-college-schola": {"deadline": "2027-03-08", "opensAt": "2027-02-01"},
  // https://ccreadiness.uchicago.edu/pages/collegiate-scholars-program | Current 9th-grade students attending Chicago Public Schools are encouraged to APPLY HERE by February 12, 2027. (Now accepting applications for Class of 2030)
  "university-of-chicago-collegiate-scholars-program": {"deadline": "2027-02-12"},
  // https://datascience.uchicago.edu/education/summerlab/ | Applications for Summer 2027 are now open! Apply here. The application will close on January 11, 2027 at 11:59PM (CT). (Already open; program runs June 14 - August 6, 2027)
  "university-of-chicago-data-science-institute-summer-lab": {"deadline": "2027-01-11"},
  // https://www.dclibrary.org/find-borrow/teens/teen-council | (official page moved from https://www.dclibrary.org/node/206) (Only '2026 Application Deadline: January 8' (past). 'Applications are now closed. Please check back next year!')
  "dc-public-library-teen-council": {"url": "https://www.dclibrary.org/find-borrow/teens/teen-council"},
  // https://www.destateparks.com/youth-conservation-corps/ | (official page moved from https://destateparks.com/Volunteer/YCC) (No application dates posted. Old URL redirects to the new URL.)
  "delaware-dnrec-division-of-parks-and-recreation-delaware-state-p": {"url": "https://www.destateparks.com/youth-conservation-corps/"},
  // https://armystem.us/internships | (official page moved from https://arl.devcom.army.mil/careers/students/) (Original URL fails DNS. The Army STEM Internships & Fellowships page (old aeopinternships-fellowships.org) lists 'Registration close date: Varies by opportunity' and gives no HSAP dates.)
  "devcom-army-research-laboratory-high-school-apprenticeship-progr": {"url": "https://armystem.us/internships"},
  // https://creativepathways.emerson.edu/emersonwrites/ | (official page moved from https://creativepathways.emerson.edu/emersonwrites-2/) (The 2026-2027 program runs October to December. No dated application deadline for the next cycle.)
  "emerson-college-emersonwrites": {"url": "https://creativepathways.emerson.edu/emersonwrites/"},
  // https://www.kumc.edu/institute-for-community-engagement/areas-of-interest/ku-medical-center-educational-experience-(kee).html | (official page moved from https://www.kumc.edu/community-engagement/areas-of-interest/ku-medical-center-educational-experience.html) (Rolling application via Apply Now link; no dates. Old URL redirects to new one.)
  "kansas-university-medical-center-ku-medical-center-educational-e": {"url": "https://www.kumc.edu/institute-for-community-engagement/areas-of-interest/ku-medical-center-educational-experience-(kee).html"},
  // https://www.kentuckyperformingarts.org/education/governors-school-for-the-arts | (official page moved from https://www.kentuckyperformingarts.org/education/governors-school-for-the-arts/about/overview) (Listed overview URL returned HTTP 406 to scraper. Official GSA page says apply 'by the due date in January' with no year; only dated item is a faculty deadline (January 15, 2027). Non-official sources cite Jan 17, 2027 but not confirmed on official page.)
  "kentucky-performing-arts-kentucky-governor-s-school-for-the-arts": {"url": "https://www.kentuckyperformingarts.org/education/governors-school-for-the-arts"},
  // https://www.lehman.edu/college-now/stem-research-academy/ | (official page moved from https://www.studentresearchnyc.org/our_programs/cuny-college-now-lehman-college-stem-research-academy/) (Listed URL is NYC consortium page with no dated deadlines. Official Lehman page covers Spring/Summer 2027 cohort and says 'Application is Now Closed'; no deadline date posted.)
  "lehman-college-lehman-college-now-stem-research-academy": {"url": "https://www.lehman.edu/college-now/stem-research-academy/"},
  // https://class.unt.edu/journalism/experiences/scripps-howard.html | (official page moved from https://journalism.unt.edu/experiences/scripps-howard.html) (Only 2026 dates (student deadline March 27, 2026, past). URL redirects to class.unt.edu.)
  "mayborn-school-of-journalism-university-of-north-texas-dow-jones": {"url": "https://class.unt.edu/journalism/experiences/scripps-howard.html"},
  // https://edgerton.mit.edu/k-12-education/summer-programs/you-go-girl | (official page moved from https://edgerton.mit.edu/yougogirl) ('Applications for the 2026 sessions are now closed.' No 2027 dates.)
  "mit-edgerton-center-you-go-girl": {"url": "https://edgerton.mit.edu/k-12-education/summer-programs/you-go-girl"},
  // https://www.mos.org/careers/internships | (official page moved from https://www.mos.org/internships) (Redirects to /careers/internships. Summer postings are usually made in February/March; deadlines are in the individual postings, none posted yet.)
  "museum-of-science-high-school-internship": {"url": "https://www.mos.org/careers/internships"},
  // https://nasahunch.com/forms | (official page moved from https://nasahunch.com/get-involved) (Only teacher registration dates are posted (Video and Media, December 2, 2026 to January 31, 2027); students join through a teacher.)
  "nasa-nasa-hunch-high-school-students-united-with-nasa-to-create": {"url": "https://nasahunch.com/forms"},
  // https://www.nia.nih.gov/nia-summer-internship | (official page moved from https://www.nia.nih.gov/research/training) (The listing URL is a general training hub. The program page still shows the Summer 2026 cycle (closed February 18, 2026); no 2027 dates.)
  "national-institute-on-aging-summer-research-training-for-high-sc": {"url": "https://www.nia.nih.gov/nia-summer-internship"},
  // https://www.northropgrumman.com/corporate-responsibility/corporate-citizenship/hip-high-school-involvement-partnership | (official page moved from https://www.northropgrumman.com/HIP) (Old URL returns 404 and the program has moved. The new page has no dates (students apply through their school's contact).)
  "northrop-grumman-hip-mentoring": {"url": "https://www.northropgrumman.com/corporate-responsibility/corporate-citizenship/hip-high-school-involvement-partnership"},
  // https://www.urbanalliance.org/obama-youth-jobs-corps/ | (official page moved from https://www.obama.org/programs/obama-youth-jobs-corps) (obama.org program URL now redirects to the general Programs page, which does not list OYJC. Program page of operating partner Urban Alliance gives no dates. Eligibility is limited to partner South Side schools.)
  "obama-youth-jobs-corps": {"url": "https://www.urbanalliance.org/obama-youth-jobs-corps/"},
  // https://www.utep.edu/lspi/high-school/high-school-law-camp.html | (official page moved from https://www.utep.edu/liberalarts/lspi/high-school/high-school-law-camp.html) (Old liberalarts URL redirects to the LSPI home page, and the camp page moved to the new URL. Camp is set for June 21-July 2, 2027, but the page says 'Currently, we are not accepting applications.' No deadline or opening date.)
  "patti-and-paul-yetter-center-for-law-university-of-texas-at-el-p": {"url": "https://www.utep.edu/lspi/high-school/high-school-law-camp.html"},
};

export const DEC12_REMOVED: Record<string, string> = {
  // blogs.iu.edu/jsomsmc (the program's official page): "Indiana University Summer Music Clinic will not be offered in 2027."
  "indiana-university-jacobs-school-of-music-jacobs-academy-iu-summ": "/categories/summer-programs",
};
