/* Catalogue update of 2026-12-06:
   - cost fields corrected where they disagreed with the cost the listing's own verified long-form
     entry (opportunityDetails.generated.ts) quotes from the official page. Free = nothing to pay;
     Paid = the student or their school pays a fee or tuition; Stipend = participants are paid.
   - official links that returned 404 or an error, moved to the program's current page on the same
     organisation's site (link check of all 2,431 links, re-checked in a browser).
   Each change's evidence is a comment above it: the new page's own words. */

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
  // https://www.enterpriseforyouth.org/paid-internships (404) | new page: "STEP 2 APPLY FOR YOUR FIRST PAID INTERNSHIP (Earn $20/hour)"
  "enterprise-for-youth-paid-internships": {"url": "https://www.enterpriseforyouth.org/high-school-student"},
  // https://www.ghettofilm.org/nyfellows (404) | new page: "In this 20-month immersive filmmaking and creative producing program, Fellows receive instruction from leading media makers"
  "ghetto-film-school-new-york-fellows-program": {"url": "https://www.ghettofilm.org/fellows"},
  // https://mikvachallenge.org/general-program-application-english/ (404) | new page: "Neighborhood Leadership Initiative is a community-based program dedicated to youth ages 13 to 15 from North Lawndale, Gage Park, and New City/Back of the Yards."
  "mikva-challenge-nli-challenge": {"url": "https://mikvachallenge.org/our-work/programs/youth-led-advocacy/"},
  // https://www.sjsu.edu/cmpe/resources/cybercamp.php (404) | new page: "CyberAI: Navigating the AI-Empowered Future" ... "an exclusive, hands-on opportunity for high school students" ... "100% FREE of charge"
  "san-jose-state-university-departments-of-computer-engineering-an": {"url": "https://www.sjsu.edu/cmpe/current-students/cybercamp.php"},
  // https://nhsi.northwestern.edu/film-video-program/ (404) | new page: "5 Weeks June 27 - July 31, 2027" ... "At the NHSI Film & Video Institute, students become part of a vibrant community of young storytellers"
  "national-high-school-institute-northwestern-university-film-vide": {"url": "https://nhsi.northwestern.edu/summer-institutes/film-and-video/"},
  // https://teammates.atriumhealth.org/careers/career-development-center/hype-summer-academy (404) | new page: "Students selected for the four-week HYPE Summer Academy program should expect to dedicate up to 32 hours a week"
  "atrium-health-hype-summer-academy": {"url": "https://teammates.atriumhealth.org/career-development-center/hype-summer-academy"},
  // https://peabody.yale.edu/education/evolutions (404) | new page: "EVOLUTIONS" ... "high-potential teens in New Haven. Through weekly after-school classes, weekend job opportunities, and summer internships"
  "yale-peabody-museum-evolutions-afterschool-program": {"url": "https://peabody.yale.edu/education/teen-programs/evolutions"},
  // https://jacobsacademy.indiana.edu/programs/iu-summer-music-clinic.html (404) | new page (IU Summer Music Clinic site): "At the IU Summer Music Clinic, students currently in grades 8-12 will learn, rehearse, and perform a full ensemble program"
  "indiana-university-jacobs-school-of-music-jacobs-academy-iu-summ": {"url": "https://blogs.iu.edu/jsomsmc/"},
  // https://summer.mst.edu/browse/cyberminercamp/ (404) | new page: "Our CyberMiner Camp invites students to dive into the exciting world of technology and innovation" ... "building and programming robots"
  "missouri-university-of-science-and-technology-cyber-miner-camp": {"url": "https://ece.mst.edu/academic-programs/summercamp/"},
  // https://skillsforri.com/prepareri-high-school-internship-program (404) | new page: "PrepareRI High School Internship" ... "Get paid $17.00 / hour working up to 30 hours per week" ... "Open to high school juniors attending a public or charter school in Rhode Island."
  "skills-for-rhode-island-s-future-prepareri-high-school-internshi": {"url": "https://skillsforri.com/how-we-help/youth-and-young-adults/prepareri-high-school-internship/"},
  // https://hirehoustonyouth.org/youth/ (500) | new page: "Hire Houston Youth" ... "youth ages 16 to 24 served through internship, apprenticeship, and job opportunities" ... "interns can work a minimum of 8 weeks of summer employment"
  "city-of-houston-mayor-s-office-of-education-and-youth-engagement": {"url": "https://hirehoustonyouth.org/"},
  // https://www.mfa.org/programs/teen-programs/teen-arts-council ("Page Not Found") | new page: "The Teen Arts Council (TAC) is the MFA's paid leadership development program offering Boston high school students" ... "Paid opportunity: $15 per hour"
  "mfa-boston-teen-arts-council": {"url": "https://www.mfa.org/programs/teen-programs"},
  // https://info.umkc.edu/stahr/scholars/ (404 here) | the program's own high school page: "Participation is free" ... "a six-week summer experience with clinical observations, research projects" ... "Applications for the 2027 program open on November 15, 2026, and are due by February 1, 2027"
  "university-of-missouri-kansas-city-stahr-high-school-scholars-pr": {"url": "https://info.umkc.edu/stahr/scholars/high-school/"},
  // www.uno.edu now redirects to lsuneworleans.edu (the university's new name) | same page: "AMRI High School Summer Research Program" ... "8-week research experience"
  "uno-amri-hs-research": {"url": "https://www.lsuneworleans.edu/amri/summer-outreach/research-program-high-school-students"},
  // mylosfa.la.gov now redirects to losfa.laregents.edu | same page: "The TOPS Opportunity Award | LOSFA"
  "louisiana-office-of-student-financial-assistance-tops-opportunit": {"url": "https://losfa.laregents.edu/tops/the-tops-opportunity-award/"},
  // /expanding-walls now redirects here | same page: "A free, eight-month, photography-based program for a select group of high school-aged youth."
  "the-studio-museum-in-harlem-expanding-the-walls": {"url": "https://www.studiomuseum.org/expanding-the-walls"},
  // /about-science-engineering-fair now redirects here | same page: "Science & Engineering Fair — Minnesota Academy of Science"
  "minnesota-academy-of-science-minnesota-state-science-and-enginee": {"url": "https://www.mnmas.org/science-engineering-fair"},
};
