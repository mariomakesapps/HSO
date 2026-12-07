/* Per-state detail for the state-chapter listings (Boys State, Girls State, Science Bowl regionals
   and similar families), written on 2026-12-07 from each chapter's own official page (source.url).
   These listings share one national blurb, so this is where each chapter's own dates, host campus,
   fee and application steps go. The comment above each entry holds the page excerpts every date,
   place, number and rule in it comes from; a chapter whose page gives none of these has no entry.
   Merged into detailFor() in opportunityDetails.ts after the hand-written and generated entries. */

import type { OpportunityDetail } from "@/data/opportunityDetails";

const CHECKED = "2026-12-07";

export const CHAPTER_DETAILS: Record<string, OpportunityDetail> = {
  /* ---------------- American Legion Boys State ---------------- */

  /* "COUNTDOWN TO THE 90TH AMERICAN LEGION ALABAMA BOYS STATE MAY 30TH- JUNE 5TH, 2027" */
  "the-american-legion-department-of-alabama-alabama-boys-state": {
    body: ["The 90th session of American Legion Alabama Boys State runs from May 30 to June 5, 2027."],
    source: { url: "https://alboysstate.org/", checked: CHECKED },
  },
  /* "The American Legion Arizona Boys State 2027 will take place from Sunday, June 6 to Saturday, June 12, 2027 at the University of Arizona campus in Tucson." */
  "the-american-legion-department-of-arizona-arizona-boys-state": {
    body: ["Arizona Boys State 2027 runs from Sunday, June 6 to Saturday, June 12, 2027, on the University of Arizona campus in Tucson."],
    source: { url: "https://azlegion.org/boysstate/", checked: CHECKED },
  },
  /* "Arkansas Boys State is an immersive civics education and leadership experience designed for high school juniors. Since 1940, the week-long summer program, sponsored by the American Legion" "During their week at Arkansas Boys State, delegates are assigned a political party, city, and county." "Arkansas Boys State 2027: May 30–June 4, 2027" "From day one at your dorm to day six at the Capitol" */
  "the-american-legion-department-of-arkansas-arkansas-boys-state": {
    body: [
      "Arkansas Boys State has run every summer since 1940. The 2027 session is May 30 to June 4, 2027.",
      "Each delegate is assigned a political party, a city and a county, and the week ends at the Capitol.",
    ],
    source: { url: "https://arboysstate.org/", checked: CHECKED },
  },
  /* "2027 Schedule Application Dates Opens : November 1st, 2026 Closes : May 1st, 2027 (all complete applications due by May 1st) Program Dates Check In : June 6th, 2027 Check out: June 12th, 2027 Location Northeastern Junior College, Sterling CO Registration Fee A $250 delegate registration fee is required for participation at 2027 Colorado Boys State. Online payment is to be made at the time of registration." "Eligibility for optional college credit (UCCS tuition not included)" "Prior to April 1 – Full Refund of delegate registration fee April 1 – April 30 – 50% refund of delegate registration fee May 1 or after – Delegate registration fee is nonrefundable" */
  "the-american-legion-department-of-colorado-colorado-boys-state": {
    body: [
      "Colorado Boys State 2027 is held at Northeastern Junior College in Sterling. Delegates check in on June 6, 2027 and check out on June 12, 2027.",
      "Delegates can earn optional college credit through UCCS; that tuition is not included in the registration fee.",
    ],
    cost: "A $250 delegate registration fee, paid online at registration. It is fully refunded for withdrawals before April 1, half refunded for withdrawals from April 1 to 30, and not refunded from May 1.",
    howToApply: [
      "Applications open November 1, 2026.",
      "All complete applications are due by May 1, 2027.",
    ],
    source: { url: "https://colegionboysstate.org/", checked: CHECKED },
  },
  /* "BOYS STATE 2026 University of New Haven The 2026 Program has concluded. Look for applications for the 2027 Boys State program beginning mid February of 2027." "our 2026 Boys State Program has just wrapped up at the University of New Haven, 300 Boston Post Rd, West Haven, CT. June 27 - July 2, 2026." "Citizens of The American Legion Boys State of Connecticut are eligible to receive college credit and scholarships for participating and successfully completing Boys State." */
  "the-american-legion-department-of-connecticut-connecticut-boys-s": {
    body: [
      "The 2026 session ran June 27 to July 2, 2026, at the University of New Haven in West Haven.",
      "Delegates who complete the program are eligible for college credit and scholarships.",
    ],
    howToApply: ["Applications for the 2027 program are expected from mid-February 2027."],
    source: { url: "https://ctboysstate.org/", checked: CHECKED },
  },
  /* "Georgia Boys State is a comprehensive one week course in state and local government and is a program of the American Legion Department of Georgia. The date for the program is June 13-19, 2027 and will be held at Valdosta State University in Valdosta." */
  "the-american-legion-department-of-georgia-georgia-boys-state": {
    body: ["Georgia Boys State 2027 runs June 13 to 19, 2027, at Valdosta State University in Valdosta."],
    source: { url: "https://www.dogboysstate.org/", checked: CHECKED },
  },
  /* "The 2026 session of Gem Boys State will be held Sunday, May 31 to Friday June 5, 2026 at Gowen Field in Boise, ID. There will be a limit of 120 boys selected to attend. Please apply early to ensure your selection, after we reach 120 a stand-by list will be instituted." */
  "the-american-legion-department-of-idaho-gem-boys-state": {
    body: [
      "The Department of Idaho's page lists the 2026 session at Gowen Field in Boise, May 31 to June 5, 2026.",
      "Places are limited to 120 boys. Once 120 are selected, later applicants go on a stand-by list, so the Legion asks students to apply early.",
    ],
    source: { url: "https://idaho.legion.org/idaho/boysstate", checked: CHECKED },
  },
  /* "American Legion Illinois Premier Boys State 90th Session – June 12th – 18th, 2027 Hosted at Eastern Illinois University" "The $400 fee is usually covered by a local American Legion Post or sponsor" */
  "the-american-legion-department-of-illinois-american-legion-illin": {
    body: ["The 90th session of Illinois Premier Boys State runs June 12 to 18, 2027, hosted at Eastern Illinois University."],
    cost: "The fee is $400, which a local American Legion post or sponsor usually covers.",
    source: { url: "https://illinoisboysstate.org/", checked: CHECKED },
  },
  /* "HOOSIER BOYS STATE Registration Opens January 11, 2027 Program Dates: June 13-18, 2027" "Hoosier Boys State is a program for boys going into their senior year of high school." */
  "the-american-legion-department-of-indiana-hoosier-boys-state": {
    body: ["Hoosier Boys State 2027 runs June 13 to 18, 2027, for boys going into their senior year of high school."],
    howToApply: ["Registration opens January 11, 2027."],
    source: { url: "https://www.hoosierboysstate.org/", checked: CHECKED },
  },
  /* "June 20-25, 2027 Open to Junior Boys in the Graduating Class of 2028" "American Legion Boys State of Iowa is a six-day immersive civics camp" */
  "the-american-legion-department-of-iowa-american-legion-boys-stat": {
    body: ["American Legion Boys State of Iowa is a six-day session. In 2027 it runs June 20 to 25 and is open to junior boys in the graduating class of 2028."],
    source: { url: "https://iowaboysstate.org/", checked: CHECKED },
  },
  /* "The 2027 session of Kansas Boys State will be June 6th to June 12th, 2027 at Kansas State University in Manhattan." */
  "the-american-legion-department-of-kansas-boys-state-of-kansas": {
    body: ["The 2027 session of Kansas Boys State runs June 6 to 12, 2027, at Kansas State University in Manhattan."],
    source: { url: "https://ksbstate.org/", checked: CHECKED },
  },
  /* "The American Legion Boys State of Kentucky is a six-day hands-on experience in the operation and fundamentals of government." "The first session of Kentucky Boys State was held on the campus of Western Kentucky State College, Bowling Green, Ky., August 4th through the 10th, 1940. Since the initial session, over 20,000 outstanding Kentucky young men have attended" "the actual operation of city, county, and state offices, as organized under the plans of a mythical 51st state." */
  "the-american-legion-department-of-kentucky-kentucky-boys-state": {
    body: [
      "Kentucky Boys State is a six-day session in which delegates run the city, county and state offices of a mythical 51st state.",
      "The first session was held at Western Kentucky State College in Bowling Green in August 1940, and more than 20,000 Kentucky students have attended since.",
    ],
    source: { url: "https://kyboysstate.net/", checked: CHECKED },
  },
  /* "American Legion Louisiana Boys State June 27 – July 3, 2027 Hosted on the campus of Southeastern Louisiana University" */
  "the-american-legion-department-of-louisiana-louisiana-boys-state": {
    body: ["Louisiana Boys State 2027 runs June 27 to July 3, 2027, on the campus of Southeastern Louisiana University."],
    source: { url: "https://laboysstate.com/", checked: CHECKED },
  },
  /* "Application Deadline: May 1, 2027" "Maryland Boys State ✓ Eligibility Requirements Male 2026–2027 High School Juniors At least 1 semester remaining in Senior Year Not previously participated or planning to participate in any other Boys State program 📍 McDaniel College , Westminster, MD 📅 June 20–26, 2027 (subject to change) Application portal open as of November 1, 2026" */
  "the-american-legion-department-of-maryland-maryland-boys-state": {
    body: ["Maryland Boys State 2027 is planned for June 20 to 26, 2027 (subject to change) at McDaniel College in Westminster."],
    eligibility: "Male high school juniors in 2026–27 with at least one semester of senior year remaining, who have not taken part in, and do not plan to take part in, any other Boys State program.",
    howToApply: [
      "The application portal opened on November 1, 2026.",
      "Applications are due by May 1, 2027.",
    ],
    source: { url: "https://mdlegion.org/boysstate/", checked: CHECKED },
  },
  /* "The American Legion of Michigan's Boys State is June 20-26, 2027" "Open to high school juniors At Hillsdale College" "Be a male high school student Completed junior year of high school or an accredited home-school equivalent" */
  "the-american-legion-department-of-michigan-michigan-boys-state": {
    body: ["Michigan Boys State 2027 runs June 20 to 26, 2027, at Hillsdale College."],
    eligibility: "Male high school students who have completed their junior year, or an accredited home-school equivalent.",
    source: { url: "https://michiganboysstate.org/", checked: CHECKED },
  },
  /* "We are excited about our 78th session and our 11th year on the beautiful St. John s University Campus in Collegeville, Minnesota. The 2027 session of the Minnesota Boys State is June 13-19, 2027. This year we are expecting 200+ delegates!" */
  "the-american-legion-department-of-minnesota-minnesota-boys-state": {
    body: ["The 78th session of Minnesota Boys State runs June 13 to 19, 2027, on the St. John's University campus in Collegeville, its 11th year there. The program expects more than 200 delegates."],
    source: { url: "https://www.mnboysstate.org/", checked: CHECKED },
  },
  /* "Mississippi American Legion Boys State Dates: May 24, 2026 – May 30, 2026 Location: University of Mississippi Delegate Application Opens: February 1, 2026 Application Deadline: May 9, 2026" */
  "the-american-legion-department-of-mississippi-mississippi-boys-s": {
    body: ["The 2026 session ran May 24 to 30, 2026, at the University of Mississippi. For that session, delegate applications opened on February 1 and closed on May 9."],
    source: { url: "https://msboysstate.com/", checked: CHECKED },
  },
  /* "June 19-26, 2027 / 87th MBS SESSION" "The American Legion Boys State of Missouri is an eight-day hands on experience in the operation and fundamentals of government." "$2M in annual scholarships available 67K Missouri High School students have participated in Missouri Boys State" */
  "the-american-legion-department-of-missouri-missouri-boys-state": {
    body: [
      "Missouri Boys State runs for eight days. The 87th session is June 19 to 26, 2027.",
      "The program reports about $2 million in scholarships available each year, and about 67,000 Missouri high school students have taken part.",
    ],
    source: { url: "https://www.moboysstate.org/", checked: CHECKED },
  },
  /* "the 2026 session will take place from June 14-20, 2026, at Carroll College in Helena, Montana." */
  "the-american-legion-department-of-montana-montana-boys-state": {
    body: ["The 2026 session ran June 14 to 20, 2026, at Carroll College in Helena, alongside Montana American Legion Auxiliary Girls State."],
    source: { url: "https://www.mtlegion.org/americanlegionboysstate.html", checked: CHECKED },
  },
  /* "Kap Nedunoori was elected Governor of the 86th session of Cornhusker Boys' State" "Cornhusker Boys' State has two fictitious political parties, the Nationalists and Federalists. These parties are formed each year from scratch" "Cornhusker Boys' State Visits State Capitol 2026 ... Courts and legislature hold sessions at Capitol" "The Bulletin has been the newspaper for Cornhusker Boys' State for over 20 years!" "2026 CBS Bulletin – Monday Edition 01 June 2026" */
  "the-american-legion-department-of-nebraska-cornhusker-boys-state": {
    body: [
      "Cornhusker Boys' State held its 86th session in June 2026. Its two fictitious parties, the Nationalists and the Federalists, are formed from scratch each year, and the courts and legislature hold sessions at the State Capitol.",
      "Delegates also produce The Bulletin, the session's daily newspaper for more than 20 years.",
    ],
    source: { url: "https://cornhuskerboysstate.org/", checked: CHECKED },
  },
  /* "The 2026 Session will take place from June 12th to 19th on the University of Nevada Reno Campus." "Earn College Credit While attending Boys State you may apply for academic credit. This is optional and paid directly to program administrator." */
  "the-american-legion-department-of-nevada-nevada-boys-state": {
    body: [
      "The 2026 session ran June 12 to 19, 2026, on the University of Nevada, Reno campus.",
      "Delegates may apply for academic credit; it is optional and paid for separately, directly to the program administrator.",
    ],
    source: { url: "https://nevadaboysstate.org/home/", checked: CHECKED },
  },
  /* "NJ's premier youth leadership program since 1946" "the 81st session of American Legion Jersey Boys State! The session will take place from June 20-25, 2027. Application Coming Soon!" "Earn college credit that can be transferred anywhere" */
  "the-american-legion-department-of-new-jersey-american-legion-jer": {
    body: [
      "American Legion Jersey Boys State has run since 1946. The 81st session is June 20 to 25, 2027.",
      "Delegates can earn college credit that the program says transfers anywhere.",
    ],
    howToApply: ["The 2027 application is listed as coming soon."],
    source: { url: "https://aljbs.org/", checked: CHECKED },
  },
  /* "The 2026 New Mexico Staters Program is taking place May 31 to June 5 at Eastern New Mexico University." */
  "the-american-legion-department-of-new-mexico-new-mexico-boys-sta": {
    body: ["The 2026 session, run as the New Mexico Staters Program, took place May 31 to June 5, 2026, at Eastern New Mexico University."],
    source: { url: "https://www.nmboysstate.org/", checked: CHECKED },
  },
  /* "The 2027 Application is now live." "The first session of what is now American Legion Boys State was held at the fairgrounds in Springfield, Illinois in 1935. North Carolina was the eighth American Legion Department to sponsor a Boys State program, the first session being held in 1938." */
  "the-american-legion-department-of-north-carolina-tar-heel-boys-s": {
    body: ["North Carolina was the eighth American Legion department to sponsor a Boys State program; Tar Heel Boys State's first session was held in 1938."],
    howToApply: ["The 2027 application is open on the Tar Heel Boys State site."],
    source: { url: "https://tarheelboysstate.org/", checked: CHECKED },
  },
  /* "North Dakota Boys State is an immersive summer leadership academy designed for young men who have just completed their junior year of high school." "you will participate in a variety of real-world simulations which include the NDBS Senate, House of Representatives, our nationally-recognized Disaster Emergency Management Simulation, and our leading journalistic wing NoKoBoTa." */
  "the-american-legion-department-of-north-dakota-north-dakota-boys": {
    body: ["North Dakota Boys State is for young men who have just completed their junior year. Its simulations include the NDBS Senate and House of Representatives, a Disaster Emergency Management Simulation and NoKoBoTa, the program's journalism wing."],
    source: { url: "https://sites.google.com/ndboysstate.org/northdakotaboysstate/home", checked: CHECKED },
  },
  /* "6/13/27 thru 6/20/27" "The Hetuck is the delegate-run news source at American Legion Buckeye Boys State." "EVENING ASSEMBLY LIVE STREAM" */
  "the-american-legion-department-of-ohio-american-legion-buckeye-b": {
    body: [
      "American Legion Buckeye Boys State 2027 runs June 13 to 20, 2027.",
      "Delegates run The Hetuck, the program's own news source, and the evening assemblies are streamed live.",
    ],
    source: { url: "https://www.ohiobuckeyeboysstate.com/", checked: CHECKED },
  },
  /* "Check-in Time is 9:00 AM Dates: June 21-27 2026." */
  "the-american-legion-department-of-oregon-oregon-boys-state": {
    body: ["The 2026 session ran June 21 to 27, 2026, with check-in at 9:00 a.m. on the first day."],
    source: { url: "https://orlegion.org/programs/boys-state/", checked: CHECKED },
  },
  /* "Only males who have successfully completed their junior year of high school and have at least one semester of high school remaining are to be considered. Any boy who has previously attended a boys State is not eligible to attend a second session." "Fees, or "tuition," are paid by American Legion Posts, with little or no expense to a young man and his family." */
  "the-american-legion-department-of-pennsylvania-keystone-boys-sta": {
    body: ["Keystone Boys State is a week-long summer program built around a model state with its own governing bodies and elected officials, rather than classroom lectures."],
    eligibility: "Boys who have completed their junior year and have at least one semester of high school remaining. Anyone who has already attended a Boys State cannot attend a second session.",
    cost: "The fee is paid by American Legion posts, with little or no expense to the student and family.",
    source: { url: "https://pa-legion.com/programs/student-and-youth/keystone-boys-state-program/", checked: CHECKED },
  },
  /* "2027 American Legion Family Boys and Girls State Program Little Rhody Boys/Girls State will begin on Sunday, June 20th, and run through Friday, June 25th 2027. Session will be held at St Andrews School, 63 Federal Rd Barrington RI 02806 . Space is limited!" */
  "the-american-legion-department-of-rhode-island-little-rhody-boys": {
    body: ["Little Rhody Boys State runs alongside Girls State from Sunday, June 20 to Friday, June 25, 2027, at St. Andrew's School in Barrington. Space is limited."],
    source: { url: "https://www.littlerhodyboysstate.com/", checked: CHECKED },
  },
  /* "PBS 2027: June 6 – 12" menu: "SCHOOLS SCHOOL OF THE ARTS LAW SCHOOL LEADERSHIP SCHOOL CRIMINAL JUSTICE ACADEMY COLLEGE 101" */
  "the-american-legion-department-of-south-carolina-palmetto-boys-s": {
    body: [
      "Palmetto Boys State 2027 runs June 6 to 12, 2027.",
      "Alongside the mock government, the program runs its own schools: a School of the Arts, Law School, Leadership School, Criminal Justice Academy and College 101.",
    ],
    source: { url: "https://palmettoboysstate.com/", checked: CHECKED },
  },
  /* "The 84th session will be held on the campus of Northern State University in Aberdeen, SD from May 31 - June 4, 2027 and we are expecting up to 300 delegates to attend the session." */
  "the-american-legion-department-of-south-dakota-south-dakota-boys": {
    body: ["The 84th session of South Dakota Boys State runs May 31 to June 4, 2027, at Northern State University in Aberdeen, with up to 300 delegates expected."],
    source: { url: "https://southdakotaboysstate.org/", checked: CHECKED },
  },
  /* "Application Dates "Notice of Interest Date" November 1, 2026 (See Tools) Opens: TBD Closes: April 25, 2027 Program Dates Check in: June 13, 2027 Graduation: June 19, 2027 Program Cost: $350.00" */
  "the-american-legion-department-of-utah-utah-boys-state": {
    body: ["Utah Boys State 2027 runs from check-in on June 13, 2027 to graduation on June 19, 2027."],
    cost: "The program cost is $350.",
    howToApply: [
      "Students can send a notice of interest from November 1, 2026.",
      "The application closes April 25, 2027; its opening date has not been announced.",
    ],
    source: { url: "https://utahboysstate.org/", checked: CHECKED },
  },
  /* "Dates & Times: Sunday, June 21st, 12:00 pm- Friday, June 26th, 10:30 am. Location: St. Michaels College, One Winooski Park, Colchester VT 05439 Cost: No costs to delegates. A $400 delegate fee is covered by the American Legion." (page headed "GMBS 2026"; June 21 fell on a Sunday in 2026) */
  "the-american-legion-department-of-vermont-vermont-boys-state": {
    body: ["Green Mountain Boys State's 2026 session ran from Sunday, June 21 to Friday, June 26, 2026, at Saint Michael's College in Colchester."],
    cost: "No cost to delegates: the American Legion covers the $400 delegate fee.",
    source: { url: "https://vtlegion.org/boys_state.cfm", checked: CHECKED },
  },
  /* "Each delegate is assigned to a political party which has no philosophy or platform until the delegates develop one. Delegates use the basic laws and procedures of the State of Virginia as a guide for their week." "two delegates from Virginia Boys State will have this honor" (Boys Nation) "The citizens are organized into two political parties: the Nationalist Party and the Federalist Party." */
  "the-american-legion-department-of-virginia-virginia-boys-state": {
    body: [
      "Delegates are split between the Nationalist and Federalist parties, which have no platform until the delegates write one, and they use Virginia's own laws and procedures as the guide for their week.",
      "Two Virginia delegates are chosen to attend Boys Nation in Washington, D.C.",
    ],
    source: { url: "https://www.vaboysstate.org/", checked: CHECKED },
  },
  /* "88th Annual American Legion Mountaineer Boys State June 6, 2027 – June 12, 2027" */
  "the-american-legion-department-of-west-virginia-mountaineer-boys": {
    body: ["The 88th annual American Legion Mountaineer Boys State runs June 6 to 12, 2027."],
    source: { url: "https://wvboysstate.org/", checked: CHECKED },
  },
  /* "JUNE 13-19, 2027 UNIVERSITY OF WISCONSIN—EAU CLAIRE" "Boys State will be holding its 83rd session. We are excited to welcome hundreds of young leaders from across Wisconsin to the UW-Eau Claire campus" "participants become citizens of one of 27 cities and one of 9 counties." */
  "the-american-legion-department-of-wisconsin-badger-boys-state": {
    body: ["The 83rd session of Badger Boys State runs June 13 to 19, 2027, at the University of Wisconsin–Eau Claire. Each delegate becomes a citizen of one of 27 cities and one of 9 counties."],
    source: { url: "https://badgerboysstate.org/", checked: CHECKED },
  },

  /* https://www.delawaregirlsstate.org/ | "American Legion Delaware Boys State June 14 - 19, 2026 American Legion Auxiliary Delaware Girls State June 21 - 26, 2026 High school students who completed their junior year are competitively selected and proudly sponsored by the Delaware American Legion family as delegates of the Delaware Boys or Girls State programs." */
  "the-american-legion-department-of-delaware-delaware-boys-state": {
    body: ["The 2026 session of Delaware Boys State ran June 14 to 19, 2026. Delegates are students who have completed their junior year, selected competitively and sponsored by the Delaware American Legion family."],
    source: { url: "https://www.delawaregirlsstate.org/", checked: CHECKED },
  },

  /* ---------------- American Legion Auxiliary Girls State ---------------- */

  /* "The 2027 Session of ALA Alabama Girls State will take place June 6-11, 2027 on the campus of The University of Alabama." */
  "american-legion-auxiliary-department-of-alabama-alabama-girls-st": {
    body: ["The 2027 session of ALA Alabama Girls State runs June 6 to 11, 2027, on the campus of the University of Alabama."],
    source: { url: "https://www.alabamagirlsstate.com/", checked: CHECKED },
  },
  /* "2027 Alaska Girls State dates are June 1-6, 2027." */
  "american-legion-auxiliary-department-of-alaska-alaska-girls-stat": {
    body: ["ALA Alaska Girls State 2027 runs June 1 to 6, 2027."],
    source: { url: "https://alaskalegionauxiliary.org/girls-state/", checked: CHECKED },
  },
  /* "ALA CO Girls State 2027, June 13, 2027 to June 19, 2027 Northeastern Junior College in Sterling, CO" "Girls State program is provided to qualified girls free of charge." "ALA CO Girls State (ALACGS) Delegate Applications are due by May 1, 2027" "Samsung Scholarship due June 13th, 2027 at midnight. Do not wait until after school ends to fill out the application, it requires signatures from your school and signed transcripts." */
  "american-legion-auxiliary-department-of-colorado-colorado-girls": {
    body: ["ALA Colorado Girls State 2027 runs June 13 to 19, 2027, at Northeastern Junior College in Sterling."],
    cost: "Free: the program is provided to qualified girls free of charge.",
    howToApply: [
      "Delegate applications are due by May 1, 2027.",
      "The application needs signatures from your school and signed transcripts, so the Auxiliary advises not leaving it until school ends.",
    ],
    source: { url: "https://alacolorado.org/Girls-state/", checked: CHECKED },
  },
  /* "American Legion Auxiliary Delaware Girls State June 21 - 26, 2026 High school students who completed their junior year are competitively selected and proudly sponsored by the Delaware American Legion family" */
  "american-legion-auxiliary-department-of-delaware-delaware-girls": {
    body: ["The 2026 session of Delaware Girls State ran June 21 to 26, 2026. Delegates are students who have completed their junior year, selected competitively and sponsored by the Delaware American Legion family."],
    source: { url: "https://www.delawaregirlsstate.org/", checked: CHECKED },
  },
  /* "Payment ALA Units sponsoring girls shall make checks payable to Georgia Girls State. ($350.00)" */
  "american-legion-auxiliary-department-of-georgia-georgia-girls-st": {
    body: ["Georgia Girls State delegates are sponsored by local American Legion Auxiliary units."],
    cost: "The sponsoring Auxiliary unit pays Georgia Girls State $350 for each delegate.",
    source: { url: "https://www.georgiagirlsstate.org/", checked: CHECKED },
  },
  /* "High School Juniors APPLY TODAY 1 week in June" "APPLY BY MARCH 15 FOR JUNE 2027 SESSION" "sends two delegates (all-expenses-paid) to Washington, D.C. to represent their own state at ALA Girls Nation in July. ALAHGS is thrilled to partner for housing with Hawaii Pacific University" */
  "american-legion-auxiliary-department-of-hawaii-hawaii-girls-stat": {
    body: [
      "ALA Hawai'i Girls State is a one-week program in June for high school juniors, with housing provided through Hawaii Pacific University.",
      "Two delegates go on, all expenses paid, to represent Hawai'i at ALA Girls Nation in Washington, D.C. in July.",
    ],
    howToApply: ["Apply by March 15 for the June 2027 session."],
    source: { url: "https://www.hawaiigirlsstate.org/", checked: CHECKED },
  },
  /* "The American Legion Auxiliary Presents The 79th Annual Idaho Syringa Girls State June 14th-19th, 2026" */
  "american-legion-auxiliary-department-of-idaho-syringa-girls-stat": {
    body: ["The 79th annual Idaho Syringa Girls State ran June 14 to 19, 2026."],
    source: { url: "https://www.idgirlsstate.org/", checked: CHECKED },
  },
  /* "The American Legion Auxiliary presents: Illini Girls State June 20 - 26, 2027" */
  "american-legion-auxiliary-department-of-illinois-illinois-girls": {
    body: ["ALA Illini Girls State 2027 runs June 20 to 26, 2027."],
    source: { url: "https://alaigs.org/", checked: CHECKED },
  },
  /* "The 2027 Session of American Legion Auxiliary Iowa Girls State will be held June 13-18, 2027" "Girls State Citizens must be between their junior and senior year of high school and are selected by their local American Legion Auxiliary Unit which pays the $500 fee." "Citizen Registration Opens January 1st." */
  "american-legion-auxiliary-department-of-iowa-iowa-girls-state": {
    body: ["The 2027 session of ALA Iowa Girls State runs June 13 to 18, 2027."],
    eligibility: "Students between their junior and senior year of high school, selected by their local American Legion Auxiliary unit.",
    cost: "The local Auxiliary unit that selects the delegate pays the $500 fee.",
    howToApply: ["Citizen registration opens January 1."],
    source: { url: "https://www.iowagirlsstate.org/", checked: CHECKED },
  },
  /* "MD Girls State — A week that shapes a lifetime. JUNE 20–25, 2027 SALISBURY UNIVERSITY SALISBURY, MD" "Eligibility and Application Timeline for 2027 Session Female 2026-2027 high school junior Arrive for Girls State June 20, 2027 Apply Nov. 15, 2026 – May 1, 2027 No participation in other Girls States ≥1 semester" "Maryland Girls State and McDaniel College have formed a partnership to offer college credit and scholarship aid for Girls Staters who are admitted to study at their institution." */
  "american-legion-auxiliary-department-of-maryland-maryland-girls": {
    body: [
      "Maryland Girls State 2027 runs June 20 to 25, 2027, at Salisbury University.",
      "Through a partnership with McDaniel College, Girls Staters who are admitted there can receive college credit and scholarship aid.",
    ],
    eligibility: "Female high school juniors in 2026–27 with at least one semester of high school remaining, who have not taken part in another Girls State.",
    howToApply: ["Applications are accepted from November 15, 2026 to May 1, 2027."],
    source: { url: "https://mdboysgirlsstate.org/girls-state", checked: CHECKED },
  },
  /* "American Legion Auxiliary MISSOURI GIRLS STATE June 19-26, 2027 Lindenwood University in St. Charles, Missouri" "established in 1940 as one of the first 11 ALA Girls State programs in the nation. The inaugural session was held that summer at William Woods College (now University) in Fulton, Missouri" "That first year, 213 citizens participated" "Then in 2022, ALA MGS moved to its current home at Lindenwood Univer[sity]" */
  "american-legion-auxiliary-department-of-missouri-missouri-girls": {
    body: [
      "ALA Missouri Girls State 2027 runs June 19 to 26, 2027, at Lindenwood University in St. Charles, its home since 2022.",
      "It was founded in 1940 as one of the first 11 ALA Girls State programs; 213 citizens attended the first session at William Woods College in Fulton.",
    ],
    source: { url: "https://www.missourigirlsstate.org/", checked: CHECKED },
  },
  /* "NEXT SESSION June 17 to 23, 2027 · University of Nevada, Reno Registration closes June 10, 2027" "Since 1947 79 sessions and counting" "67 bills written by 2026 participants" "Two participants are elected to represent Nevada at ALA Girls Nation in Washington, D.C." */
  "american-legion-auxiliary-department-of-nevada-nevada-girls-stat": {
    body: [
      "Nevada Girls State 2027 runs June 17 to 23, 2027, at the University of Nevada, Reno. The program has run since 1947.",
      "Participants draft and vote on bills in their own Senate and Assembly (2026 participants wrote 67), and two are elected to represent Nevada at ALA Girls Nation in Washington, D.C.",
    ],
    howToApply: ["Registration closes June 10, 2027."],
    source: { url: "https://nevadagirlsstate.net/", checked: CHECKED },
  },
  /* "This event has passed. Buckeye Girls State 2026 Session June 7 - June 13" */
  "american-legion-auxiliary-department-of-ohio-buckeye-girls-state": {
    body: ["The 2026 session of Buckeye Girls State ran June 7 to 13, 2026."],
    source: { url: "https://alaohio.org/events/buckeye-girls-state-2026-session/", checked: CHECKED },
  },
  /* "2027 SESSION INFORMATION ALA Texas Girls State will be held at Texas Lutheran University in Seguin, Texas from June 13-19, 2027. Registration is open through May 1, 2027." */
  "american-legion-auxiliary-department-of-texas-texas-girls-state": {
    body: ["ALA Texas Girls State 2027 runs June 13 to 19, 2027, at Texas Lutheran University in Seguin."],
    howToApply: ["Registration is open through May 1, 2027."],
    source: { url: "https://www.girls-state.org/", checked: CHECKED },
  },
  /* "ALA Utah Girls State June 6 - 11, 2027" */
  "american-legion-auxiliary-department-of-utah-utah-girls-state": {
    body: ["ALA Utah Girls State 2027 runs June 6 to 11, 2027."],
    source: { url: "https://www.alautahgirlsstate.org/", checked: CHECKED },
  },
  /* "2027 Virginia Girls State will be on the campus of Longwood University from Sunday, June 20 to Friday, June 25, 2027. All delegates must arrive by 3:00pm on Sunday, June 20th" "The program ends Friday, June 25 at 3:00pm. Delegates MUST stay until 3 on Friday for program credit." "April 15, 2027 – All delegate fees received by district registrars May 1, 2027 – Last day to request a refund May 15, 2027 – All delegates must be registered June 1, 2027 – Onl[ine health forms]" */
  "american-legion-auxiliary-department-of-virginia-virginia-girls": {
    body: ["Virginia Girls State 2027 is on the Longwood University campus from Sunday, June 20 to Friday, June 25, 2027. Delegates must arrive by 3:00 p.m. on June 20 and stay until 3:00 p.m. on June 25 to receive program credit."],
    howToApply: [
      "All delegates must be registered by May 15, 2027, and online health forms completed by June 1, 2027.",
    ],
    source: { url: "https://www.vagirlsstate.org/", checked: CHECKED },
  },
  /* "June 6-12, 2027 Laramie County Community College Cheyenne, Wyoming" "Girl State, through LCCC offers 3 college credits, scholarships and many leadership opportunities during the session. Application process opens Feb. 1st and closes April 1st." "Registration - Due April 15th" */
  "american-legion-auxiliary-department-of-wyoming-wyoming-girls-st": {
    body: ["Wyoming Girls State 2027 runs June 6 to 12, 2027, at Laramie County Community College in Cheyenne. Through LCCC, the session offers 3 college credits as well as scholarships."],
    howToApply: [
      "Applications open February 1 and close April 1.",
      "Registration is due April 15.",
    ],
    source: { url: "https://www.wylegionaux.org/girls_state.html", checked: CHECKED },
  },

  /* ---------------- Poetry Out Loud (state programs) ---------------- */

  /* "The Alliance Theatre is thrilled to administer Poetry Out Loud for the state of Georgia in partnership with the National Endowment for the Arts" "Registration for the 2026-2027 program is now open through Wednesday, January 27, 2027 (11:59 PM)." "Individual Students (who are not affiliated with a registered School or Organization) are welcome to participate in the Poetry Out Loud program. Please complete the Interest Form for Individual Students, now open through Wednesday, January 27, 2027 (11:59 PM)" */
  "alliance-theatre-poetry-out-loud-georgia": {
    body: ["The Alliance Theatre runs Poetry Out Loud for Georgia in partnership with the National Endowment for the Arts. Students whose school is not registered can still take part through an individual interest form."],
    howToApply: ["Schools and organizations register, and individual students send the interest form, by 11:59 p.m. on Wednesday, January 27, 2027."],
    source: { url: "https://www.alliancetheatre.org/schools-educators/poetry-out-loud/", checked: CHECKED },
  },
  /* "Arizona's Poetry Out Loud program is administered by University of Arizona Poetry Center in partnership with the Arizona Commission on the Arts." "Register Now for 2027 Poetry Out Loud!" */
  "arizona-commission-on-the-arts-poetry-out-loud-arizona": {
    body: ["Arizona's Poetry Out Loud program is administered by the University of Arizona Poetry Center in partnership with the Arizona Commission on the Arts. Registration for the 2027 program is open."],
    source: { url: "https://azarts.gov/programs/poetry-out-loud/", checked: CHECKED },
  },
  /* "Lillian Baker, of Sheridan High School, poses Feb. 28 after earning the state championship title during the 2026 Poetry Out Loud c[ompetition]" "STATE LEVEL WINNER A $500 cash prize and an all-expense-paid trip with an adult chaperone to Washington, D.C., for the Arkansas Champion. A $300 cash stipend for the alternate Arkansas Champion for their school to purchase poetry materials" */
  "arkansas-arts-council-poetry-out-loud-arkansas": {
    body: ["The Arkansas champion receives a $500 cash prize and an all-expense-paid trip, with an adult chaperone, to the national finals in Washington, D.C. The alternate champion receives a $300 stipend for their school to buy poetry materials."],
    source: { url: "https://www.arkansasheritage.com/teacher-resources/poetry-out-loud", checked: CHECKED },
  },
  /* "the California Poetry Out Loud State Finals in Sacramento, and a chance to compete in the national competition in Washington, D.C. The California state champion receives: $200 cash prize and an all-expense-paid trip to Washington, D.C. $500 for their school to purchase literary materials" "MARIN COUNTY'S LILLIAN BRALY IS OUR 2026 CHAMPION" */
  "california-arts-council-poetry-out-loud-california": {
    body: ["California's state finals are held in Sacramento. The state champion receives $200 and an all-expense-paid trip to the national finals in Washington, D.C., and their school receives $500 for literary materials."],
    source: { url: "https://www.capoetryoutloud.org/", checked: CHECKED },
  },
  /* "Poetry Out Loud is a national teen recitation competition for Colorado students grades 9-12" "Registration deadline is December 11, 2026 Local/School Competitions must be completed by: February 1, 2027" "State Finals program fee due: February 12, 2027 Poetry Out Loud State Finals (Tentative): Febuary 28-March 1, 2027 | Denver Center for Performing Arts— Randy Weeks Conservatory Theatre Poetry Out Loud National Finals in Washington, DC: April 26-28, 2027" */
  "colorado-creative-industries-poetry-out-loud-colorado": {
    body: ["Colorado's 2027 state finals are planned for February 28 to March 1, 2027 (tentative) at the Denver Center for the Performing Arts' Randy Weeks Conservatory Theatre. The national finals in Washington, D.C. are April 26 to 28, 2027."],
    howToApply: [
      "Schools register by December 11, 2026.",
      "School competitions must be finished by February 1, 2027.",
      "The state finals program fee is due February 12, 2027.",
    ],
    source: { url: "https://www.empowered-people.com/copoet", checked: CHECKED },
  },
  /* "The students who win at the state level receive $200 and an all-expenses-paid trip (with a chaperone) to Washington, DC, for the National Finals. The state winner's school receives a $500 stipend for the pu[rchase of poetry books]" */
  "connecticut-office-of-the-arts-poetry-out-loud-connecticut": {
    body: ["Connecticut's state winner receives $200 and an all-expenses-paid trip, with a chaperone, to the national finals in Washington, D.C., and the winner's school receives a $500 stipend."],
    source: { url: "https://portal.ct.gov/decdartsportal/knowledge-base/articles/programs-and-services/poetry-out-loud/poetry-out-loud-program?language=en_US", checked: CHECKED },
  },
  /* "the Poetry Out Loud State Finals bring energy, passion, and powerful performances to the historic Smyrna Opera House." "Teachers and students may request cost-free virtual or in-person assistance in selecting poems, poetry performance techniques, and implementing the program." "Register Your School for Poetry Out Loud 2027" */
  "delaware-division-of-the-arts-poetry-out-loud-delaware": {
    body: ["Delaware's state finals are held at the historic Smyrna Opera House. Teachers and students can ask for free virtual or in-person help from poetry teaching artists with choosing poems and performance technique."],
    source: { url: "https://arts.delaware.gov/programs-events/poetry-out-loud/", checked: CHECKED },
  },
  /* "Important Dates December 11, 2026 Deadline to register your school's participation in Poetry Out Loud January 22, 2027 Deadline to register your state finalist February 20, 2027 State Competition -- Bradenton, FL April 26-28, 2027 Poetry Out Loud National Finals in Washington, DC" "Each winner at the state level will be eligible to compete nationally and will receive $200 and their school $500 for poetry materials. One runner-up in each state will receive $100; their school will receive $200" */
  "florida-division-of-arts-and-culture-poetry-out-loud-florida": {
    body: ["Florida's 2027 state competition is on February 20, 2027 in Bradenton. The state winner receives $200 and goes on to the national finals; the runner-up receives $100, and their schools receive $500 and $200 for poetry materials."],
    howToApply: [
      "Schools register by December 11, 2026.",
      "Each school registers its state finalist by January 22, 2027.",
    ],
    source: { url: "https://dos.fl.gov/cultural/programs/poetry-out-loud/", checked: CHECKED },
  },
  /* "2027 Poetry Out Loud Hawaiʻi important dates Registration due by Friday, December 18, 2026." "winner registration must be held by Friday, January 22, 2027. Hawaiʻi State Final Poetry Out Loud competition Sunday, February 21, 2027. State Champion and Chaperone must register by Wednesday, March 10, 2027. National Final competition in Washington, D.C., Monday April 26 – Wednesday April 28, 2027." */
  "hawaii-state-foundation-on-culture-and-the-arts-poetry-out-loud": {
    body: ["The 2027 Hawaiʻi state final is on Sunday, February 21, 2027, and the national final in Washington, D.C. runs April 26 to 28, 2027."],
    howToApply: [
      "Registration is due by Friday, December 18, 2026.",
      "School and organization winners are registered by Friday, January 22, 2027.",
      "The state champion and a chaperone register for the national final by March 10, 2027.",
    ],
    source: { url: "https://sfca.hawaii.gov/arts-education-programs/poetry-out-loud-program/", checked: CHECKED },
  },
  /* "The winner of each institution-level contest is invited to the state final in Boise" "September 1, 2026: POL online anthology goes live, registration opens for the 2026/2027 season. October 1, 2026: Registration closes. November 2 – December 18, 2026: Window to hold a contest at your institution." "January 15, 2027: Deadline for school champion materials. January 22, 2027: Idaho State Semifinals – Live on Zfair site, finalists determined. February 20, 2027: Idaho State Finals in-person in Boise. March 5, 2027: Deadline for state champ & chaperone to register for National Finals." */
  "idaho-commission-on-the-arts-poetry-out-loud-idaho": {
    body: ["Each school contest winner goes to Idaho's state semifinals, held live online on January 22, 2027. The finalists then compete at the in-person state finals in Boise on February 20, 2027."],
    howToApply: [
      "School registration for 2026–27 closed on October 1, 2026.",
      "Schools hold their contests between November 2 and December 18, 2026, and send champion materials by January 15, 2027.",
    ],
    source: { url: "https://arts.idaho.gov/poetry-out-loud/", checked: CHECKED },
  },
  /* "registration is now OPEN with the Alaska State Competition to take place in Juneau in March 2027, and the National Competition in Washington, DC at the end of April 2027." "We encourage all to participate, whether you're representing your school or participating as an individual." */
  "juneau-arts-and-humanities-council-poetry-out-loud-alaska": {
    body: ["The Juneau Arts & Humanities Council runs Alaska Poetry Out Loud. The 2027 state competition is in Juneau in March 2027, and students can enter through their school or as individuals."],
    source: { url: "https://www.jahc.org/education/alaska-poetry-out-loud/", checked: CHECKED },
  },
  /* "The 2025 State Final was held Saturday, March 8, 2025, at Andrew J. and Georgia Neese Gray Theatre at Washburn University in Topeka, KS." "All Kansas high schools are invited to participate. POL is free of cha[rge]" "Local winners advance to regional competition." "If 7 or more contestants compete at regional, 3 students will advance to the state final." */
  "kansas-creative-arts-industries-commission-poetry-out-loud-kansa": {
    body: ["In Kansas, school winners advance to regional contests and then to a state final; the most recent state final listed was held at the Neese Gray Theatre at Washburn University in Topeka. A regional with seven or more contestants sends three students to the state final."],
    source: { url: "https://www.kansascommerce.gov/program/kansas-creative-arts-and-industries-commission-kcaic/poetry-out-loud/", checked: CHECKED },
  },
  /* "Poetry Out Loud is hosted in Maine by the Maine Arts Commission in partnership with the Maine Humanities Council" "Registration Deadline: Tuesday, December 1, 2026" "Students begin at the classroom, school, or community level and have opportunities to advance through Maine's regional and statewide competitions." */
  "maine-arts-commission-poetry-out-loud-maine": {
    body: ["The Maine Arts Commission hosts the program with the Maine Humanities Council. Students start at classroom, school or community contests and can advance through regional and statewide competitions."],
    howToApply: ["Schools and organizations register by Tuesday, December 1, 2026."],
    source: { url: "https://mainearts.maine.gov/Pages/Programs/POL-Home", checked: CHECKED },
  },
  /* "MSAC collaborates with Maryland Humanities to produce Maryland's Poetry Out Loud program." "Schools and organizations need to host their local competition by Monday, January 11, 2027. Dates and locations for regional and state competitions will be announced by December 2026. Regional and state competitions take place between the end of January and ea[rly March]." "There will be monetary prizes for the students who place 1st, 2nd, and 3rd in the regional and stat[e competitions]" */
  "maryland-state-arts-council-poetry-out-loud-maryland": {
    body: ["The Maryland State Arts Council produces the program with Maryland Humanities. Regional and state competitions run from late January to early March, with prizes for first, second and third place at each."],
    howToApply: ["Schools and organizations hold their local competition by Monday, January 11, 2027."],
    source: { url: "https://www.msac.org/programs/poetry-out-loud", checked: CHECKED },
  },
  /* "Online registration opened on Sept. 9, 2026, and is now available via Michigan Humanities' grant and program portal." "Michigan high schools, libraries, and other youth-focused community organizations are eligible to take part; there is no cost for program partnership." "The Michigan Poetry Out Loud State Champion will receive at least $200, and their school/organization will receive $500 for poetry materials. The first runner-up will receive $100; their school/organization will receive $200" */
  "michigan-humanities-poetry-out-loud-michigan": {
    body: ["Michigan high schools, libraries and youth organizations can register free through Michigan Humanities' portal; registration opened September 9, 2026. The state champion receives at least $200 and the first runner-up $100, and their schools or organizations receive $500 and $200 for poetry materials."],
    source: { url: "https://www.michiganhumanities.org/poetry-out-loud/", checked: CHECKED },
  },
  /* "the Mississippi Poetry Out Loud state finals, which took place at Mississippi Public Broadcasting (MPB) in Jackson, MS, on March 4, 2026. Elayjah received $200, and the Mississippi School of the Arts received a $500 stipend" */
  "mississippi-arts-commission-poetry-out-loud-mississippi": {
    body: ["Mississippi's 2026 state finals were held at Mississippi Public Broadcasting in Jackson on March 4, 2026. The champion received $200, and their school a $500 stipend."],
    source: { url: "https://arts.ms.gov/programs/poetry-out-loud/", checked: CHECKED },
  },
  /* "In February and March, high school students from across the state will be competing in Montana Poetry Out Loud regional-level and State Finals events. The events are held free of charge and the public is invited to attend." */
  "montana-arts-council-poetry-out-loud-montana": {
    body: ["Montana's regional contests and state finals take place in February and March. The events are free, and the public can attend."],
    source: { url: "https://art.mt.gov/pol", checked: CHECKED },
  },
  /* "Since 2006, the Nevada Arts Council has been inspiring students through Nevada Poetry Out Loud." */
  "nevada-arts-council-poetry-out-loud-nevada": {
    body: ["The Nevada Arts Council has run Nevada Poetry Out Loud since 2006."],
    source: { url: "https://www.nvartscouncil.org/programs/arts-learning/poetry-out-loud/", checked: CHECKED },
  },
  /* "REGISTRATION DEADLINE December 15, 2026" "Poetry Out Loud (POL) encourages students in grades 9-12" */
  "ohio-arts-council-poetry-out-loud-ohio": {
    body: ["The Ohio Arts Council runs the program for students in grades 9 to 12."],
    howToApply: ["Schools register by December 15, 2026."],
    source: { url: "https://oac.ohio.gov/programs-and-services/poetry-out-loud", checked: CHECKED },
  },
  /* "Oklahoma A+ Schools Institute At the University of Central Oklahoma" "September 1, 2026 – School Registration Opens" "November 6, 2026 – School Registration Closes January 22, 2027 – Deadline to register for the State Competition" "March 3, 2027 – State Competition" */
  "oklahoma-a-schools-poetry-out-loud-oklahoma": {
    body: ["Oklahoma's program is run by the Oklahoma A+ Schools Institute at the University of Central Oklahoma. The 2027 state competition is on March 3, 2027."],
    howToApply: [
      "School registration closed on November 6, 2026.",
      "Students register for the state competition by January 22, 2027.",
    ],
    source: { url: "https://okaplus.org/poetry-out-loud/", checked: CHECKED },
  },
  /* "2027 Timeline January 13: School/Organization Registration Deadline (registration before Winter Break is encouraged) January 28: School/Organization Contest Complete & Deadline for Winner Registration February 9 & 11: Virtual Semi-Finals February 27: State Contest at the Patricia Reser Center for the Arts, Beaverton April 26-28: National Contest in Washington, DC" */
  "oregon-arts-commission-poetry-out-loud-oregon": {
    body: ["Oregon's 2027 virtual semi-finals are on February 9 and 11, and the state contest is on February 27 at the Patricia Reser Center for the Arts in Beaverton."],
    howToApply: [
      "Schools and organizations register by January 13, 2027; registering before winter break is encouraged.",
      "School contests finish, and winners are registered, by January 28, 2027.",
    ],
    source: { url: "https://www.oregon.gov/biz/aboutus/artscommission/special_projects/poetry-out-loud/pages/default.aspx", checked: CHECKED },
  },
  /* "Poetry Out Loud Pennsylvania state finals were held on March 3, 2026, at The Forum Auditorium, Harrisburg." "1,061 PA student participants from 42 schools, our 45 supporting educators, and the 14 state finalists." */
  "pennsylvania-council-on-the-arts-poetry-out-loud-pennsylvania": {
    body: ["Pennsylvania's 2026 state finals were held on March 3, 2026, at the Forum Auditorium in Harrisburg. That season, 1,061 students from 42 schools took part, and 14 reached the state finals."],
    source: { url: "https://www.pa.gov/agencies/coa/programs-and-events/poetry-out-loud", checked: CHECKED },
  },
  /* "School/Organization registration deadline Thursday, Dec. 31, 2026 at 11:59 p.m. ET School/Organization competition deadline Friday, Jan. 15, 2027" "State finalist registration deadline Friday, Jan. 29, 2027, 11:59 p.m. ET Poetry Out Loud State Finals Competition Saturday, March 6, 2027, 2 p.m., Columbia" "Are you interested in participating in POL but your school is not participating this year? Register for the competition taking place in your region!" "In 2018, Janae Claxton of Charleston became the first South Carolina student to win the National Poetry Out Loud competition!" */
  "south-carolina-arts-commission-poetry-out-loud-south-carolina": {
    body: [
      "South Carolina's 2027 state finals are on Saturday, March 6, 2027, at 2 p.m. in Columbia. Students whose school is not taking part can enter a regional competition instead.",
      "In 2018, Janae Claxton of Charleston became the first South Carolina student to win the national competition.",
    ],
    howToApply: [
      "Schools and organizations register by 11:59 p.m. ET on December 31, 2026, and hold their competition by January 15, 2027.",
      "State finalists register by 11:59 p.m. ET on January 29, 2027.",
    ],
    source: { url: "https://www.southcarolinaarts.com/direct-programs/arts-learning/poetry-out-loud/", checked: CHECKED },
  },
  /* "The statewide competition is held in February. The statewide winner receives $200, while his or her school library garners $500. The state's second place winner receives $100, and his or her school library, $250." "Participation is open to high schools and nonprofit organizations serving high school students, throughout the state of Texas." */
  "texas-commission-on-the-arts-poetry-out-loud-texas": {
    body: ["Texas holds its statewide competition in February. The winner receives $200 and their school library $500; second place receives $100 and their school library $250. High schools and nonprofits serving high school students anywhere in Texas can take part."],
    source: { url: "https://www.arts.texas.gov/initiatives/poetry-out-loud/", checked: CHECKED },
  },
  /* "Participating schools may request free hands-on student workshops with Utah Poet Laureate Lisa Bickmore!" "The 2026/27 contest is coming soon. The entry deadline will be December 11, 2026!" */
  "utah-division-of-arts-and-museums-poetry-out-loud-utah": {
    body: ["Participating Utah schools can request free hands-on workshops for students with the Utah Poet Laureate."],
    howToApply: ["The entry deadline for the 2026–27 contest is December 11, 2026."],
    source: { url: "https://artsandmuseums.utah.gov/poetry-out-loud/", checked: CHECKED },
  },
  /* "Registration Deadline independent, initial, and JR competitions December 15, 2026 Registration Deadline for Semi Finals January 12, 2027" "Virtual Semi Final February 6 and February 13, 2027 State Finals hosted at Wayne Theatre in Waynesboro, Virginia February 25, 2027 National POL Competition in Washington, D.C. April 26 through April 28, 2027" */
  "virginia-commission-for-the-arts-poetry-out-loud-virginia": {
    body: ["Virginia's virtual semi-finals are on February 6 and 13, 2027, and the state finals are on February 25, 2027, at the Wayne Theatre in Waynesboro."],
    howToApply: [
      "Registration for independent, initial and junior competitions closes December 15, 2026.",
      "Registration for the semi-finals closes January 12, 2027.",
    ],
    source: { url: "https://vca.virginia.gov/initiatives/poetry-out-loud/", checked: CHECKED },
  },
  /* "Washington Poetry Out Loud 2026-2027 All Washington Registrations Opens: August 24, 2026" "Registration deadline: November 20, 2026 School Finals deadline: January 15, 2027 Regional Finals deadline: February 1, 2027; regional finals dates vary by region State Final: February 27, 2027, at 1:00 p.m., hosted by Tacoma Little Theatre National Finals: April 26 – 28, 2027" */
  "washington-state-arts-commission-poetry-out-loud-washington": {
    body: ["ArtsWA runs the program in Washington. School finals are due by January 15, 2027, regional finals by February 1, 2027, and the state final is on February 27, 2027, at 1:00 p.m. at Tacoma Little Theatre."],
    howToApply: ["Registration for 2026–27 closed on November 20, 2026."],
    source: { url: "https://www.arts.wa.gov/poetry-out-loud/", checked: CHECKED },
  },
  /* "If you are a student who did not have access to compete in a school or organization competition, email james.d.wolfe@wv.gov no later than December 11, 2026" "Schools or organizations must register at this link by December 11, 2026." */
  "west-virginia-state-arts-office-poetry-out-loud-west-virginia": {
    body: ["West Virginia students without a school or organization competition can still take part through at-large registration."],
    howToApply: ["Schools, organizations and at-large students register by December 11, 2026."],
    source: { url: "https://wvculture.org/agencies/arts/poetry-out-loud/", checked: CHECKED },
  },
  /* "All Wisconsin high schools are eligible to participate. The Wisconsin champion will receive a $200 stipend plus an all-expenses-paid trip (along with an adult chaperone) to the National Finals. Their respective school's library will also receive $500" "The State's runner-up will receive a $100 stipend and their school library will receive $200." */
  "wisconsin-arts-board-poetry-out-loud-wisconsin": {
    body: ["Every Wisconsin high school can take part. The state champion receives a $200 stipend and an all-expenses-paid trip, with an adult chaperone, to the national finals; the runner-up receives $100, and their school libraries receive $500 and $200."],
    source: { url: "https://artsboard.wisconsin.gov/pages/Creativity/PoetryOutLoud.aspx", checked: CHECKED },
  },

  /* ---------------- Science Olympiad (state tournaments, Division C) ---------------- */

  /* "The Alabama Science Olympiad state headquarters is located at Auburn University in the College of Sciences and Mathematics Outreach Center." "*Registration Deadline: Friday, December 4, 2026 **Payment Deadline: Wednesday, December 16, 2026 Cost B/C Division: $175/team" "C Division State Tournament Location: University of Alabama When: February 20, 2027 Grades: 9-12 Number of Students: Maximum 15 (2 alternates) Number of Teams: Up to 2 teams/school" "Division winners of the state tournament will be invited to compete at the National Science Olympiad Tournament." */
  "science-olympiad-alabama-science-olympiad": {
    body: [
      "The 2027 Division C (grades 9 to 12) state tournament is on February 20, 2027 at the University of Alabama. The state headquarters is at Auburn University's College of Sciences and Mathematics Outreach Center.",
      "Each team has at most 15 students (including 2 alternates), and a school can enter up to 2 teams. The division winner is invited to the national tournament.",
    ],
    cost: "$175 per team.",
    howToApply: [
      "Schools register teams by Friday, December 4, 2026.",
      "Payment is due by Wednesday, December 16, 2026.",
    ],
    source: { url: "https://scilympiad.com/al", checked: CHECKED },
  },
  /* "Invitational Tournaments hosted in Arizona are limited to Arizona registered teams. 2026-2027 Registration deadline Dec 1, 2026 without a late fee." "Regionals 27 Feb 2027: North Central, Rancho Solano Preparatory School, Scottsdale 6 Mar 2027: Southern, Empire High School State Finals 3 April 2027 - TBD" */
  "science-olympiad-arizona-science-olympiad": {
    body: ["Arizona's 2027 regionals are on February 27 (North Central, at Rancho Solano Preparatory School in Scottsdale) and March 6 (Southern, at Empire High School), and the state finals are on April 3, 2027, at a site to be announced. Invitationals held in Arizona are open only to Arizona-registered teams."],
    howToApply: ["Teams register by December 1, 2026 to avoid a late fee."],
    source: { url: "https://scilympiad.com/az", checked: CHECKED },
  },
  /* "Registration opens – Tuesday, September 8, 2026" "Registration closes – Friday December 11, 2026" "Northeast Regional Tournament (ASU-N): – Saturday, February 20, 2027 ASU-Newport State Tournament – Saturday, April 3, 2027 at UA Little Rock" */
  "science-olympiad-arkansas-science-olympiad": {
    body: ["The 2027 Arkansas state tournament is on Saturday, April 3, 2027 at UA Little Rock, which runs the state program. The Northeast regional is on February 20, 2027 at ASU-Newport."],
    howToApply: ["Team registration opened September 8, 2026 and closes Friday, December 11, 2026."],
    source: { url: "https://ualr.edu/scienceolympiad/", checked: CHECKED },
  },
  /* "October 1: Registration OPENS - $175/team December 15: Early Bird Registration Ends - Price Increases to $200/team" "February 1: FINAL Registration Ends - Team #s Assigned February 27, 2027: Southern Regional Tournament @ CSU Pueblo March 6, 2027: Northern Colorado Tournament @ Fossil Ridge High School March 27, 2027: Colorado State Tournament @ UCCS" */
  "science-olympiad-colorado-science-olympiad": {
    body: ["Colorado's 2027 regionals are on February 27 at CSU Pueblo (Southern) and March 6 at Fossil Ridge High School (Northern), and the state tournament is on March 27, 2027 at UCCS."],
    cost: "$175 per team until December 15, then $200 per team.",
    howToApply: ["Final registration closes February 1, 2027, when team numbers are assigned."],
    source: { url: "https://scilympiad.com/co", checked: CHECKED },
  },
  /* "Important Dates: Div C Tournament - March 6, 2027 (tentative) @ The John Dickinson School" "Team Registration for Div B & C on Scilympiad at https://scilympiad.com/de" */
  "science-olympiad-delaware-science-olympiad": {
    body: ["Delaware's 2027 Division C tournament is planned for March 6, 2027 (tentative) at The John Dickinson School. Teams register on Scilympiad."],
    source: { url: "https://www.delawarescienceolympiad.com/", checked: CHECKED },
  },
  /* "Middle school students (grades 6-9) compete in Division B and high school students compete in Division C (grades 9-12). Iowa State University – College of Engineering has lead the program for the state since 2024, and hosts the annual Iowa State Tournament. Iowa State Tournament Information Saturday, April 10, 2027 Iowa State University, Ames, IA" "Tuesday, September 8, 2026: Rules Released AND Iowa Early Registration opens Monday, November 30, 2026: Early Registration closes Tuesday, December 1, 2026: Regular Registration opens Friday, January 15, 2027: Regular Registration closes" "Sunday, February 28, 2027: Payment receipt deadline" */
  "science-olympiad-iowa-science-olympiad": {
    body: ["Iowa State University's College of Engineering has run Iowa Science Olympiad since 2024 and hosts the state tournament, which is on Saturday, April 10, 2027 in Ames."],
    howToApply: [
      "Early registration runs September 8 to November 30, 2026, and regular registration from December 1, 2026 to January 15, 2027.",
      "Payment must be received by February 28, 2027.",
    ],
    source: { url: "https://www.engineering.iastate.edu/outreach/iowa-science-olympiad/", checked: CHECKED },
  },
  /* "Registration and Fees Deadline 12/31/26-Please note if you are participating in an Invitational before the deadline, your team's fees must be paid before the invitational." */
  "science-olympiad-kansas-science-olympiad": {
    body: ["Kansas Science Olympiad teams register and pay on Scilympiad."],
    howToApply: ["Registration and fees are due by December 31, 2026; teams entering an invitational before then must pay before it."],
    source: { url: "https://scilympiad.com/KS", checked: CHECKED },
  },
  /* "Registration for the 2026-2027 Kentucky Science Olympiad season wis now open! Teams will register in Scilympiad. The deadline for registration and payment will be January 15, 2027." "Kentucky Science Olympiad, along with the University of Kentucky, will be hosting its annual state tournament on Saturday, April 10, 2027." "takes place in-person on the University of Kentucky campus. The Kentucky State Tournament follows the same block schedule as the National Tournament." */
  "science-olympiad-kentucky-science-olympiad": {
    body: ["The 2027 Kentucky state tournament is on Saturday, April 10, 2027, in person on the University of Kentucky campus. It follows the same block schedule as the national tournament."],
    howToApply: ["Teams register and pay on Scilympiad by January 15, 2027."],
    source: { url: "https://kyso.uky.edu/", checked: CHECKED },
  },
  /* "Event Registration opens 9/8/2026" "Last day to register a team 3/31/2027 by 5 pm State Competition at Louisi[ana] Christian University 4/10/2027" */
  "science-olympiad-louisiana-science-olympiad": {
    body: ["Louisiana's 2027 state competition is on April 10, 2027 at Louisiana Christian University."],
    howToApply: ["The last day to register a team is March 31, 2027, by 5 p.m."],
    source: { url: "https://scilympiad.com/la", checked: CHECKED },
  },
  /* "NEXT TOURNAMENT Saturday, April 10, 2027" "Maine holds an annual spring State Tournament open to all schools in the state. The host for the State Touranment and State Directors Office is the University of Maine System, with the primary location in Orono-Old Town/Bangor with the University of Maine." */
  "science-olympiad-maine-science-olympiad": {
    body: ["Maine's state tournament is open to every school in the state and is hosted by the University of Maine System, mainly at the University of Maine in Orono. The 2027 tournament is on Saturday, April 10, 2027."],
    source: { url: "https://scilympiad.com/me/", checked: CHECKED },
  },
  /* "Division C State Tournament is on March 20, 2027, at Framingham State University Division C Regionals will be held at Wentworth on Feb. 27 and WPI on March 6." */
  "science-olympiad-massachusetts-state-science-olympiad": {
    body: ["Massachusetts' 2027 Division C regionals are at Wentworth on February 27 and WPI on March 6, and the Division C state tournament is on March 20, 2027 at Framingham State University."],
    source: { url: "https://scilympiad.com/ma", checked: CHECKED },
  },
  /* "In Missouri, over 160 teams participated in Science Olympiad during the 2024-2025 season" */
  "science-olympiad-missouri-science-olympiad": {
    body: ["More than 160 Missouri teams took part in Science Olympiad in the 2024–25 season, competing at regional tournaments and then the state tournament."],
    source: { url: "https://www.missouriso.org/", checked: CHECKED },
  },
  /* "2027 Tournament - Thurs., February 18" (Science Math Resource Center, Montana State University, Bozeman) */
  "science-olympiad-montana-science-olympiad": {
    body: ["Montana Science Olympiad is run by Montana State University's Science Math Resource Center in Bozeman. The 2027 tournament is on Thursday, February 18, 2027."],
    source: { url: "https://www.montana.edu/smrc/stem-outreach/science-olympiad/", checked: CHECKED },
  },
  /* "The Nebraska Science Olympiad supports over 90 teams" "Team Registration For 2026-2027 Season Is OPEN" (University of Nebraska at Omaha, STEM TRAIL Center) */
  "science-olympiad-nebraska-science-olympiad": {
    body: ["Nebraska Science Olympiad is based at the University of Nebraska at Omaha and supports more than 90 teams. Team registration for 2026–27 is open."],
    source: { url: "https://www.unomaha.edu/nebraska-state-science-olympiad/index.php", checked: CHECKED },
  },
  /* "State Tournament: Confirmed for Spring 2027 at UNLV. Official Date: Saturday, April 10, 2027" */
  "science-olympiad-nevada-science-olympiad": {
    body: ["Nevada's 2027 state tournament is on Saturday, April 10, 2027 at UNLV."],
    source: { url: "https://www.nevadaso.org/", checked: CHECKED },
  },
  /* "2027 New Jersey Science Olympiad Tournaments Camden County College Regional Tournament - January 7, 2027 (snow 1/14), Camden County College, Blackwood, NJ NJIT Regional Tournament - January 6, 2027 (snow 1/13), NJIT, Newark, NJ UCNJ Union College of Union County New Jersey Regional Tournament - January 12, 2027 (snow 1/15)" "New Jersey State Finals Tournament - Date/Location TBA" */
  "science-olympiad-new-jersey-science-olympiad": {
    body: ["New Jersey's 2027 regional tournaments are at NJIT in Newark (January 6), Camden County College in Blackwood (January 7) and Union College of Union County in Cranford (January 12), each with a snow date a week later. The state finals date and location will be announced."],
    source: { url: "https://www.njscienceolympiad.org/", checked: CHECKED },
  },
  /* "State Championships: February 27th, 2027" */
  "science-olympiad-new-mexico-science-olympiad": {
    body: ["New Mexico's 2027 state championships are on February 27, 2027."],
    source: { url: "https://sites.google.com/nmt.edu/nmscioly/home", checked: CHECKED },
  },
  /* "Division C: NYSSO will not be running Engineering CAD for either the Regional or State Tournaments. Write It Do It will be run in its place." "September 21, 2026: 2027 NYSSO State Tournament Schedules Released." */
  "science-olympiad-new-york-state-science-olympiad": {
    body: ["New York's 2027 state tournament schedules were released on September 21, 2026. In Division C, New York runs Write It Do It in place of Engineering CAD at both regional and state tournaments."],
    source: { url: "https://newyorkscioly.org/", checked: CHECKED },
  },
  /* "2027 State Science Olympiad North Dakota State Science Olympiad Saturday, April 17, 2027 North Dakota State University, Fargo" */
  "science-olympiad-north-dakota-science-olympiad": {
    body: ["The 2027 North Dakota State Science Olympiad is on Saturday, April 17, 2027 at North Dakota State University in Fargo."],
    source: { url: "https://www.ndsu.edu/nd-scioly", checked: CHECKED },
  },
  /* "The 2027 Rhode Island Science Olympiad will be held at Rhode Island College on Saturday, April 10." */
  "science-olympiad-rhode-island-science-olympiad": {
    body: ["The 2027 Rhode Island Science Olympiad is on Saturday, April 10, 2027 at Rhode Island College."],
    source: { url: "https://scilympiad.com/ri", checked: CHECKED },
  },
  /* "We are excited to begin the 42nd year of Science Olympiad in South Carolina!" "[Sept]ember 1, 2026 — Registration opens" "December 31, 2026 — Last day to register without late fee January 20, 2027 — Registration closes February 27, 2027 — State Tournament @ Presbyterian College, Clinton, SC" */
  "science-olympiad-south-carolina-science-olympiad": {
    body: ["2026–27 is the 42nd season of Science Olympiad in South Carolina. The state tournament is on February 27, 2027 at Presbyterian College in Clinton."],
    howToApply: [
      "Register by December 31, 2026 to avoid the late fee.",
      "Registration closes January 20, 2027.",
    ],
    source: { url: "https://www.scscioly.org/", checked: CHECKED },
  },
  /* "Friday, March 5, 2027 Final Online Registration deadline for the Upcoming SD Science Olympiad State Tournament Friday, March 12, 2027 Team roster Numbers are due Saturday, April 10, 2027 The 43rd Annual South Dakota Science Olympiad State Tournament will be held at the campus of The University of South Dakota. NOTE: SD Science Olympiad recently changed the tournament date from April 3 to accommodate for students participating in the All-State Band competition" */
  "science-olympiad-south-dakota-science-olympiad": {
    body: ["The 43rd annual South Dakota state tournament is on Saturday, April 10, 2027 at the University of South Dakota. It was moved from April 3 so students in the All-State Band competition can take part."],
    howToApply: [
      "Online registration closes Friday, March 5, 2027.",
      "Team rosters are due Friday, March 12, 2027.",
    ],
    source: { url: "https://www.sdscioly.org/", checked: CHECKED },
  },
  /* "Traditionally, middle and high school teams initially compete in one-day regional tournaments held at several locations throughout Tennessee. The top teams from each division advance to the state tournament at the University of Tennessee." "The 2027 Tennessee State Science Olympiad hosted the top 20 Division B and Division C teams at the University of Tennessee, Knoxville, on April 10 or 17, 2027. Final date will be" */
  "science-olympiad-tennessee-science-olympiad": {
    body: ["Tennessee teams first compete at one-day regional tournaments around the state. The top 20 teams in each division advance to the state tournament at the University of Tennessee, Knoxville, on April 10 or April 17, 2027 (final date to be confirmed)."],
    source: { url: "https://tnscioly.utk.edu/", checked: CHECKED },
  },
  /* "STATE TOURNAMENT April 16-17, 2027 College Station, TX" (Texas A&M College of Arts & Sciences Outreach) */
  "science-olympiad-texas-science-olympiad": {
    body: ["Texas Science Olympiad is run by Texas A&M's College of Arts & Sciences Outreach. The 2027 state tournament is April 16 to 17, 2027 in College Station, after regional tournaments around the state."],
    source: { url: "https://txscienceolympiad.tamu.edu/", checked: CHECKED },
  },
  /* "State Tournament: April 3rd 2027" */
  "science-olympiad-washington-dc-science-olympiad": {
    body: ["The 2027 Washington, D.C. state tournament is on April 3, 2027."],
    source: { url: "https://scilympiad.com/dc", checked: CHECKED },
  },
  /* "Thanks to the generous support by the Camas School District, we will host the state tournament at Camas High school for both B and C Divisions" "Our season registration starts on Sept 18th." */
  "science-olympiad-washington-science-olympiad": {
    body: ["Washington's 2027 state tournament for Divisions B and C is at Camas High School, hosted with the Camas School District, after regional tournaments around the state."],
    source: { url: "https://washingtonscienceolympiad.com/", checked: CHECKED },
  },
  /* "Join us for the next WV Science Olympiad on Saturday, March 6, 2027!" (Marshall University) */
  "science-olympiad-west-virginia-science-olympiad": {
    body: ["West Virginia Science Olympiad is run by Marshall University. The next state tournament is on Saturday, March 6, 2027."],
    source: { url: "https://www.marshall.edu/scienceolympiad/", checked: CHECKED },
  },
  /* "WSO STATE TOURNAMENT APRIL 3, 2027 HOST SITE - TBD" "Madison West High School - 2026 Division C state champions" "Madison West - 4th place Marquette University High School - 8th place" (2026 National Tournament) */
  "science-olympiad-wisconsin-science-olympiad": {
    body: [
      "Wisconsin's 2027 state tournament is on April 3, 2027; the host site has not been announced.",
      "In 2026 Wisconsin sent two Division C teams to nationals, where Madison West High School placed 4th and Marquette University High School 8th.",
    ],
    source: { url: "https://www.wisconsinso.org/", checked: CHECKED },
  },

  /* ---------------- DOE National Science Bowl regionals (high school) ---------------- */

  /* "Regional Event Information February 6, 2027 Maximum Number of Teams: 16 Maximum Number of Teams per School: 3 Registration Fee: $100 Hosted by: The University of Alabama in Huntsville States and/or Counties Served Alabama: All Counties Location The University of Alabama in Huntsville 301 Sparkman Drive Huntsville, Alabama 35805" */
  "u-s-department-of-energy-alabama-regional-science-bowl": {
    body: ["The 2027 Alabama High School Regional Science Bowl is on February 6, 2027 at the University of Alabama in Huntsville.", "Up to 16 teams can compete, with at most 3 teams from one school."],
    cost: "Registration is $100 per team.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/AL_Alabama-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 6, 2027 Maximum Number of Teams: 8 Maximum Number of Teams per School: 2 Registration Fee: n/a Hosted by: U.S. Department of Energy States and/or Counties Served Alaska Location Virtual" */
  "u-s-department-of-energy-alaska-regional-science-bowl": {
    body: ["The 2027 Alaska High School Regional Science Bowl is a virtual event on February 6, 2027, run by the U.S. Department of Energy.", "Up to 8 teams can compete, with at most 2 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/AK_Alaska-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 6, 2027 Maximum Number of Teams: 10 Maximum Number of Teams per School: 3 Registration Fee: $100 Hosted by: Maricopa Institute of Technology States and/or Counties Served Arizona: All Counties Location Maricopa Institute of Technology 3900 S 55TH AVE Phoenix, Arizona 85043-6332" */
  "u-s-department-of-energy-arizona-regional-science-bowl": {
    body: ["The 2027 Maricopa Institute of Technology High School Regional Science Bowl is on February 6, 2027 at Maricopa Institute of Technology in Phoenix.", "Up to 10 teams can compete, with at most 3 teams from one school."],
    cost: "Registration is $100 per team.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/AZ_Maricopa-Institute-of-Technology-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 27, 2027 Maximum Number of Teams: 12 Maximum Number of Teams per School: 1 Registration Fee: n/a Hosted by: University of Arkansas Little Rock States and/or Counties Served Arkansas Location 2801 S University Ave, EIT Building Little Rock, AR 72204" */
  "u-s-department-of-energy-arkansas-regional-science-bowl": {
    body: ["The 2027 Arkansas High School Regional Science Bowl is on February 27, 2027 at the EIT Building at the University of Arkansas at Little Rock.", "Up to 12 teams can compete, one per school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/AR_Arkansas-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information 2/20/2027 Maximum Number of Teams: 32 Maximum Number of Teams per School: 2 Registration Fee: n/a Hosted by: National Laboratory of the Rockies States and/or Counties Served Colorado: All Counties Location Metropolitan State University of Denver 890 Auraria Pkwy Denver, Colorado 80204" */
  "u-s-department-of-energy-colorado-regional-science-bowl": {
    body: ["The 2027 Colorado High School Regional Science Bowl is on February 20, 2027 at Metropolitan State University of Denver, hosted by the National Laboratory of the Rockies.", "Up to 32 teams can compete, with at most 2 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/CO_Colorado-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information 2/27/2027 Maximum Number of Teams: 48 Maximum Number of Teams per School: 3 Registration Fee: $200 Hosted by: UConn / Vergnano Institute for Impact States and/or Counties Served Connecticut Location UConn Storrs 191 Auditorium Road Storrs, Connecticut 06268" */
  "u-s-department-of-energy-connecticut-regional-science-bowl": {
    body: ["The 2027 Connecticut High School Regional Science Bowl is on February 27, 2027 at UConn in Storrs, hosted by UConn's Vergnano Institute for Impact.", "Up to 48 teams can compete, with at most 3 teams from one school."],
    cost: "Registration is $200 per team.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/CT_Connecticut-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information 02/20/2027 Maximum Number of Teams: 32 Maximum Number of Teams per School: 2 Registration Fee: n/a Hosted by: Princeton Plasma Physics Laboratory States and/or Counties Served Delaware New Jersey Location Princeton Plasma Physics Laboratory 100 Stellarator Road Princeton, New Jersey 08540-6655" */
  "u-s-department-of-energy-delaware-regional-science-bowl": {
    body: ["Delaware has no regional of its own: Delaware schools compete in the New Jersey High School Regional Science Bowl, which in 2027 is on February 20 at Princeton Plasma Physics Laboratory in Princeton, New Jersey.", "Up to 32 teams can compete, with at most 2 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/DE_NJ_New-Jersey-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information January 23, 2027 Maximum Number of Teams: 48 Maximum Number of Teams per School: 3 Registration Fee: n/a Hosted by: Montgomery College States and/or Counties Served Washington, DC Maryland: All Counties Location Montgomery College 51 Mannakee Street Rockville, Maryland 20850" */
  "u-s-department-of-energy-district-of-columbia-regional-science-b": {
    body: ["Washington, D.C. shares its regional with Maryland: D.C. schools compete in the Maryland/District of Columbia High School Regional Science Bowl, which in 2027 is on January 23 at Montgomery College in Rockville, Maryland.", "Up to 48 teams can compete, with at most 3 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/MD_DC_Maryland-DC-Regional-High-School-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 6, 2027; State Championship: February 12, 2027 Maximum Number of Teams: 30 Maximum Number of Teams per School: 2 Registration Fee: $60 Hosted by: University of West Georgia States and/or Counties Served Georgia Location University of West Georgia, Education Center 1601 Maple Street COE/ECSE Carrollton, Georgia 30118 Note: You cannot register to attend only this event. In order to gain an invitation, you must compete in the subregional competition taking place on Saturday, February 6, 2027. There will be several Locations for the subregional competition, and the top 3-4 teams from each subregion will be invited to the state-level competition." */
  "u-s-department-of-energy-georgia-regional-science-bowl": {
    body: ["Georgia teams first compete at subregional competitions on Saturday, February 6, 2027, held at several locations. The top 3 or 4 teams from each subregion are invited to the state championship on February 12, 2027 at the University of West Georgia's Education Center; teams cannot register for the championship alone.", "Up to 30 teams take part, with at most 2 from one school."],
    cost: "Registration is $60 per team.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/Georgia/GA_Georgia-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information January 30, 2027 Maximum Number of Teams: 8 Maximum Number of Teams per School: 2 Registration Fee: n/a Hosted by: U.S. Department of Energy States and/or Counties Served Hawaii Location Virtual" */
  "u-s-department-of-energy-hawaii-regional-science-bowl": {
    body: ["The 2027 Hawaii Regional High School Science Bowl is a virtual event on January 30, 2027, run by the U.S. Department of Energy.", "Up to 8 teams can compete, with at most 2 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/HI_Hawaii-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 20, 2027 Maximum Number of Teams: 10 Maximum Number of Teams per School: 3 Registration Fee: $50 Hosted by: Indiana Academic Competition Services States and/or Counties Served Indiana Location Lilly MQLC 2301 Executive Drive Indianapolis, Indiana 46241" */
  "u-s-department-of-energy-indiana-regional-science-bowl": {
    body: ["The 2027 Indiana High School Regional Science Bowl is on February 20, 2027 at Lilly MQLC in Indianapolis, hosted by Indiana Academic Competition Services.", "Up to 10 teams can compete, with at most 3 teams from one school."],
    cost: "Registration is $50 per team.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/IN_Indiana-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information March 6, 2027 Maximum Number of Teams: 24 Maximum Number of Teams per School: 1 Registration Fee: n/a Hosted by: Ames National Laboratory States and/or Counties Served Iowa Location Howe Hall 537 Bissell Rd. Ames, Iowa 50011" */
  "u-s-department-of-energy-iowa-regional-science-bowl": {
    body: ["The 2027 Iowa High School Regional Science Bowl is on March 6, 2027 at Howe Hall in Ames, hosted by Ames National Laboratory.", "Up to 24 teams can compete, one per school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/IA_Iowa-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information March 6, 2027 Maximum Number of Teams: 32 Maximum Number of Teams per School: 2 Registration Fee: n/a Hosted by: Kansas City National Security Campus States and/or Counties Served Kansas: All Counties Missouri Counties: Andrew County Atchison County Barry County Barton County Bates County Benton Cou… Location Metropolitan Community College - Longview 500 SW Longview Rd Lee's Summit, Missouri 64081" */
  "u-s-department-of-energy-kansas-regional-science-bowl": {
    body: ["The 2027 Kansas and Western Missouri High School Regional Science Bowl is on March 6, 2027 at Metropolitan Community College–Longview in Lee's Summit, Missouri, hosted by the Kansas City National Security Campus. It serves all of Kansas and the counties of western Missouri.", "Up to 32 teams can compete, with at most 2 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/KS_Kansas-and-Western-Missouri-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information March 20, 2027 Maximum Number of Teams: 12 Maximum Number of Teams per School: 3 Registration Fee: $75 per team Hosted by: University of Louisiana at Lafayette States and/or Counties Served Louisiana Location University of Louisiana at Lafayette (specific location TBD)" */
  "u-s-department-of-energy-louisiana-regional-science-bowl": {
    body: ["The 2027 Louisiana High School Regional Science Bowl is on March 20, 2027 at the University of Louisiana at Lafayette (exact location to be announced).", "Up to 12 teams can compete, with at most 3 teams from one school."],
    cost: "Registration is $75 per team.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/LA_Louisiana-Regional-High-School-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 27, 2027 Maximum Number of Teams: 32 Maximum Number of Teams per School: 3 Registration Fee: $75 Hosted by: University of Southern Maine STEM Outreach States and/or Counties Served Maine Location University of Southern Maine 96 Falmouth St. Portland, Maine 04103" */
  "u-s-department-of-energy-maine-regional-science-bowl": {
    body: ["The 2027 Maine High School Regional Science Bowl is on February 27, 2027 at the University of Southern Maine in Portland, hosted by University of Southern Maine STEM Outreach.", "Up to 32 teams can compete, with at most 3 teams from one school."],
    cost: "Registration is $75 per team.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/ME_Maine-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information January 23, 2027 Maximum Number of Teams: 48 Maximum Number of Teams per School: 3 Registration Fee: n/a Hosted by: Montgomery College States and/or Counties Served Washington, DC Maryland: All Counties Location Montgomery College 51 Mannakee Street Rockville, Maryland 20850" */
  "u-s-department-of-energy-maryland-regional-science-bowl": {
    body: ["The 2027 Maryland/District of Columbia High School Regional Science Bowl is on January 23, 2027 at Montgomery College in Rockville, Maryland. It serves Washington, D.C. and all of Maryland.", "Up to 48 teams can compete, with at most 3 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/MD_DC_Maryland-DC-Regional-High-School-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 5, 2027 Maximum Number of Teams: 12 Maximum Number of Teams per School: 2 Registration Fee: $50 Hosted by: Henry Ford College States and/or Counties Served Michigan: All Counties Location Henry Ford College 5101 Evergreen Rd. Mathematics Department Dearborn, Michigan 48128" */
  "u-s-department-of-energy-michigan-regional-science-bowl": {
    body: ["The 2027 Michigan High School Regional Science Bowl is on February 5, 2027 at Henry Ford College in Dearborn.", "Up to 12 teams can compete, with at most 2 teams from one school."],
    cost: "Registration is $50 per team.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/MI_Michigan-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information January 23, 2027 Maximum Number of Teams: 40 Maximum Number of Teams per School: 3 Registration Fee: $300 Hosted by: MN Academy of Science States and/or Counties Served Minnesota Location Hamline University 1556 Hewitt Ave St. Paul, Minnesota 55104" */
  "u-s-department-of-energy-minnesota-regional-science-bowl": {
    body: ["The 2027 Minnesota High School Regional Science Bowl is on January 23, 2027 at Hamline University in St. Paul, hosted by the Minnesota Academy of Science.", "Up to 40 teams can compete, with at most 3 teams from one school."],
    cost: "Registration is $300 per team.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/MN_Minnesota-High-Regional-School-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 19, 2027 Maximum Number of Teams: 20 Maximum Number of Teams per School: 2 Registration Fee: $65 Hosted by: Mississippi University for Women States and/or Counties Served Mississippi: All Counties Location Mississippi University for Women 1100 College Avenue Columbus, Mississippi 39701" */
  "u-s-department-of-energy-mississippi-regional-science-bowl": {
    body: ["The 2027 Mississippi Regional High School Science Bowl is on February 19, 2027 at Mississippi University for Women in Columbus.", "Up to 20 teams can compete, with at most 2 teams from one school."],
    cost: "Registration is $65 per team.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/MS_Mississippi-Regional-High-School-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information 03/12/2027 Maximum Number of Teams: 30 Maximum Number of Teams per School: 3 Registration Fee: N/A Hosted by: Western Area Power Administration - Billings States and/or Counties Served Montana: All Counties Location Montana State University - Billings 1500 University Drive Billings, Montana 59102" */
  "u-s-department-of-energy-montana-regional-science-bowl": {
    body: ["The 2027 Big Sky High School Regional Science Bowl is on March 12, 2027 at Montana State University Billings, hosted by the Western Area Power Administration.", "Up to 30 teams can compete, with at most 3 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/Montana/MT_Big-Sky-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 6, 2027 Maximum Number of Teams: 34 Maximum Number of Teams per School: 3 Registration Fee: $150 Hosted by: Concordia University, Nebraska States and/or Counties Served Nebraska: All Counties Location Concordia University, Nebraska 800 N Columbia Ave Seward, Nebraska 68434" */
  "u-s-department-of-energy-nebraska-regional-science-bowl": {
    body: ["The 2027 Nebraska High School Regional Science Bowl is on February 6, 2027 at Concordia University in Seward.", "Up to 34 teams can compete, with at most 3 teams from one school."],
    cost: "Registration is $150 per team.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/NE_Nebraska-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 6, 2027 Maximum Number of Teams: 24 Maximum Number of Teams per School: 2 Registration Fee: n/a Hosted by: Nevada National Security Sites States and/or Counties Served Nevada: All Counties Location CSN Cheyenne Campus 3200 E Cheyenne Ave North Las Vegas, Nevada 89030" */
  "u-s-department-of-energy-nevada-regional-science-bowl": {
    body: ["The 2027 Nevada High School Regional Science Bowl is on February 6, 2027 at the College of Southern Nevada's Cheyenne Campus in North Las Vegas, hosted by the Nevada National Security Sites.", "Up to 24 teams can compete, with at most 2 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/NV_Nevada-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 6, 2027 Maximum Number of Teams: 24 Maximum Number of Teams per School: 3 Registration Fee: n/a Hosted by: Science Olympiad & Science Bowl @ Duke University States and/or Counties Served North Carolina: All Counties Location Teer Engineering Building 110 Science Drive Durham, North Carolina 27708" */
  "u-s-department-of-energy-north-carolina-regional-science-bowl": {
    body: ["The 2027 North Carolina Regional High School Science Bowl is on February 6, 2027 at Duke University's Teer Engineering Building in Durham, hosted by Duke's Science Olympiad & Science Bowl group.", "Up to 24 teams can compete, with at most 3 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/NC_North-Carolina-Regional-High-School-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 20, 2027 Maximum Number of Teams: 30 Maximum Number of Teams per School: 3 Registration Fee: n/a Hosted by: Western Area Power Administration States and/or Counties Served North Dakota: All Counties South Dakota: All Counties Location University of Mary 7500 University Dr Gary Tharaldson School of Business Bismarck, North Dakota 58504" */
  "u-s-department-of-energy-north-dakota-regional-science-bowl": {
    body: ["The 2027 North and South Dakota High School Regional Science Bowl is on February 20, 2027 at the University of Mary in Bismarck, hosted by the Western Area Power Administration. It serves all of North Dakota and South Dakota.", "Up to 30 teams can compete, with at most 3 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/ND_North-Dakota-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information 01/23/2027 Maximum Number of Teams: 24 Maximum Number of Teams per School: 2 Registration Fee: none Hosted by: Rose State College States and/or Counties Served Oklahoma: All Counties Location Rose State College 6420 SE 15th St Midwest City, Oklahoma" */
  "u-s-department-of-energy-oklahoma-regional-science-bowl": {
    body: ["The 2027 Oklahoma High School Regional Science Bowl is on January 23, 2027 at Rose State College in Midwest City.", "Up to 24 teams can compete, with at most 2 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/OK_Oklahoma-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 20, 2027 Maximum Number of Teams: 24 Maximum Number of Teams per School: 2 Registration Fee: n/a Hosted by: Savannah River Regional Science Bowl States and/or Counties Served South Carolina Location University of South Carolina Aiken 471 University Pkwy Aiken, South Carolina 29801" */
  "u-s-department-of-energy-south-carolina-regional-science-bowl": {
    body: ["The 2027 Savannah River High School Regional Science Bowl is on February 20, 2027 at the University of South Carolina Aiken, hosted by the Savannah River Regional Science Bowl.", "Up to 24 teams can compete, with at most 2 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/SC_DOE-Savannah-River-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 20, 2027 Maximum Number of Teams: 30 Maximum Number of Teams per School: 3 Registration Fee: n/a Hosted by: Western Area Power Administration States and/or Counties Served North Dakota: All Counties South Dakota: All Counties Location University of Mary 7500 University Dr Gary Tharaldson School of Business Bismarck, North Dakota 58504" */
  "u-s-department-of-energy-south-dakota-regional-science-bowl": {
    body: ["The 2027 North and South Dakota High School Regional Science Bowl is on February 20, 2027 at the University of Mary in Bismarck, North Dakota, hosted by the Western Area Power Administration. It serves all of North Dakota and South Dakota.", "Up to 30 teams can compete, with at most 3 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/ND_North-Dakota-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 27, 2027 Maximum Number of Teams: 60 Maximum Number of Teams per School: 3 Registration Fee: n/a Hosted by: ORAU States and/or Counties Served Tennessee: All Counties Location Pellissippi State Community College 10915 Hardin Valley Road Knoxville, Tennessee 37932" */
  "u-s-department-of-energy-tennessee-regional-science-bowl": {
    body: ["The 2027 Tennessee High School Regional Science Bowl is on February 27, 2027 at Pellissippi State Community College in Knoxville, hosted by ORAU.", "Up to 60 teams can compete, with at most 3 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/TN_Tennessee-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 6, 2027 Maximum Number of Teams: 20 Maximum Number of Teams per School: 2 Registration Fee: n/a Hosted by: Thomas Jefferson National Accelerator Facility States and/or Counties Served Virginia: All Counties Location Thomas Jefferson National Accelerator Facility CEBAF Center 12000 Jefferson Ave Newport News, Virginia 23606" */
  "u-s-department-of-energy-virginia-regional-science-bowl": {
    body: ["The 2027 Virginia High School Regional Science Bowl is on February 6, 2027 at Jefferson Lab's CEBAF Center in Newport News.", "Up to 20 teams can compete, with at most 2 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/VA_Virginia-High-Regional--School-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 6, 2027 Maximum Number of Teams: 24 Maximum Number of Teams per School: 3 Registration Fee: n/a Hosted by: NETL States and/or Counties Served West Virginia Location WVU 1550 University Ave Morgantown, West Virginia 26506-6108" */
  "u-s-department-of-energy-west-virginia-regional-science-bowl": {
    body: ["The 2027 West Virginia High School Regional Science Bowl is on February 6, 2027 at WVU in Morgantown, hosted by NETL.", "Up to 24 teams can compete, with at most 3 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/WV_West-Virginia-High-Regional--School-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 13, 2027 Maximum Number of Teams: 24 Maximum Number of Teams per School: 2 Registration Fee: $150 Hosted by: UW-Madison Dept of Chemistry States and/or Counties Served Wisconsin: All Counties Location Chemistry Building 1101 University Ave Madison, Wisconsin 53706" */
  "u-s-department-of-energy-wisconsin-regional-science-bowl": {
    body: ["The 2027 Wisconsin High School Regional Science Bowl is on February 13, 2027 at the UW–Madison Chemistry Building in Madison, hosted by the UW–Madison Department of Chemistry.", "Up to 24 teams can compete, with at most 2 teams from one school."],
    cost: "Registration is $150 per team.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/WI_Wisconsin-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* "Regional Event Information February 13, 2027 Maximum Number of Teams: 16 Maximum Number of Teams per School: 2 Registration Fee: n/a Hosted by: Wyoming Science Bowl States and/or Counties Served Wyoming: All Counties Location Casper College 125 College Drive Casper, Wyoming 82601" */
  "u-s-department-of-energy-wyoming-regional-science-bowl": {
    body: ["The 2027 Wyoming High School Regional Science Bowl is on February 13, 2027 at Casper College in Casper, hosted by Wyoming Science Bowl.", "Up to 16 teams can compete, with at most 2 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/WY_Wyoming-High-School-Regional-Science-Bowl", checked: CHECKED },
  },
  /* Regional assignment page for California: "California Central Valley High School Regional Science Bowl, Far NorCal High School Regional Science Bowl, Los Angeles High School Regional Science Bowl, Sandia National Labs' High School Regional Science Bowl, SLAC High School Regional Science Bowl" (each listed against the counties it serves) */
  "u-s-department-of-energy-california-regional-science-bowl": {
    body: ["California has no single regional: the Department of Energy assigns each school to a regional by county. Regionals serving California schools include the California Central Valley, Far NorCal, Los Angeles, Sandia National Labs', and SLAC high school regionals."],
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/California", checked: CHECKED },
  },
  /* Regional assignment page for Florida: "North Central Florida High School Regional Science Bowl, South Florida High School Regional Science Bowl" (each listed against the counties it serves) */
  "u-s-department-of-energy-florida-regional-science-bowl": {
    body: ["Florida has no single regional: the Department of Energy assigns each school to a regional by county. Regionals serving Florida schools include the North Central Florida and South Florida high school regionals."],
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/Florida", checked: CHECKED },
  },
  /* Regional assignment page for Idaho: "Eastern Idaho High School Regional Science Bowl, Western Idaho High School Regional Science Bowl, Inland Northwest High School Regional Science Bowl" (each listed against the counties it serves) */
  "u-s-department-of-energy-idaho-regional-science-bowl": {
    body: ["Idaho has no single regional: the Department of Energy assigns each school to a regional by county. Regionals serving Idaho schools include the Eastern Idaho, Western Idaho, and Inland Northwest high school regionals."],
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/Idaho", checked: CHECKED },
  },
  /* Regional assignment page for Illinois: "Chicago High School Regional Science Bowl, Illinois High School Regional Science Bowl, West Kentucky High School Regional Science Bowl" (each listed against the counties it serves) */
  "u-s-department-of-energy-illinois-regional-science-bowl": {
    body: ["Illinois has no single regional: the Department of Energy assigns each school to a regional by county. Regionals serving Illinois schools include the Chicago, Illinois, and West Kentucky high school regionals."],
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/Illinois", checked: CHECKED },
  },
  /* Regional assignment page for Kentucky: "Greater Cincinnati High School Regional Science Bowl, West Kentucky High School Regional Science Bowl" (each listed against the counties it serves) */
  "u-s-department-of-energy-kentucky-regional-science-bowl": {
    body: ["Kentucky has no single regional: the Department of Energy assigns each school to a regional by county. Regionals serving Kentucky schools include the Greater Cincinnati and West Kentucky high school regionals."],
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/Kentucky", checked: CHECKED },
  },
  /* Regional assignment page for Missouri: "Eastern Missouri High School Regional Science Bowl, Kansas and Western Missouri High School Regional Science Bowl" (each listed against the counties it serves) */
  "u-s-department-of-energy-missouri-regional-science-bowl": {
    body: ["Missouri has no single regional: the Department of Energy assigns each school to a regional by county. Regionals serving Missouri schools include the Eastern Missouri and Kansas and Western Missouri high school regionals."],
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/Missouri", checked: CHECKED },
  },
  /* Regional assignment page for New Hampshire: "Northeast High School Regional Science Bowl, New England Promise High School Regional Science Bowl" (each listed against the locations it serves) */
  "u-s-department-of-energy-new-hampshire-regional-science-bowl": {
    body: ["New Hampshire has no single regional: the Department of Energy assigns each school to a regional by location. Regionals serving New Hampshire schools include the Northeast and New England Promise high school regionals."],
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/New-Hampshire", checked: CHECKED },
  },
  /* Regional assignment page for New Mexico: "New Mexico High School Regional Science Bowl, STEM 1st, EPCC, & DACC High School Regional Science Bowl" (each listed against the counties it serves) */
  "u-s-department-of-energy-new-mexico-regional-science-bowl": {
    body: ["New Mexico has no single regional: the Department of Energy assigns each school to a regional by county. Regionals serving New Mexico schools include the New Mexico and STEM 1st, EPCC, & DACC high school regionals."],
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/New-Mexico", checked: CHECKED },
  },
  /* Regional assignment page for New York: "NYC High School Regional Science Bowl, Brookhaven National Laboratory Long Island High School Regional Science Bowl, New York State Capital District High School Regional Science Bowl, Western New York High School Regional Science Bowl" (each listed against the counties it serves) */
  "u-s-department-of-energy-new-york-regional-science-bowl": {
    body: ["New York has no single regional: the Department of Energy assigns each school to a regional by county. Regionals serving New York schools include the NYC, Brookhaven National Laboratory Long Island, New York State Capital District, and Western New York high school regionals."],
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/New-York", checked: CHECKED },
  },
  /* Regional assignment page for Ohio: "Greater Cincinnati High School Regional Science Bowl, South Central Ohio High School Regional Science Bowl" (each listed against the counties it serves) */
  "u-s-department-of-energy-ohio-regional-science-bowl": {
    body: ["Ohio has no single regional: the Department of Energy assigns each school to a regional by county. Regionals serving Ohio schools include the Greater Cincinnati and South Central Ohio high school regionals."],
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/Ohio", checked: CHECKED },
  },
  /* Regional assignment page for Oregon: "Pacific Northwest High School Regional Science Bowl, BPA High School Regional Science Bowl" (each listed against the counties it serves) */
  "u-s-department-of-energy-oregon-regional-science-bowl": {
    body: ["Oregon has no single regional: the Department of Energy assigns each school to a regional by county. Regionals serving Oregon schools include the Pacific Northwest and BPA high school regionals."],
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/Oregon", checked: CHECKED },
  },
  /* Regional assignment page for Pennsylvania: "Western Pennsylvania High School Regional Science Bowl, Western New York High School Regional Science Bowl" (each listed against the counties it serves) */
  "u-s-department-of-energy-pennsylvania-regional-science-bowl": {
    body: ["Pennsylvania has no single regional: the Department of Energy assigns each school to a regional by county. Regionals serving Pennsylvania schools include the Western Pennsylvania and Western New York high school regionals."],
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/Pennsylvania", checked: CHECKED },
  },
  /* Regional assignment page for Rhode Island: "Northeast High School Regional Science Bowl, New England Promise High School Regional Science Bowl" (each listed against the locations it serves) */
  "u-s-department-of-energy-rhode-island-regional-science-bowl": {
    body: ["Rhode Island has no single regional: the Department of Energy assigns each school to a regional by location. Regionals serving Rhode Island schools include the Northeast and New England Promise high school regionals."],
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/Rhode-Island", checked: CHECKED },
  },
  /* Regional assignment page for Texas: "Texas A&M High School Regional Science Bowl, Dallas-Fort Worth High School Regional Science Bowl, San Antonio High School Regional Science Bowl, Pantex High School Regional Science Bowl, University of Texas Rio Grande Valley High School Regional Science Bowl, DOE Salado Isolation Mining Contractors High School Regional Science Bowl, STEM 1st, EPCC, & DACC High School Regional Science Bowl" (each listed against the counties it serves) */
  "u-s-department-of-energy-texas-regional-science-bowl": {
    body: ["Texas has no single regional: the Department of Energy assigns each school to a regional by county. Regionals serving Texas schools include the Texas A&M, Dallas-Fort Worth, San Antonio, Pantex, University of Texas Rio Grande Valley, DOE Salado Isolation Mining Contractors, and STEM 1st, EPCC, & DACC high school regionals."],
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/Texas", checked: CHECKED },
  },
  /* Regional assignment page for Utah: "Utah High School Regional Science Bowl, Nevada High School Regional Science Bowl" (each listed against the counties it serves) */
  "u-s-department-of-energy-utah-regional-science-bowl": {
    body: ["Utah has no single regional: the Department of Energy assigns each school to a regional by county. Regionals serving Utah schools include the Utah and Nevada high school regionals."],
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/Utah", checked: CHECKED },
  },
  /* Regional assignment page for Vermont: "Northeast High School Regional Science Bowl, New England Promise High School Regional Science Bowl" (each listed against the locations it serves) */
  "u-s-department-of-energy-vermont-regional-science-bowl": {
    body: ["Vermont has no single regional: the Department of Energy assigns each school to a regional by location. Regionals serving Vermont schools include the Northeast and New England Promise high school regionals."],
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/Vermont", checked: CHECKED },
  },
  /* Regional assignment page for Washington: "Pacific Northwest High School Regional Science Bowl, Inland Northwest High School Regional Science Bowl, BPA High School Regional Science Bowl" (each listed against the counties it serves) */
  "u-s-department-of-energy-washington-regional-science-bowl": {
    body: ["Washington has no single regional: the Department of Energy assigns each school to a regional by county. Regionals serving Washington schools include the Pacific Northwest, Inland Northwest, and BPA high school regionals."],
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/Washington", checked: CHECKED },
  },
  /* "Regional Event Information 02/20/2027 Maximum Number of Teams: 32 Maximum Number of Teams per School: 2 Registration Fee: n/a Hosted by: Princeton Plasma Physics Laboratory States and/or Counties Served Delaware New Jersey Location Princeton Plasma Physics Laboratory 100 Stellarator Road Princeton, New Jersey 08540-6655" */
  "u-s-department-of-energy-new-jersey-regional-science-bowl": {
    body: ["The 2027 New Jersey High School Regional Science Bowl is on February 20, 2027 at Princeton Plasma Physics Laboratory in Princeton, New Jersey. It serves Delaware and New Jersey.", "Up to 32 teams can compete, with at most 2 teams from one school."],
    cost: "No registration fee.",
    source: { url: "https://science.osti.gov/wdts/nsb/Regional-Competitions/High-School-Regionals/DE_NJ_New-Jersey-High-School-Regional-Science-Bowl", checked: CHECKED },
  },

  /* ---------------- FFA state associations ---------------- */

  /* "FFA is Leading the Future of Alabama Agriculture 32,611 Members" */
  "national-ffa-organization-alabama-ffa-association": {
    body: ["The Alabama FFA Association has 32,611 members."],
    source: { url: "https://alabamaffa.org/", checked: CHECKED },
  },
  /* "99th Arkansas FFA Convention & Expo APRIL 20-22, 2026 | HOT SPRINGS CONVENTION CENTER Arkansas FFA Association hosts a three-day annual convention for 3,500 attendees featuring an arena production, expo, workshops, and career & leadership development contests." "Arkansas FFA by the Numbers 18,228 FFA Members 338 Ag Science Teachers 217 FFA Chapters 16 Past National FFA Officers" */
  "national-ffa-organization-arkansas-ffa-association": {
    body: [
      "Arkansas FFA has 18,228 members in 217 chapters, taught by 338 agricultural science teachers, and 16 Arkansas members have gone on to be national FFA officers.",
      "Its three-day state convention, about 3,500 attendees with an expo, workshops and career and leadership contests, was held for the 99th time on April 20 to 22, 2026, at the Hot Springs Convention Center.",
    ],
    source: { url: "https://arkansasffa.org/", checked: CHECKED },
  },
  /* "Dare To Do More is the official 2026–2027 theme for the Delaware FFA Association." */
  "national-ffa-organization-delaware-ffa-association": {
    body: ["The Delaware FFA Association's theme for 2026–27 is “Dare To Do More”."],
    source: { url: "https://delawareffa.org/", checked: CHECKED },
  },
  /* "The Iowa FFA Association was organized by delegates from 23 schools at Iowa State College on May 17, 1929" "285 Agriculture education programs in Iowa in 2023-2024." "Earned $43.2 million from SAE projects" (Iowa agricultural education students, 2024) */
  "national-ffa-organization-iowa-ffa-association": {
    body: ["The Iowa FFA Association was organized by delegates from 23 schools at Iowa State College on May 17, 1929. Iowa had 285 agricultural education programs in 2023–24, and in 2024 its students earned $43.2 million from their supervised agricultural experience (SAE) projects."],
    source: { url: "https://www.iowaffa.com/", checked: CHECKED },
  },
  /* "The Kansas FFA has nearly 15,000 members and is growing." "DECEMBER 9 Leadership School: Conduct of Meetings FORT HAYS STATE UNIVERSITY, HAYS" */
  "national-ffa-organization-kansas-ffa-association": {
    body: ["The Kansas FFA has nearly 15,000 members. Its winter Leadership School contests, such as Conduct of Meetings and Senior Parliamentary Procedure, are held at Fort Hays State University in Hays."],
    source: { url: "https://ksffa.org/", checked: CHECKED },
  },
  /* "Kentucky drivers donated more than $940,000 to benefit youth in agriculture through the 2026 [Kentucky Ag Tag]" "Ten Kentucky FFA Chapters Awarded $15,000 to Fight Food Insecurity" */
  "national-ffa-organization-kentucky-ffa-association": {
    body: ["Kentucky drivers donated more than $940,000 to youth agriculture programs through the 2026 Kentucky Ag Tag, and the Kentucky FFA Foundation funds chapter grants such as the $15,000 shared by ten chapters to fight food insecurity."],
    source: { url: "https://kyffa.org/", checked: CHECKED },
  },
  /* "Maine FFA has 417 members, with chapters located throughout the state. The association is led by a team of student officers." "FFA Day and Maine Day at the Eastern States Expo in Springfield, Massachusetts" */
  "national-ffa-organization-maine-ffa-association": {
    body: ["Maine FFA has 417 members in chapters around the state and is led by a team of student officers. Its year includes FFA Day at the Eastern States Exposition in Springfield, Massachusetts."],
    source: { url: "https://www.maine.gov/doe/learning/ffa", checked: CHECKED },
  },
  /* "2026-2027 Theme: Discover Maryland FFA" "Theme for the 99th MD FFA State Convention" "22 JANUARY 2027 5:00pm DUE: MD FFA Day In Annapolis Registration" */
  "national-ffa-organization-maryland-ffa-association": {
    body: ["“Discover Maryland FFA” is the theme of the 99th Maryland FFA State Convention. Registration for MD FFA Day in Annapolis is due at 5:00 p.m. on January 22, 2027."],
    source: { url: "https://mdffa.org/", checked: CHECKED },
  },
  /* "MARCH 10-12 State Convention Experience three days of recognition, leadership, inspiration, and Michigan FFA tradition. JAN 6-8, 2027 Regional Update Meetings JAN 13, 2027 Star Candidate Interviews JAN 14-16, 2027 Winter Professional Development Institute" "480 Wilson Road Rm 148 Natural Resources Michigan State University East Lansing" */
  "national-ffa-organization-michigan-ffa-association": {
    body: ["Michigan FFA is based at Michigan State University in East Lansing. Its three-day state convention is March 10 to 12, after the Winter Professional Development Institute on January 14 to 16, 2027."],
    source: { url: "https://www.michiganffa.org/", checked: CHECKED },
  },
  /* "09 JAN 2027 PUBLIC SPEAKING INSTITUTE DARR AG CENTER, MISSOURI STATE UNIVERSITY - SPRINGFIELD 16 JAN 2027 PUBLIC SPEAKING INSTITUTE BRADFORD RESEARCH FARM, COLUMBIA" "Join former National FFA officer and speech trainer, Andrew McCrea" */
  "national-ffa-organization-missouri-ffa-association": {
    body: ["Missouri FFA's 2027 Public Speaking Institute, led by former national FFA officer Andrew McCrea, runs on January 9 at Missouri State University's Darr Agricultural Center in Springfield and January 16 at the Bradford Research Farm in Columbia."],
    source: { url: "https://missouriffa.org/", checked: CHECKED },
  },
  /* "6,684 Montana FFA Members 109 Montana FFA Chapters 126 Agricultural Teachers $5,040,605 Economic Impact of FFA Members Supervised Agricultural Experiences" "MONTANA FFA AG EXPO Sponsored by Montana John Deere Dealers November 12 – 14, 2026 MSU Strand Union Building & Gallatin County Fairgrounds Bozeman, MT" */
  "national-ffa-organization-montana-ffa-association": {
    body: ["Montana FFA has 6,684 members in 109 chapters with 126 agricultural teachers, and its members' supervised agricultural experiences had an economic impact of $5,040,605. The Montana FFA Ag Expo is held in Bozeman each November."],
    source: { url: "https://montanaffa.org/", checked: CHECKED },
  },
  /* "FEB 5 New SAE Awards Program Deadlines February 5 2027, Noon CST" "JAN 27 Optional State Officer Candidate Informational Zoom Meeting FEB 1 Delegate Items Submitted" */
  "national-ffa-organization-nebraska-ffa-association": {
    body: ["Nebraska FFA's new SAE awards program has its deadline at noon CST on February 5, 2027, and chapters submit their state convention delegate items by February 1."],
    source: { url: "https://neaged.org/", checked: CHECKED },
  },
  /* "NEW YORK AGRICULTURAL EDUCATION OUTREACH, 300 KENNEDY HALL - 3RD FLOOR, CORNELL UNIVERSITY , ITHACA, NY" */
  "national-ffa-organization-new-york-ffa-association": {
    body: ["The New York FFA Association is run with New York Agricultural Education Outreach at Cornell University in Ithaca."],
    source: { url: "https://www.nysffa.org/", checked: CHECKED },
  },
  /* "Honorary State Degree Award Application Deadline Jan 11, 2027" "Washington Leadership Conference Scholarship Application Deadline" (Mon, Jan 18) "Camp Staff Applications Due Jan 20, 2027" "Campus Box 7654 Raleigh, NC 27695" */
  "national-ffa-organization-north-carolina-ffa-association": {
    body: ["North Carolina FFA is based in Raleigh. Members can apply for a Washington Leadership Conference scholarship by January 18, 2027, and to work on the state FFA camp staff by January 20, 2027."],
    source: { url: "https://www.ncffa.org/", checked: CHECKED },
  },
  /* "[The North Dakota FFA] Association has 8,000 members in 95 chapters throughout North Dakota." "State LDE Day December 14, 2026" */
  "national-ffa-organization-north-dakota-ffa-association": {
    body: ["The North Dakota FFA Association has 8,000 members in 95 chapters. Its State LDE (leadership development event) Day is December 14, 2026."],
    source: { url: "https://www.ndffa.org/", checked: CHECKED },
  },
  /* "SC FFA 2025-2026 SC FFA Membership: 14,416 125 FFA Chapters 23 Middle school FFA programs 31 CDE's offered" "SC FFA Association | P.O. Box 1746, Clemson, SC" */
  "national-ffa-organization-south-carolina-ffa-association": {
    body: ["South Carolina FFA, run through Clemson University, had 14,416 members in 125 chapters in 2025–26, plus 23 middle school programs. It offers 31 career development events."],
    source: { url: "https://www.clemson.edu/extension/scaged/ffa/index.html", checked: CHECKED },
  },
  /* "Training and developing leaders in agriculture since 1927, Camp Clements is the oldest state FFA camp in the nation." "$250,000 Raised for Tennessee FFA Programs" (ham breakfast) */
  "national-ffa-organization-tennessee-ffa-association": {
    body: ["Tennessee FFA's Camp Clements has trained leaders in agriculture since 1927 and is the oldest state FFA camp in the nation."],
    source: { url: "https://tnffa.org/", checked: CHECKED },
  },
  /* "96TH WASHINGTON FFA CONVENTION & EXPO May 14-16, 2026 Pullman, WA" */
  "national-ffa-organization-washington-ffa-association": {
    body: ["The 96th Washington FFA Convention & Expo was held May 14 to 16, 2026, in Pullman."],
    source: { url: "https://washingtonffa.org/", checked: CHECKED },
  },
  /* "Find out about the events and honors taking place at the 97th Wisconsin FFA Convention." */
  "national-ffa-organization-wisconsin-ffa-association": {
    body: ["Wisconsin FFA held its 97th state convention in 2026; its chapters can also apply for Wisconsin FFA Foundation chapter grants."],
    source: { url: "https://wisconsinaged.org/", checked: CHECKED },
  },
  /* "64 CHAPTERS More than 4,606 WYOMING MEMBERS" */
  "national-ffa-organization-wyoming-ffa-association": {
    body: ["Wyoming FFA has more than 4,600 members in 64 chapters."],
    source: { url: "https://wyffa.org/", checked: CHECKED },
  },

  /* ---------------- SkillsUSA state associations ---------------- */

  /* "STATE COMPETITION MARCH 24-26, 2027 Location to be updated shortly!" "students qualified for the national SkillsUSA competition this year ... Raising money for attendance—$3,000 per student" */
  "skillsusa-alaska-skillsusa": {
    body: ["SkillsUSA Alaska's 2027 state competition is March 24 to 26, 2027; the location has not been announced. Students who qualify for nationals have had to raise about $3,000 each to attend."],
    source: { url: "https://skillsalaska.com/", checked: CHECKED },
  },
  /* "Join us in Pueblo for Colorado's annual State Leadership & Skills Conference! April 6-8, 2027" */
  "skillsusa-colorado-skillsusa": {
    body: ["SkillsUSA Colorado's 2027 State Leadership & Skills Conference is April 6 to 8, 2027, in Pueblo."],
    source: { url: "https://www.skillsusaco.org/", checked: CHECKED },
  },
  /* "SkillsUSA Hawaii offers 17 contests for members in good standing with National SkillsUSA. SkillsUSA Hawaii membership is open to a public school student who is presently enrolled in a CTE course related to the competitive event." "In 1997 the expansion of SkillsUSA Hawaii would be introduced into the middle school program" */
  "skillsusa-hawaii-skillsusa": {
    body: ["SkillsUSA Hawaii offers 17 contests. Membership is open to public school students currently enrolled in a career and technical education course related to the contest they enter."],
    source: { url: "https://sites.google.com/k12.hi.us/hawaii-state-ctso/skillsusa", checked: CHECKED },
  },
  /* "SkillsUSA Kansas State Leadership and Skills Conference When April 26-28, 2027 Where Hutchinson, KS" "Fall Leadership Conference When Oct. 23-24, 2026 Where Wheat State Retreat Center, Augusta, KS" */
  "skillsusa-kansas-skillsusa": {
    body: ["SkillsUSA Kansas's 2027 State Leadership and Skills Conference is April 26 to 28, 2027, in Hutchinson. Its Fall Leadership Conference is held at the Wheat State Retreat Center in Augusta."],
    source: { url: "https://www.skillsusakansas.org/", checked: CHECKED },
  },
  /* "STATE LEADERSHIP CONFERENCE: March 22nd-25th, 2027 Crowne Plaza, Louisville, KY" "Become A State Officer For 2027-28" */
  "skillsusa-kentucky-skillsusa": {
    body: ["SkillsUSA Kentucky's 2027 State Leadership Conference is March 22 to 25, 2027, at the Crowne Plaza in Louisville. Members can also apply to be a state officer for 2027–28."],
    source: { url: "https://www.skillsusaky.com/", checked: CHECKED },
  },
  /* "Jumpstart The state-wide Jump Start Conference is SkillsUSA Maine's kick-off event for school-yea[r]" "The SkillsUSA Championships we believe is the state's largest hands-on workforce development event for middle-school, high school and college/postsecondary students enrolled in career and technical education programs." */
  "skillsusa-maine-skillsusa": {
    body: ["SkillsUSA Maine's year starts with the statewide Jump Start Conference and ends with the State Leadership and Skills Conference, which it describes as Maine's largest hands-on workforce development event for career and technical education students."],
    source: { url: "https://www.skillsusamaine.org/", checked: CHECKED },
  },
  /* "State Conference March 31 - April 2, 2027 ... Hershey, PA" */
  "skillsusa-pennsylvania-skillsusa": {
    body: ["SkillsUSA Pennsylvania's 2027 state conference is March 31 to April 2, 2027, in Hershey."],
    source: { url: "https://www.skillsusapa.org/", checked: CHECKED },
  },
  /* "District Contest Registration NOW OPEN!" "SkillsUSA Texas District Officer applications for the 2027–2028 school year are NOW OPEN!" */
  "skillsusa-texas-skillsusa": {
    body: ["SkillsUSA Texas members compete first at district contests, which are open for registration, before the state conference. District officer applications for 2027–28 are open."],
    source: { url: "https://skillsusatx.org/", checked: CHECKED },
  },
  /* "Join us for the 2026 SkillsUSA Vermont Fall Conference! Date: Thursday, November 5, 2026 Time: 8:30 AM - Noon Location: VTSU Randolph Cost: $25 per person" "Students do not need to be SkillsUSA members to attend" */
  "skillsusa-vermont-skillsusa": {
    body: ["SkillsUSA Vermont's fall conference, open to students who are not yet members, was held on November 5, 2026 at VTSU Randolph for $25 a person."],
    source: { url: "https://www.skillsusavermont.org/", checked: CHECKED },
  },
  /* "12,000+ STUDENT MEMBERS 100+ COMPETITION AREAS 60 YEARS OF IMPACT" "State Leadership Conference and Skills Championship March 8–10, 2027 Virginia Beach Convention Center, Virginia Beach, VA" */
  "skillsusa-virginia-skillsusa": {
    body: ["SkillsUSA Virginia has more than 12,000 student members and over 100 competition areas. Its 2027 State Leadership Conference and Skills Championship is March 8 to 10, 2027, at the Virginia Beach Convention Center."],
    source: { url: "https://skillsusava.org/", checked: CHECKED },
  },
  /* "970+ members and growing Outstanding Career and Technical Education Students in middle school, high school, and college/post secondary across Wyoming." */
  "skillsusa-wyoming-skillsusa": {
    body: ["SkillsUSA Wyoming has more than 970 members across middle school, high school and college career and technical education programs."],
    source: { url: "https://www.skillsusawyoming.org/", checked: CHECKED },
  },

  /* ---------------- Envirothon (state competitions) ---------------- */

  /* "2027 State Contest Wednesday, April 14, 2027 at the Heifer Ranch Center for Regenerative Agriculture 55 Heifer Road, Perryville" "Register for the Arkansas Envirothon State Competition by March 1, 2027 and pay $100 registration fee" "If more than 20 teams register, then an online test will be held. The top 20 teams will be invited to compete at the in-person state contest." */
  "ncf-envirothon-arkansas-envirothon": {
    body: ["The 2027 Arkansas Envirothon state contest is on Wednesday, April 14, 2027 at the Heifer Ranch Center for Regenerative Agriculture in Perryville. If more than 20 teams register, an online test decides which 20 compete in person."],
    cost: "A $100 team registration fee.",
    howToApply: ["Register your team and pay the fee by March 1, 2027."],
    source: { url: "https://www.arkansasenvirothon.net/", checked: CHECKED },
  },
  /* "TRAINING DAY: October 28, 2026 Willard Kimsey Environmental Education Center 1630 Clary Connector Eastanollee, GA" "COMPETITION: April 27, 2027 Tugaloo State Park 1684 Tugaloo State Park Rd. Lavonia, GA" "Registration Fee: $250" "Registration Deadline March 20, 2027 (Late registration may result in your team not being counted for lunch or receiving a t-shirt.)" "1st Place Team will advance to Nationals in Maryland!" */
  "ncf-envirothon-georgia-envirothon": {
    body: ["The 2027 Georgia Envirothon competition is on April 27, 2027 at Tugaloo State Park in Lavonia, and the first-place team goes on to the national competition in Maryland."],
    cost: "A $250 team registration fee.",
    howToApply: ["Register your team by March 20, 2027; late teams may miss lunch and t-shirts."],
    source: { url: "https://www.gaenvirothon.com/", checked: CHECKED },
  },
  /* "For the third consecutive year St. John's Academy in Mitchell County won the Kansas Envirothon and represented Kansas at the [National Conservation Foundation Envirothon]" (posted July 27, 2026) */
  "ncf-envirothon-kansas-envirothon": {
    body: ["The Kansas Envirothon is run by the Kansas Association of Conservation Districts. In 2026, St. John's Academy in Mitchell County won it for the third year in a row and represented Kansas at the national competition."],
    source: { url: "https://www.kacd.net/envirothon.cfm", checked: CHECKED },
  },
  /* "The state Envirothon will be held in May 2027 at the Kentucky FFA Leadership Training Center. The winner of the Kentucky Envirothon will go on to compete at the North American Envirothon" "Kentucky Envirothon is made possible by Kentucky Association of Conservation Districts" */
  "ncf-envirothon-kentucky-envirothon": {
    body: ["The 2027 Kentucky Envirothon is in May 2027 at the Kentucky FFA Leadership Training Center, and the winner goes on to the North American Envirothon."],
    source: { url: "https://eec.ky.gov/Natural-Resources/Conservation/Pages/Envirothon.aspx", checked: CHECKED },
  },
  /* "The 2027 competition will be held on Wednesday, March 24th, 2027." "Louisiana Envirothon will hold training sessions where team members and advisors can meet with station mas[ters]" "Travel costs will be covered if sponsorship funding is available." "Five students who are from the same school or are associated with an organized group (i.e. FFA, 4-H, science club" */
  "ncf-envirothon-louisiana-envirothon": {
    body: [
      "The 2027 Louisiana Envirothon is on Wednesday, March 24, 2027. Teams are five students from the same school or from one organized group, such as FFA, 4-H or a science club.",
      "Louisiana Envirothon holds training sessions with the station masters, and the state team's travel to the national competition is covered if sponsorship funding is available.",
    ],
    source: { url: "https://www.deq.louisiana.gov/page/envirothon", checked: CHECKED },
  },
  /* "MAY 24, 2027 OLIVER KELLEY FARM 15788 Kelley Farm Road, Elk River, MN" "The top three teams will advance to the state event where one MN team will advance to the National Envirothon!" "Minnetonka High School - 2025 - won 1st Place at Nationals for Oral Presentation and 8th place overall!" */
  "ncf-envirothon-minnesota-envirothon": {
    body: ["Minnesota teams compete at area events first; the top three from each go to the state event on May 24, 2027 at the Oliver Kelley Farm in Elk River, and one team advances to nationals. In 2025 Minnetonka High School won first place for its oral presentation at nationals."],
    source: { url: "https://www.maswcd.org/youth-education", checked: CHECKED },
  },
  /* "Teams that win the Nebraska State Envirothon go on to compete for $15,000 in scholarships at the National Conservation Foundation (NCF) Envirothon hosted in July." "2027 Nebraska State Envirothon April 28, 2027 at Burwell, Nebraska (Switzer Ranch/Calamus Outfitters)" "Nebraska Envirothon Regional Boundaries Map" */
  "ncf-envirothon-nebraska-envirothon": {
    body: ["Nebraska teams qualify through regional Envirothons for the 2027 state Envirothon on April 28, 2027 at Switzer Ranch/Calamus Outfitters in Burwell. The state winner competes for $15,000 in scholarships at the national Envirothon in July."],
    source: { url: "https://www.nrdnet.org/envirothon", checked: CHECKED },
  },
  /* "The 2027 Pennsylvania Envirothon will be held on May 26, 2027 at Krisulund Camp & Conference Center." "The 2026 Pennsylvania Envirothon champions, scoring 553.3 points out of a possible 600" "Pennsylvania wins 4th Place at the NCF Envirothon Competition! Congratulations to the Penncrest High School team from Delaware county" */
  "ncf-envirothon-pennsylvania-envirothon": {
    body: ["The 2027 Pennsylvania Envirothon is on May 26, 2027 at Krisulund Camp & Conference Center. The 2026 state champions, Penncrest High School from Delaware County, scored 553.3 of 600 points and placed 4th at the international competition."],
    source: { url: "https://www.envirothonpa.org/", checked: CHECKED },
  },
  /* "2027 SC Envirothon Dates January 22, 2027: Coaches Training Registration Deadline January 30, 2027: Coaches Training to be held at Clemson Sandhill REC in Columbia, SC March 19, 2027: Envirothon Team Registration Deadline April 16, 2027: SC Envirothon Competition to be held at Clemson Sandhill REC in Columbia, SC" */
  "ncf-envirothon-south-carolina-envirothon": {
    body: ["The 2027 South Carolina Envirothon is on April 16, 2027 at Clemson's Sandhill Research and Education Center in Columbia, where a coaches' training is also held on January 30, 2027."],
    howToApply: [
      "Coaches register for the training by January 22, 2027.",
      "Teams register by March 19, 2027.",
    ],
    source: { url: "https://www.dnr.sc.gov/education/Envirothon/index.html", checked: CHECKED },
  },
  /* "TENNESSEE ENVIROTHON COMPETITION May 5-6, 2026 : Crossville, Tennessee" "EVENT DETAILS May 5-6, 2026 Clyde York 4H Center 62 4-H Center Drive Crossville, TN" "TN Regional Envirothons TN State Envirothon" */
  "ncf-envirothon-tennessee-envirothon": {
    body: ["Tennessee runs regional Envirothons ahead of the state competition, which in 2026 was held May 5 to 6 at the Clyde York 4-H Center in Crossville."],
    source: { url: "https://www.tnrcd.org/tn-state-envirothon", checked: CHECKED },
  },
  /* "2026 Event: April 16th and 17th at Camp Caesar" "students will be awarded $250 per team for the highest team score at each station. The stations include Forestry, Aquatics, Soils, Wildlife and current 5th [topic]" "$250 will be awarded to the station winner's Advisor/Teacher." */
  "ncf-envirothon-west-virginia-envirothon": {
    body: ["The West Virginia Envirothon was held April 16 to 17, 2026 at Camp Caesar. The team with the highest score at each station (forestry, aquatics, soils, wildlife and the current topic) wins $250, and its advisor receives another $250."],
    source: { url: "https://www.wvca.us/wven/", checked: CHECKED },
  },

  /* ---------------- HOBY state leadership seminars (each chapter's Seminar Info page) ---------------- */

  /* https://arizona.hoby.org/seminar-info/ | "Dates June 4-6, 2027 Location Northern Arizona University" (home page: "Our flagship program welcomes school and community-nominated high school sophomores to seminars each year.") */
  "hugh-obrian-youth-leadership-hoby-arizona-leadership-seminar": {
    body: ["The HOBY Arizona leadership seminar for 2027 is June 4 to 6, 2027, at Northern Arizona University. Schools and community groups nominate high school sophomores to attend."],
    source: { url: "https://arizona.hoby.org/seminar-info/", checked: CHECKED },
  },
  /* https://colorado.hoby.org/seminar-info/ | "Dates June 18-21, 2026 Location University of Denver "Must the students attend all days of the seminar? Yes. If unable to attend all days of the seminar, we ask that you notify the school that selected your student so that they may send another individual"" (home page: "Our flagship program welcomes school and community-nominated high school sophomores to seminars each year.") */
  "hugh-obrian-youth-leadership-hoby-colorado-leadership-seminar": {
    body: ["The HOBY Colorado leadership seminar was last held June 18 to 21, 2026, at the University of Denver. Schools and community groups nominate high school sophomores to attend. Students must attend every day of the seminar; a school whose student cannot is asked to send someone else."],
    source: { url: "https://colorado.hoby.org/seminar-info/", checked: CHECKED },
  },
  /* https://floridasouth.hoby.org/seminar-info/ | "Dates May 29-31, 2026 Location Lynn University" (home page: "Our flagship program welcomes school and community-nominated high school sophomores to seminars each year.") */
  "hugh-obrian-youth-leadership-hoby-florida-south-leadership-semin": {
    body: ["The HOBY Florida-South leadership seminar was last held May 29 to 31, 2026, at Lynn University. Schools and community groups nominate high school sophomores to attend."],
    source: { url: "https://floridasouth.hoby.org/seminar-info/", checked: CHECKED },
  },
  /* https://idaho.hoby.org/seminar-info/ | "Dates June 4-6, 2027 Location Lewis-Clark State College" (home page: "Our flagship program welcomes school and community-nominated high school sophomores to seminars each year.") */
  "hugh-obrian-youth-leadership-hoby-idaho-leadership-seminar": {
    body: ["The HOBY Idaho leadership seminar for 2027 is June 4 to 6, 2027, at Lewis-Clark State College. Schools and community groups nominate high school sophomores to attend."],
    source: { url: "https://idaho.hoby.org/seminar-info/", checked: CHECKED },
  },
  /* https://illinoisnorth.hoby.org/seminar-info/ | "Dates 6/12/2026 - 6/14/2026 Location Loyola University Lake Shore Campus" (home page: "Our flagship program welcomes school and community-nominated high school sophomores to seminars each year.") */
  "hugh-obrian-youth-leadership-hoby-illinois-north-leadership-semi": {
    body: ["The HOBY Illinois North leadership seminar was last held June 12 to 14, 2026, at Loyola University Chicago's Lake Shore Campus. Schools and community groups nominate high school sophomores to attend."],
    source: { url: "https://illinoisnorth.hoby.org/seminar-info/", checked: CHECKED },
  },
  /* https://nevada.hoby.org/seminar-info/ | "Dates June 26-28, 2026 Location University of Nevada – Las Vegas" (home page: "Our flagship program welcomes school and community-nominated high school sophomores to seminars each year.") */
  "hugh-obrian-youth-leadership-hoby-nevada-leadership-seminar": {
    body: ["The HOBY Nevada leadership seminar was last held June 26 to 28, 2026, at the University of Nevada, Las Vegas. Schools and community groups nominate high school sophomores to attend."],
    source: { url: "https://nevada.hoby.org/seminar-info/", checked: CHECKED },
  },
  /* https://newjersey.hoby.org/seminar-info/ | "Dates June 25-27, 2027 Location The College of New Jersey" (home page: "Our flagship program welcomes school and community-nominated high school sophomores to seminars each year.") */
  "hugh-obrian-youth-leadership-hoby-new-jersey-leadership-seminar": {
    body: ["The HOBY New Jersey leadership seminar for 2027 is June 25 to 27, 2027, at The College of New Jersey. Schools and community groups nominate high school sophomores to attend."],
    source: { url: "https://newjersey.hoby.org/seminar-info/", checked: CHECKED },
  },
  /* https://newyorkcentral.hoby.org/seminar-info/ | "Dates June 12 – 14, 2026 Location Hobart & William Smith Colleges" (home page: "Our flagship program welcomes school and community-nominated high school sophomores to seminars each year.") */
  "hugh-obrian-youth-leadership-hoby-new-york-central-leadership-se": {
    body: ["The HOBY New York Central leadership seminar was last held June 12 to 14, 2026, at Hobart and William Smith Colleges. Schools and community groups nominate high school sophomores to attend."],
    source: { url: "https://newyorkcentral.hoby.org/seminar-info/", checked: CHECKED },
  },
  /* https://northdakota.hoby.org/seminar-info/ | "Dates June 19-21, 2026 Location Bismarck State College" (home page: "Our flagship program welcomes school and community-nominated high school sophomores to seminars each year.") */
  "hugh-obrian-youth-leadership-hoby-north-dakota-leadership-semina": {
    body: ["The HOBY North Dakota leadership seminar was last held June 19 to 21, 2026, at Bismarck State College. Schools and community groups nominate high school sophomores to attend."],
    source: { url: "https://northdakota.hoby.org/seminar-info/", checked: CHECKED },
  },
  /* https://ohionorth.hoby.org/seminar-info/ | "Dates June 17 – 19, 2027 Location John Carroll University" (home page: "Our flagship program welcomes school and community-nominated high school sophomores to seminars each year.") */
  "hugh-obrian-youth-leadership-hoby-ohio-north-leadership-seminar": {
    body: ["The HOBY Ohio-North leadership seminar for 2027 is June 17 to 19, 2027, at John Carroll University. Schools and community groups nominate high school sophomores to attend."],
    source: { url: "https://ohionorth.hoby.org/seminar-info/", checked: CHECKED },
  },
  /* https://washington.hoby.org/seminar-info/ | "Dates June 19-21, 2026 Location Lewis & Clark College" (home page: "Our flagship program welcomes school and community-nominated high school sophomores to seminars each year.") */
  "hugh-obrian-youth-leadership-hoby-washington-leadership-seminar": {
    body: ["The HOBY Washington leadership seminar was last held June 19 to 21, 2026, at Lewis & Clark College. Schools and community groups nominate high school sophomores to attend."],
    source: { url: "https://washington.hoby.org/seminar-info/", checked: CHECKED },
  },
  /* https://wyoming.hoby.org/seminar-info/ | "Dates June 25-27, 2027 Location Central Wyoming College – Riverton" (home page: "Our flagship program welcomes school and community-nominated high school sophomores to seminars each year.") */
  "hugh-obrian-youth-leadership-hoby-wyoming-leadership-seminar": {
    body: ["The HOBY Wyoming leadership seminar for 2027 is June 25 to 27, 2027, at Central Wyoming College in Riverton. Schools and community groups nominate high school sophomores to attend."],
    source: { url: "https://wyoming.hoby.org/seminar-info/", checked: CHECKED },
  },

  /* ---------------- YMCA Youth and Government (state programs) ---------------- */

  /* "Jr. High Youth Legislature State Conference – February 5, 2027 Youth Legislature Officers' Training – February 5-6, 2027 Youth Legislature State Conference – February 25 – February 28, 2027" "Mock Trial State Competition: November 6-8, 2026 – Federal and county courthouses, Alabama Supreme Court." "Youth Legislature District 3 Meeting – December 12, 2026 – Booker T. Washington Magnet High School" */
  "ymca-alabama-ymca-youth-and-government": {
    body: [
      "Alabama's Youth Legislature meets first in district meetings, then at the state conference on February 25 to 28, 2027.",
      "The program also runs a mock trial competition, whose 2026 state round was held November 6 to 8 in federal and county courthouses and at the Alabama Supreme Court.",
    ],
    source: { url: "https://alyig.org/", checked: CHECKED },
  },
  /* "Youth in Government is a three-month leadership program" "They explore all major aspects of state government, filling roles as politicians, lobbyists, attorneys and journalists." */
  "ymca-colorado-ymca-youth-and-government": {
    body: ["The Denver YMCA's Youth in Government is a three-month program in which students take on the roles of politicians, lobbyists, attorneys and journalists across the main parts of state government."],
    source: { url: "https://denverymca.org/programs/youth-programs/youth-government", checked: CHECKED },
  },
  /* "INYaG is an experiential learning" "the Alliance has operated the Indiana YMCA Youth and Government (INYaG) program since 2014." */
  "ymca-indiana-ymca-youth-and-government": {
    body: ["The Indiana Alliance of YMCAs has run Indiana YMCA Youth and Government (INYaG) since 2014."],
    source: { url: "https://www.indianaymcas.org/youth-and-government-program", checked: CHECKED },
  },
  /* "KYA Kentucky Youth Assembly is a 3-day immersive model state government conference for middle and high school students." */
  "ymca-kentucky-ymca-youth-and-government": {
    body: ["The Kentucky YMCA's Youth and Government program centres on the Kentucky Youth Assembly, a three-day model state government conference for middle and high school students."],
    source: { url: "https://www.kyymca.org/", checked: CHECKED },
  },
  /* "2026-2027 Conference Dates Youth Legislature - December 3-5, 2026 Model United Nations - March 11-13, 2027" */
  "ymca-louisiana-ymca-youth-and-government": {
    body: ["Louisiana Youth and Government's 2026–27 Youth Legislature was held December 3 to 5, 2026, and its Model United Nations conference is March 11 to 13, 2027."],
    source: { url: "https://www.layouthandgovernment.org/", checked: CHECKED },
  },
  /* "Youth and Government Weekend, a three-day conference held in the Augusta State House." "2026 Program Calendar Date Event Saturday, August 1 Registration Opens!" "Thursday, October 22 Bill Submission Deadline" "Friday-Sunday, November 6-7-8 Youth and Government Weekend" */
  "ymca-maine-ymca-youth-and-government": {
    body: ["Maine's program ends with Youth and Government Weekend, a three-day conference in the State House in Augusta; in 2026 it ran November 6 to 8, after registration opened on August 1 and bills were due on October 22."],
    source: { url: "https://www.maineyg.org/", checked: CHECKED },
  },
  /* "Delegates also participate in the following conferences: Training Conference: February 13, 2027 (10 am-4 pm) Pre-Legislative Conference: March 13, 2027 (10 am-4 pm) State Legislative Conference: April 24- 26, 2027 (Saturday 8:30 am - Monday 4 pm)" "A $50 deposit is due at the time of registration. Monthly payments of $140 are automatically drafted on the 1st of the month from December - April. If you need help making Youth & Government financially accessible, please contact" "Families participating in Y Youth & Government who reside in central Maryland receive a Y in Central Maryland family membership at no cost" */
  "ymca-maryland-ymca-youth-and-government": {
    body: [
      "Maryland delegations meet weekly or every other week with an adult advisor, then attend a training conference on February 13, 2027, a pre-legislative conference on March 13, 2027, and the State Legislative Conference from Saturday, April 24 to Monday, April 26, 2027.",
      "Families in central Maryland also receive a free Y in Central Maryland family membership for the length of the program.",
    ],
    cost: "A $50 deposit at registration, then $140 a month from December to April. The Y asks families who need help with the cost to contact it.",
    source: { url: "https://ymaryland.org/programs/youthgovernment", checked: CHECKED },
  },
  /* "Middle School Conference Nov 22 to 24, 2026. High School Conference Apr 2 to 4, 2027, in Albany and the NYS Capitol." "THIS YEAR'S HIGH SCHOOL THEME IS AUTHENTICITY." */
  "ymca-new-york-ymca-youth-and-government": {
    body: ["New York Youth and Government's 2027 high school conference is April 2 to 4, 2027, in Albany and the New York State Capitol. This year's high school theme is authenticity."],
    source: { url: "https://www.nysyag.org/new-york.html", checked: CHECKED },
  },
  /* "Youth In Government - Appleton YMCA Tues 6:30pm-8:00pm $130 Nov 1-Feb 28" "Youth in Government registration is open to students in grades 7–12 across the Fox Cities." "All delegates are required to participate in program-run fundraisers throughout the year. The money raised helps offset state fees and programming costs" */
  "ymca-wisconsin-ymca-youth-and-government": {
    body: ["In the Fox Cities, Youth in Government meets at the Appleton YMCA on Tuesdays from 6:30 to 8:00 p.m., November 1 to February 28, for students in grades 7 to 12. Every delegate takes part in program fundraisers that help cover state fees."],
    cost: "$130 for the season, plus required fundraising.",
    source: { url: "https://ymcafoxcities.org/programs/youth-in-government", checked: CHECKED },
  },

  /* ---------------- National History Day (state contests) ---------------- */

  /* "NHDAZ State Competition Contest Information: Date: Saturday April 11th, 2026 Location: South Mountain Community College" "Thank you to our supporters for helping make this contest possible: The Historical League Arizona Historical Society South Mountain Community College" */
  "national-history-day-arizona-history-day-state-contest": {
    body: ["Arizona's most recent History Day state competition was held on Saturday, April 11, 2026, at South Mountain Community College in Phoenix, with support from the Arizona Historical Society and the Historical League."],
    source: { url: "https://az.nhd.org/App?f=4034037a-9e77-47a6-8def-0c3a09aef609", checked: CHECKED },
  },
  /* "2026-27 Theme Webinar ... explore the Innovation in History theme!" "Making History Webinar Series" */
  "national-history-day-california-history-day-state-contest": {
    body: ["NHD California's 2026–27 projects follow the national theme, Innovation in History, and it runs webinars on the theme and on History Day research skills for students and teachers."],
    source: { url: "https://www.nhdca.org/", checked: CHECKED },
  },
  /* "Welcome to the 2027 Hawaiʻi State History Day Fair The zFairs portal will close on April 09, 2027 at 5:00 PM Revised Papers ... Due April 09, 2027 at 5:00 PM Revised Websites Lock on April 09, 2027 at 5:00 PM" "Congratulations, State Fair Qualifiers!" */
  "national-history-day-hawaii-history-day-state-contest": {
    body: ["Students qualify for the 2027 Hawaiʻi State History Day Fair at earlier rounds. Qualifiers' revised papers and websites are due on the contest portal by 5:00 p.m. on April 9, 2027."],
    source: { url: "https://hi1.nhd.org/App?f=cd340182-68e1-4bcd-a008-a2f5d5825a33", checked: CHECKED },
  },
  /* "NHDI State Contest Locations Marian University 3200 Cold Spring Road Indianapolis" "Student Account Updates Due Apr. 5, 2027 11:59 pm Project Materials Due Apr. 7, 2027 11:59 pm" "Contest Date Apr. 17, 2027" */
  "national-history-day-indiana-history-day-state-contest": {
    body: ["The 2027 NHD in Indiana state contest is on April 17, 2027 at Marian University in Indianapolis."],
    howToApply: ["Student account updates are due by 11:59 p.m. on April 5, 2027, and project materials by 11:59 p.m. on April 7, 2027."],
    source: { url: "https://in.nhd.org/App?f=26714330-2807-4d22-9995-053cf9bf9902", checked: CHECKED },
  },
  /* "State Contest - Orono, Maine Contest Day is May 2, 2026 at the University of Maine Important Note: Students Must Participate in the Southern, Central, or Northern Regional Contests to Qualify for the State Contest" */
  "national-history-day-maine-history-day-state-contest": {
    body: ["Maine students qualify for the state contest through the Southern, Central or Northern regional contest. The 2026 state contest was held on May 2, 2026, at the University of Maine in Orono."],
    source: { url: "https://me.nhd.org/App?f=047a5fab-f8fd-4243-bc74-e81fac008f01", checked: CHECKED },
  },
  /* "Minnesota State History Day 2027 ... Locations Minneapolis Convention Center 1301 2nd Ave S Minneapolis" "Contest Day Apr. 24, 2027 8:00 am to 7:00 pm" "Congratulations on advancing to the Minnesota State History Day cont[est]" "must use the same login you created for the Regional/District contest" */
  "national-history-day-minnesota-history-day-state-contest": {
    body: ["Minnesota State History Day 2027 is on April 24, 2027, from 8:00 a.m. to 7:00 p.m. at the Minneapolis Convention Center, for students who advance from their regional or district contest."],
    source: { url: "https://mn.nhd.org/App?f=a80d2a5c-a6aa-440a-9fa4-08f308347f4b", checked: CHECKED },
  },
  /* "Welcome to the State History Day Contest! When: Saturday, April 25. See contest schedule. Where: Montana State University" (April 25 fell on a Saturday in 2026) */
  "national-history-day-montana-history-day-state-contest": {
    body: ["Montana's most recent state History Day contest was held on Saturday, April 25, 2026, at Montana State University."],
    source: { url: "https://mt.nhd.org/App?f=ec3c210e-fa0f-4292-b6ca-83d9fbd77451", checked: CHECKED },
  },
  /* "Friday, April 17, 2026 Central New Mexico Community College Smith-Brasher Hall 717 University Blvd SE, Albuquerque" "Awards ceremony - Top two winners from each category qualify to compete at the NHD National Contest" */
  "national-history-day-new-mexico-history-day-state-contest": {
    body: ["New Mexico's 2026 state contest was held on April 17, 2026, at Central New Mexico Community College in Albuquerque. The top two entries in each category qualify for the national contest."],
    source: { url: "https://nm.nhd.org/App?f=ccc01aa5-c42f-4cc0-ab18-3ee5e77aad4e", checked: CHECKED },
  },
  /* "The 2027 Rhode Island History Day Contest will be held at CCRI's Knight Campus on Saturday, April 17, 2027. Registration Opens: Wednesday, January 6th at 9:00 a.m. Registration Closes: Friday, March 19th at 11:59 p.m." */
  "national-history-day-rhode-island-history-day-state-contest": {
    body: ["The 2027 Rhode Island History Day contest is on Saturday, April 17, 2027 at the Community College of Rhode Island's Knight Campus."],
    howToApply: ["Registration opens at 9:00 a.m. on January 6, 2027 and closes at 11:59 p.m. on March 19, 2027."],
    source: { url: "https://ri.nhd.org/App?f=d74d80a2-f957-4a94-af1b-d05263b93702", checked: CHECKED },
  },
  /* "Welcome to the National History Day in South Dakota 2027 State Contest! Date: Wednesday, April 7, 2027 Time: 8:00 AM - 5:00 PM ... Location: University Student Union at South Dakota State University in Brookings, SD STUDENTS AND TEACHERS: Registration is currently CLOSED UNTIL AFTER REGIONAL CONTESTS." */
  "national-history-day-south-dakota-history-day-state-contest": {
    body: ["The 2027 NHD in South Dakota state contest is on Wednesday, April 7, 2027, at the University Student Union at South Dakota State University in Brookings. State registration opens after the regional contests."],
    source: { url: "https://sd.nhd.org/App?f=0f11f5a1-da9e-4bc7-ba62-7d908faacaa5", checked: CHECKED },
  },
  /* "Wyoming History Day State Competition: Monday, April 20, 2026, at 8:00 AM at the University of Wyoming, Union building" */
  "national-history-day-wyoming-history-day-state-contest": {
    body: ["Wyoming's 2026 History Day state competition was held on Monday, April 20, 2026, in the University of Wyoming's Union building."],
    source: { url: "https://wy.nhd.org/App?f=46492ee6-a880-4fcb-a40b-ef26b525aeb2", checked: CHECKED },
  },

  /* ---------------- World Food Prize Youth Institutes (read via Firecrawl; the site refuses plain fetches) ---------------- */

  /* "Date: April 7, 2027 Venue: Memorial Union, Iowa State University Registration & Paper Submission Deadline: March 24, 2027 ... Eligibility: Eighth through twelfth grade students ... There is no registration cost to participate in the Institute and meals will be provided during the event. However, both student and teacher/mentor participants must organize their own transportation to and from the event in Ames, Iowa. | Over 4,000 Iowa high school students from across the state have participated in the Iowa Youth Institute. ... At the 2026 Iowa Youth Institute, more than 350 students attended ... $1,000 Scholarship to Iowa State University for all participants in the Iowa Youth Institute. Students earn the scholarship for each year they participate in the Iowa Youth Institute in high school, up to $4,000" */
  "world-food-prize-foundation-iowa-youth-institute": {
    body: ["The 2027 Iowa Youth Institute is on April 7, 2027 at the Memorial Union at Iowa State University in Ames. It is open to students in grades 8 to 12.", "More than 4,000 Iowa high school students have taken part, and more than 350 attended in 2026. Participants earn a $1,000 scholarship to Iowa State University's College of Agriculture and Life Sciences for each year they take part, up to $4,000."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to Ames.",
    howToApply: ["Registration and papers are due March 24, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/iowa/", checked: CHECKED },
  },
  /* "Date: April 21, 2027 Venue: Texas A&M University Registration & Paper Deadline: April 6, 2027 ... transportation to and from the event in College Station, Texas." */
  "world-food-prize-foundation-texas-youth-institute": {
    body: ["The 2027 Texas Youth Institute is on April 21, 2027 at Texas A&M University in College Station."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to College Station.",
    howToApply: ["Registration and papers are due April 6, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/texas/", checked: CHECKED },
  },
  /* "Date: June 18, 2027 Venue: Henderson Hall, Tuskegee University Student Registration Deadline: June 4, 2027 Paper Submission Deadline: June 15, 2027" */
  "world-food-prize-foundation-alabama-youth-institute": {
    body: ["The 2027 Alabama Youth Institute is on June 18, 2027 at Henderson Hall at Tuskegee University in Tuskegee."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to Tuskegee.",
    howToApply: ["Students register by June 4, 2027 and submit papers by June 15, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/alabama/", checked: CHECKED },
  },
  /* "Date: March 31, 2027 Venue: University of Arkansas Registration Open: February 9, 2027 Registration & Paper Submission Deadline: March 19, 2027 ... the event in Fayetteville, Arkansas." */
  "world-food-prize-foundation-arkansas-youth-institute": {
    body: ["The 2027 Arkansas Youth Institute is on March 31, 2027 at the University of Arkansas in Fayetteville."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to Fayetteville.",
    howToApply: ["Registration opens February 9, 2027; registration and papers are due March 19, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/arkansas/", checked: CHECKED },
  },
  /* "Date: April 13, 2027 Venue: Colorado State University Spur campus in Denver Registration Deadline: March 16, 2027 Paper Submission Deadline: March 30, 2027 | Earn a scholarship to Colorado State University's College of Agricultural Sciences" */
  "world-food-prize-foundation-colorado-grow-youth-institute": {
    body: ["The 2027 Colorado GROW Youth Institute is on April 13, 2027 at Colorado State University's Spur campus in Denver.", "Participants can earn a scholarship to Colorado State University's College of Agricultural Sciences."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to Denver.",
    howToApply: ["Students register by March 16, 2027 and submit papers by March 30, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/colorado/", checked: CHECKED },
  },
  /* "Date: July 11-16, 2027 & July 18-23, 2027 Venue: University of Florida Application Deadline: TBD ... Applications include a response to an essay prompt, letter of recommendation, high school transcript, and applicant information. ... There is a $550 registration fee to participate in the Institute. Meals will be provided during the event. ... Eleventh and twelfth grade students are eligible" */
  "world-food-prize-foundation-florida-youth-institute": {
    body: ["The Florida Youth Institute runs in two sessions, July 11 to 16 and July 18 to 23, 2027, at the University of Florida in Gainesville, for students in grades 11 and 12."],
    cost: "A $550 registration fee; meals are provided, and students arrange their own transport to Gainesville.",
    howToApply: ["Application dates have not been announced. Applications include an essay response, a letter of recommendation and a transcript."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/florida/", checked: CHECKED },
  },
  /* "Date: June 24-25, 2027 Venue: University of Georgia Registration Opens: November 2, 2026 Registration Deadline: May 7, 2027 Paper Due Date: May 14, 2027" */
  "world-food-prize-foundation-georgia-youth-institute": {
    body: ["The 2027 Georgia Youth Institute is on June 24 to 25, 2027 at the University of Georgia in Athens."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to Athens.",
    howToApply: ["Registration opened November 2, 2026 and closes May 7, 2027; papers are due May 14, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/georgia/", checked: CHECKED },
  },
  /* "Date: May 12, 2027 Venue: University of Illinois Chicago Registration & Paper Submission Deadline: March 30, 2027" */
  "world-food-prize-foundation-illinois-youth-institute": {
    body: ["The 2027 Illinois Youth Institute is on May 12, 2027 at the University of Illinois Chicago in Chicago."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to Chicago.",
    howToApply: ["Registration and papers are due March 30, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/illinois/", checked: CHECKED },
  },
  /* "Date: March 5, 2027 Venue: Kansas State University Registration & Paper Deadline: February 22, 2027 ... Earn a $500 scholarship to Kansas State University's College of Agriculture" */
  "world-food-prize-foundation-kansas-youth-institute": {
    body: ["The 2027 Kansas Youth Institute is on March 5, 2027 at Kansas State University in Manhattan.", "Participants earn a $500 scholarship to Kansas State University's College of Agriculture."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to Manhattan.",
    howToApply: ["Registration and papers are due February 22, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/kansas/", checked: CHECKED },
  },
  /* "Date: April 9, 2027 Venue: University of Maryland Eastern Shore Registration & Paper Submission Deadline: March 4, 2027 ... the event in Princess Anne, Maryland." */
  "world-food-prize-foundation-maryland-youth-institute": {
    body: ["The 2027 Maryland Youth Institute is on April 9, 2027 at the University of Maryland Eastern Shore in Princess Anne."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to Princess Anne.",
    howToApply: ["Registration and papers are due March 4, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/maryland/", checked: CHECKED },
  },
  /* "Date: May 13, 2027 Venue: Michigan State University Registration & Paper Submission Deadline: March 15, 2027 ... Eligibility: Seventh through twelfth grade students are eligible" */
  "world-food-prize-foundation-michigan-youth-institute": {
    body: ["The 2027 Michigan Youth Institute is on May 13, 2027 at Michigan State University in East Lansing. It is open to students in grades 7 to 12."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to East Lansing.",
    howToApply: ["Registration and papers are due March 15, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/michigan/", checked: CHECKED },
  },
  /* "Date: May 14, 2027 Venue: University of Minnesota Twin Cities Registration Deadline: March 26, 2027 Paper Submission Deadline: April 5, 2027" */
  "world-food-prize-foundation-minnesota-youth-institutes": {
    body: ["The 2027 Minnesota Youth Institute is on May 14, 2027 at the University of Minnesota Twin Cities in Minneapolis."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to Minneapolis.",
    howToApply: ["Students register by March 26, 2027 and submit papers by April 5, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/minnesota/", checked: CHECKED },
  },
  /* "Date: February 19, 2027 Venue: Mississippi State University Registration & Paper Submission Deadline: January 29, 2027 ... Become eligible to be selected for a scholarship to MSU's College of Agriculture and Life Sciences (CALS)" */
  "world-food-prize-foundation-mississippi-youth-institute": {
    body: ["The 2027 Mississippi Youth Institute is on February 19, 2027 at Mississippi State University in Starkville.", "Participants can be selected for a scholarship to Mississippi State's College of Agriculture and Life Sciences."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to Starkville.",
    howToApply: ["Registration and papers are due January 29, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/mississippi/", checked: CHECKED },
  },
  /* "Date: March 11, 2027 Venue: University of Missouri Registration Deadline: February 18, 2027 – 11:59 pm CT Paper Submission Deadline: March 1, 2027 – 11:59 pm CT" */
  "world-food-prize-foundation-missouri-youth-institute": {
    body: ["The 2027 Missouri Youth Institute is on March 11, 2027 at the University of Missouri in Columbia."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to Columbia.",
    howToApply: ["Students register by 11:59 p.m. CT on February 18, 2027 and submit papers by 11:59 p.m. CT on March 1, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/missouri/", checked: CHECKED },
  },
  /* "Date: February 8, 2027 Venue: University of Nebraska-Lincoln | Lincoln, NE Registration & Paper Deadline: January 31, 2027 ... Earn a $500 scholarship to the University of Nebraska-Lincoln in the College of Agricultural Sciences and Natural Resources (CASNR); Become eligible for the $2,000 Maunder-Borlaug Scholarship" */
  "world-food-prize-foundation-nebraska-youth-institute": {
    body: ["The 2027 Nebraska Youth Institute is on February 8, 2027 at the University of Nebraska-Lincoln in Lincoln.", "Participants earn a $500 scholarship to UNL's College of Agricultural Sciences and Natural Resources and can be considered for its $2,000 Maunder-Borlaug Scholarship."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to Lincoln.",
    howToApply: ["Registration and papers are due January 31, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/nebraska/", checked: CHECKED },
  },
  /* "Date: March 5, 2027 Venue: Rutgers University Registration & Paper Submission Deadline: February 5, 2027 ... the event in New Brunswick, New Jersey." */
  "world-food-prize-foundation-new-jersey-youth-institute": {
    body: ["The 2027 New Jersey Youth Institute is on March 5, 2027 at Rutgers University in New Brunswick."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to New Brunswick.",
    howToApply: ["Registration and papers are due February 5, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/new-jersey/", checked: CHECKED },
  },
  /* "Date: April 16, 2027 Venue: Cornell University Student Registration Deadline: February 8, 2027 Paper Submission Deadline: March 1, 2027 Note: If registration exceeds capacity, student participation will be based on a selection process, prioritizing regional diversity across the state of New York, upper grade levels, and underrepresented areas. Juniors and seniors will be prioritized" */
  "world-food-prize-foundation-new-york-youth-institute": {
    body: ["The 2027 New York Youth Institute is on April 16, 2027 at Cornell University in Ithaca.", "If more students register than there is room for, places go first to juniors and seniors and to students from under-represented parts of the state."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to Ithaca.",
    howToApply: ["Students register by February 8, 2027 and submit papers by March 1, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/new-york/", checked: CHECKED },
  },
  /* "Date: April 16, 2027 Venue: The Ohio State University Registration Deadline: April 1, 2027 Paper Deadline: April 5, 2027" */
  "world-food-prize-foundation-ohio-youth-institute": {
    body: ["The 2027 Ohio Youth Institute is on April 16, 2027 at The Ohio State University in Columbus."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to Columbus.",
    howToApply: ["Students register by April 1, 2027 and submit papers by April 5, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/ohio/", checked: CHECKED },
  },
  /* "Date: Students are able to choose from one of two sessions offered in the summer. Venue: The Pennsylvania State University ... Session One: TBD Session Two: TBD ... the event in University Park, Pennsylvania." */
  "world-food-prize-foundation-pennsylvania-youth-institute": {
    body: ["The Pennsylvania Youth Institute is held at Penn State in University Park; students choose one of two summer sessions, whose 2027 dates have not been announced."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to University Park.",
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/pennsylvania/", checked: CHECKED },
  },
  /* "Date: May 19, 2027 Venue: University of Wisconsin-Madison Registration & Paper Submission Deadline: May 5, 2027" */
  "world-food-prize-foundation-wisconsin-youth-institute": {
    body: ["The 2027 Wisconsin Youth Institute is on May 19, 2027 at the University of Wisconsin-Madison in Madison."],
    cost: "No registration fee, and meals are provided; students and their teacher or mentor arrange their own transport to Madison.",
    howToApply: ["Registration and papers are due May 5, 2027."],
    source: { url: "https://www.worldfoodprize.org/youth-programs/youth-institutes/wisconsin/", checked: CHECKED },
  },

  /* ---------------- State science fairs, Governor's Schools and mock trial (smaller near-duplicate groups) ---------------- */

  /* "We look forward to seeing you at one of our 10 Regional Fairs and at our 39th NCSEF on Saturday, April 3, 2027, at our host site, North Carolina State University!" "Currently, our 10 Regional Directors are finalizing their 2026-2027 Regional Fair dates and locations. This Regional Fair link lists all 100 North Carolina counties" */
  "north-carolina-science-and-engineering-fair-north-carolina-scien": {
    body: ["Students reach the North Carolina Science & Engineering Fair through one of 10 regional fairs, which together cover all 100 counties. The 39th state fair is on Saturday, April 3, 2027 at North Carolina State University."],
    source: { url: "https://ncsef.org/", checked: CHECKED },
  },
  /* "73rd Annual Arkansas State Science and Engineering Fair!" "[students] in grades 9-12 who have finished in the top 4 places in their respective categories at one of Arkansas' regional ISEF-affiliated science fairs. Location and Time: The 2027 State Science Fair will be held at UCA Farris Center on Friday, April 2. Registration: Registration for the fair will open once regional fairs have been held." */
  "university-of-central-arkansas-arkansas-state-science-and-engine": {
    body: ["The 73rd Arkansas State Science and Engineering Fair is on Friday, April 2, 2027 at the University of Central Arkansas's Farris Center. High school students qualify by finishing in the top four of their category at one of Arkansas's regional ISEF-affiliated fairs."],
    howToApply: ["Registration opens once the regional fairs have been held."],
    source: { url: "https://uca.edu/cose/ar-science-fair/", checked: CHECKED },
  },
  /* "The 2027 Tennessee Governor's School for the Agricultural Sciences at The University of Tennessee at Martin will be held from Sunday, May 30, 2027, to Friday, June 25, 2027" "Tennessee Governor's Schools student applications will open on Thursday, October 1, 2026, and close on Friday, November 20, 2026. Accepted applicants will be notified by Friday, March 5, 2027." "2027 TGSAS Application also due on Friday, November 20, 2026 2027 Counselor and Recommender Information due on Friday, December 11, 2026" */
  "university-of-tennessee-at-martin-governors-school-for-the-agric": {
    body: ["The 2027 Tennessee Governor's School for the Agricultural Sciences runs from Sunday, May 30 to Friday, June 25, 2027 at the University of Tennessee at Martin."],
    howToApply: [
      "Students apply through the statewide unified Governor's Schools application, open October 1 to November 20, 2026, plus a separate TGSAS application due the same day.",
      "Counselor and recommender information is due December 11, 2026, and accepted students are told by March 5, 2027.",
    ],
    source: { url: "https://www.utm.edu/offices-and-services/the-tennessee-governor-school-for-the-agricultural-sciences/", checked: CHECKED },
  },
  /* "Virginia and Washington, DC, High School Mock Trial Program AS OF SEPTEMBER 2026, WE HAVE MERGED WITH THE CIVICS EDUCATION PROGRAMS AT THE VIRGINIA MUSEUM OF HISTORY & CULTURE. PLEASE REGISTER ON THE MUSEUM SITE" "Registration for the 2026-2027 competition cycle is open!" */
  "virginia-law-related-education-institute-virginia-high-school-mo": {
    body: ["The Virginia and Washington, D.C. High School Mock Trial Program merged with the civics education programs of the Virginia Museum of History & Culture in September 2026, so teams now register on the museum's site. Registration for the 2026–27 competition is open."],
    source: { url: "https://www.govlre.org/mock-trial", checked: CHECKED },
  },
  /* Same page as above: "Virginia and Washington, DC, High School Mock Trial Program AS OF SEPTEMBER 2026, WE HAVE MERGED WITH THE CIVICS EDUCATION PROGRAMS AT THE VIRGINIA MUSEUM OF HISTORY & CULTURE." */
  "virginia-law-related-education-institute-district-of-columbia-hi": {
    body: ["Washington, D.C. high schools compete in the joint Virginia and D.C. mock trial program, which merged with the Virginia Museum of History & Culture's civics programs in September 2026; D.C. teams register for 2026–27 on the museum's site."],
    source: { url: "https://www.govlre.org/mock-trial", checked: CHECKED },
  },
};
