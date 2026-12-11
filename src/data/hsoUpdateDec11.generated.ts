/* Catalogue update of 2026-12-11: the listings flagged in the Dec 10 re-check, fixed from their
   official pages. Each change's evidence is a comment above it. */

import type { Opportunity } from "@/data/opportunities";

export const DEC11_FIXES: Record<string, Partial<Opportunity>> = {
  // https://k12stem.engineering.nyu.edu/programs/arise | "Application Deadline - 1/22/27 by 5PM" ... "Program Session: 5/31/27 - 8/6/27" (the page's timeline now agrees: "Submission Deadline January 22")
  "nyu-arise": {"deadline": "2027-01-22"},
  // https://education.asianart.org/internships/ (the old about.asianart.org/art-speak/ link now redirects here) | "ArtSpeak is a paid internship that gives high school students the opportunity to learn, create, and connect" ... "Applications will open in early February." (the program is running; the 2027 deadline is not posted yet)
  "asian-art-museum-art-speak": {"url": "https://education.asianart.org/internships/"},
  // https://precollege.barnard.edu/nextgen-leadership-institute | "Choose a course in Scientific Exploration, Literature & Performing Arts, or Global Humanities" ... "All students also participate in Leadership in Action ... and Foundations for Well-Being" ... "Session I: June 28 - July 16, 2027 Session II: July 19 - August 6, 2027 Each session is a separate three-week experience, with residential and commuter options available." | precollege-admissions: "Noncredit Institutes Open to rising sophomores, juniors, and seniors."
  "barnard-college-the-young-women-s-leadership-institute": {"url": "https://precollege.barnard.edu/nextgen-leadership-institute", "blurb": "Barnard College's NextGen Leadership Institute, formerly the Young Women's Leadership Institute, is a noncredit, tuition-based summer program in New York City for rising high school sophomores, juniors and seniors. Students take a course in Scientific Exploration, Literature & Performing Arts, or Global Humanities, and all join the Leadership in Action and Foundations for Well-Being programs. In 2027, Session I runs June 28 to July 16 and Session II runs July 19 to August 6, each with residential and commuter options."},
  // https://ebird.org/about/resources/for-young-birders/young-birders-event (the event's page moved here) | "High school-aged young birders (students entering grades 10-12 in the fall, generally ages 14 - 17) from anywhere in the world are invited to apply."
  "cornell-lab-of-ornithology-the-cornell-lab-young-birders-event": {"url": "https://ebird.org/about/resources/for-young-birders/young-birders-event"},
  // https://www.legion-aux.org/ala-girls-state-locations (the program's own domain, pagirlsstate.com, no longer resolves; this is the American Legion Auxiliary's official list of each state's program) | legion-aux.org/ala-girls-state: "High school juniors interested in applying to attend ALA Girls State are encouraged to contact their school counselor or their local American Legion Auxiliary units regarding the application process and deadline."
  "american-legion-auxiliary-department-of-pennsylvania-keystone-gi": {"url": "https://www.legion-aux.org/ala-girls-state-locations"},
};

/** Listings whose program no longer runs. */
export const DEC11_REMOVED: Record<string, string> = {
  // precollege.barnard.edu/plate-planet-lab now returns "You are not authorized to access this page", and the
  // Summer 2027 program list on precollege.barnard.edu/precollege-admissions no longer includes Plate + Planet Lab.
  "barnard-college-sustainable-food-institute-sustainable-food-inst": "/categories/summer-programs",
};
