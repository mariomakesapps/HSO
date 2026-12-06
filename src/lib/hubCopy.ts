/*
 * The fixed copy of the remote, NYC and deadlines pages (headings, intros,
 * guides, FAQs), kept apart from the modules that select their listings so the
 * pages can draw their top section before the catalogue loads. remote.ts,
 * nyc.ts and deadlines.ts re-export these.
 */

export const REMOTE_PATH = "/remote";

export const REMOTE_META = {
  title: "Remote & Nationwide Opportunities for High School Students | HSO",
  h1: "Remote and nationwide opportunities for high school students",
  description:
    "Online and nationwide programs open to high schoolers in any U.S. state — remote internships, online competitions, virtual research, and national scholarships.",
  intro:
    "Programs you can do from anywhere in the United States: fully online competitions and research, plus national programs that accept students from every state.",
  guide: [
    "If you do not live near a big research university or a major metro, most 'top program' lists are not much use to you — they are dominated by placements that require you to commute to a specific campus. Remote and nationwide programs are the ones that do not care where you live.",
    "They fall into a few groups: online competitions and olympiads you enter from your own school, virtual research programs that pair you with a mentor over video, national scholarships open to any U.S. senior, and remote internships run by companies and federal agencies.",
    "Because these programs draw applicants from the whole country, they are often more competitive per place than a local option — but you can apply to several without travel costs, and many are free to enter.",
  ],
  faqs: [
    {
      q: "Are there online competitions for high school students?",
      a: "Yes — many national competitions are entered entirely online, including essay contests, math and computing olympiads, video and modelling challenges. They are open to students in any state and most are free to enter.",
    },
    {
      q: "Can high school students get remote internships?",
      a: "Some, though fewer than summer programs. Federal agencies and a number of research programs run virtual or hybrid placements, and several national organisations run remote project-based programs that function like internships.",
    },
    {
      q: "What if I do not live near a university?",
      a: "Focus on nationwide and online programs first — they are selected on your application rather than your postcode. Virtual research programs, national competitions, and national scholarships are all reachable from anywhere in the U.S.",
    },
    {
      q: "Are remote programs free?",
      a: "Many are. Most national competitions and scholarships are free to enter, and several virtual research programs charge nothing. Some paid online pre-college courses exist too, so check the cost on each listing before applying.",
    },
  ],
} as const;

/**
 * The New York City hub.
 *
 * Every New York program in the catalogue — museum teen councils, hospital
 * internships, library and lab placements, city youth jobs — in one place: a
 * landing page for "nyc programs for high school students", which the category
 * pages were never going to win on their own.
 */
export const NYC_PATH = "/nyc-programs-for-high-school-students";

export const NYC_META = {
  h1: "Programs for high school students in New York City",
  title: "NYC Programs for High School Students 2027 (Free and Paid) | HSO",
  description:
    "Internships, summer programs, museum teen councils and paid city youth jobs for high school students across Manhattan, Brooklyn, the Bronx, Queens and Staten Island.",
  intro:
    "Everything in the catalogue that runs in New York City, in one place: paid internships, museum teen councils, research placements and selective summer programs, each with its own application page.",
  guide: [
    "Start with the programs that have their own application. Museum teen councils (the Met, the Brooklyn Museum, MoMA, the Bronx Museum), hospital and lab placements, and library internships all run their own selection process and most pay a stipend.",
    "For a paid summer job, the city's Summer Youth Employment Program and Ladders for Leaders are listed here too; both have their own application and pay participants.",
    "New York deadlines cluster in the autumn for spring programs and in the late winter for summer ones. The deadline tracker lists every dated program in the catalogue, New York or not.",
  ],
  faqs: [
    {
      q: "What free programs are there for high school students in NYC?",
      a: "Many of the programs on this page are free, and several pay a stipend, including museum teen councils and library internships. Each listing states the cost or stipend where the official page gives one.",
    },
    {
      q: "Do NYC high school internships pay?",
      a: "Many do. Museum teen councils, the New York Public Library and Brooklyn Public Library programs, and hospital and research placements commonly pay a stipend. Each listing states the cost or stipend where the official page gives one.",
    },
    {
      q: "When do NYC program applications close?",
      a: "Autumn for spring and school-year programs, and January to March for summer programs. Every listing with a confirmed date is on the deadline tracker, which groups programs by what closes next.",
    },
    {
      q: "Are these programs only for New York City students?",
      a: "It varies. City programs such as summer youth employment are for New York City residents; others are open to any student who can travel to the site. The eligibility is given on each listing.",
    },
  ],
};

export const DEADLINES_PATH = "/deadlines";

export const DEADLINES_META = {
  title: "High School Deadlines: What Closes Next | HSO",
  h1: "Application deadlines closing soon",
  description:
    "Every high school internship, scholarship, summer program and competition on HSO with a confirmed upcoming deadline — grouped by what closes this week, this month, and in the next three months.",
  intro:
    "Dates on this page are read off each program's own page and rechecked; anything we cannot confirm is listed as Deadline TBA instead of guessed.",
  guide: [
    "Most lists of high school programs are written once and left to rot, so by the time you read one, half the dates belong to a cycle that already closed. The dates here come from the official program page, and a listing only carries a date when that page states one for the coming cycle — otherwise it says Deadline TBA rather than repeating last year's date with the year changed.",
    "Work backwards from the deadline, not forwards from today. A recommendation letter needs two to three weeks of notice to be any good, transcripts can take a week to arrive, and the strongest essays are the ones that sat in a drawer for a few days before you sent them. A program closing in ten days is realistic; the same program closing in three is usually not.",
    "Apply to a spread, not a single favourite. Free national programs are the most competitive things on this page precisely because they cost nothing to enter, so pair one or two reaches with something local — a university near you, a state program, a hospital or museum in your city.",
  ],
  faqs: [
    {
      q: "How often are these deadlines checked?",
      a: "Each date was read off the program's official page when the listing was added or last reviewed, and the quote it rests on is stored with the listing. Dates that could not be confirmed are shown as Deadline TBA rather than estimated.",
    },
    {
      q: "Why do some programs say Deadline TBA?",
      a: "Because the program has not published its next cycle yet. Many open applications in the autumn for the following summer, so a listing marked TBA in September often has a date by November. Those are worth checking back on.",
    },
    {
      q: "What does Opening soon mean?",
      a: "The program has announced when applications open but has not opened them yet. Note the date, prepare your materials in the meantime, and apply early in the window — some programs review on a rolling basis.",
    },
    {
      q: "I missed a deadline. Is that it?",
      a: "Almost always, no. Nearly every program on HSO runs annually, so a closed deadline means you are early for next year rather than late for this one. Use the time to build the project or coursework the application will ask about.",
    },
  ],
} as const;
