/* Catalogue update of 2026-11-19: next-cycle dates found on official pages, listings
   removed because no current official page exists, and blurbs reworded from second
   person ("you/your") to third person to match the catalogue style (same facts). */

import type { Opportunity } from "@/data/opportunities";

export const NOV19_FIXES: Record<string, Partial<Opportunity>> = {
  // https://www.inspiritai.com/liveonline | "Winter 2026: November 30, 2026 ... Applications are processed on a rolling basis. Limited seats."
  "inspire": { deadline: "2026-11-30" },
  // Marketing word removed ("World-renowned"), wording only.
  "interlochen": { blurb: "Summer arts camp for serious teen artists. January 15, 2027 is the priority deadline for programs that need an audition or portfolio; after that, applications are taken as space allows, and programs without auditions enroll on a rolling basis." },
  // Second person -> third person, wording only.
  "isef": { blurb: "International science fair where students in grades 9-12 present an independent research project. Students cannot apply directly: they qualify by winning at one of nearly 400 Society-affiliated fairs. Entrants must be under 20 and may enter only one project." },
  "nyt-essay": { blurb: "Students write a 450-word editorial on an issue they care about." },
  "concord": { blurb: "Students submit a history research essay, typically 5,000 to 10,000 words or more with Turabian endnotes, written in English before they finish secondary school. The $70 submission fee includes a year of the eBook edition, and about 5% of papers are published." },
  "usef": { blurb: "Two student leaders from each state, DC and the Department of Defense Education Activity spend Washington Week in D.C. in March and each receive a $12,500 college scholarship. Students apply through their state selection contact, not nationally: each state sets its own deadline and most fall in October, so students should check their state's date." },
  "aspen-music": { blurb: "Eight-week summer music school in the Rockies. Most instrumental programs close January 5, 2027; some tracks close earlier (opera and VocalARTS September 1, collaborative piano October 15, composition November 1, conducting November 15), so applicants should check the page for their program." },
  "columbia-brainyac": { blurb: "Paid summer neuroscience research apprenticeship at Columbia's Zuckerman Institute for NYC 10th and 11th graders enrolled in a partner program (S-PREP, BioBus, Lang Youth Medical, Columbia Secondary School or Double Discovery Center). Students apply through their partner program; 2027 applications close October 28, 2026." },
  "state-kentucky-gsp": { blurb: "Free five-week residential summer academic and leadership program for Kentucky high school juniors, at college campuses across the state (2027 sessions run between June 19 and July 31). The application is open now, but each high school sets its own earlier deadline; students should ask their school's Governor's Scholars counselor. State cutoffs are January 15, 2027 (single-school districts, private and homeschool) and January 29, 2027 (multi-school districts)." },
  "nc-governors-school": { blurb: "Four-week residential summer program for North Carolina rising seniors (and rising juniors in dance, choral or instrumental music), June 20 - July 17, 2027. Students cannot apply directly to the state: the application goes through the student's school counselor, AIG specialist or local Governor's School coordinator, with local deadlines this fall. Arts applicants also submit an audition link." },
  "village-virtual-impact-lab-fellowship": { blurb: "16-week online fellowship (Jan to May 2027, about 4 to 6 hours a week) for ages 16 to 24. Fellows join a small global team and do a real project for a nonprofit, with weekly live trainings on research, project planning, using AI, and public speaking. Fellows finish with real work the nonprofit uses, a certificate, and two recommendation letters. Costs $3,500, with financial aid available." },
  "emory-university-emory-university-scholar-programs": { blurb: "Partial to full merit scholarship programs, including the Woodruff Scholars, for first-year Emory applicants. Applicants answer yes to the Scholars question and submit their application by November 15 (November 1 for Early Decision I); finalists visit campus at no cost." },
  "university-of-missouri-missouri-scholars-academy": { blurb: "Three-week residential academy at the University of Missouri for about 330 gifted students entering their junior year. Students are nominated by their school (students and families cannot nominate themselves unless home-schooled), and nominations open in November 2026 and close on February 12, 2027." },
  "society-for-science-find-a-society-affiliated-science-fair": { blurb: "Official Society for Science directory of the affiliated science fairs that feed the Regeneron International Science and Engineering Fair. Students can search by state to find their regional or state fair, its competition dates, entry deadline and contact. Most U.S. fairs run from January to March." },
  "virginia-department-of-education-summer-residential-governors-sc": { blurb: "Virginia's residential summer academies in the humanities, the sciences, mathematics, agriculture and the visual and performing arts, hosted on university campuses. Nominations come through the student's school or division; arts applicants audition or present a portfolio at a statewide adjudication." },
  "bgca-youth-of-the-year": { blurb: "Boys & Girls Clubs' top honor for members aged 14 to 18, recognizing service, academic success, character and long-term goals. Each Club's winner advances through state ($2,500 scholarship) and regional ($20,000) rounds to the National Youth of the Year, who receives a $50,000 college scholarship. Entrants must be Club members." },
};

export const NOV19_REMOVED: Record<string, string> = {
  // Checked 2026-11-19: neither the listed page nor clevelandfed.org's career-readiness pages mention Fed Futures, and a site search found no current program page.
  "federal-reserve-bank-of-cleveland-fed-future-professionals-progr": "/categories/internships",
};
