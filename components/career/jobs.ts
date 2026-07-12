export type Job = {
  title: string;
  blurb: string;
  openings: number;
  type: "Full time" | "Part time";
  mode: "On-site" | "Remote" | "Hybrid";
  location: string;
};

// Open roles — edit freely; the hero badge and the board both read from here.
export const jobs: Job[] = [
  {
    title: "U.S. Recruiter",
    blurb:
      "Source, screen, and place tech talent across U.S. accounts. You'll own requisitions end to end — from the first sourcing pass to the signed offer.",
    openings: 6,
    type: "Full time",
    mode: "On-site",
    location: "Gandhinagar, Gujarat",
  },
  {
    title: "Senior U.S. Recruiter",
    blurb:
      "Run our hardest searches and mentor the sourcing bench. Night-shift role aligned to U.S. hours, with full ownership of key employer accounts.",
    openings: 3,
    type: "Full time",
    mode: "On-site",
    location: "Ahmedabad, Gujarat",
  },
  {
    title: "Career Coach — U.S. Shift",
    blurb:
      "Coach candidates through résumé rebrands, mock interviews, and offer negotiation. Former recruiters and engineers both do well here.",
    openings: 2,
    type: "Full time",
    mode: "Remote",
    location: "India (remote)",
  },
  {
    title: "HR Executive",
    blurb:
      "Own recruitment for our own bench, employee engagement, and onboarding that actually feels like a welcome — not paperwork.",
    openings: 2,
    type: "Full time",
    mode: "On-site",
    location: "Gandhinagar, Gujarat",
  },
  {
    title: "Head of Marketing",
    blurb:
      "Own brand, content, and demand — one person, full stack, real budget. You'll set the voice candidates and employers hear first.",
    openings: 1,
    type: "Full time",
    mode: "Hybrid",
    location: "Ahmedabad, Gujarat",
  },
  {
    title: "Process Analyst",
    blurb:
      "Find the friction in our placement pipeline and remove it. You'll live in the data between 'candidate sourced' and 'offer signed'.",
    openings: 2,
    type: "Full time",
    mode: "On-site",
    location: "Ahmedabad, Gujarat",
  },
  {
    title: "Content & Social Executive",
    blurb:
      "Turn placement wins and visa-season chaos into content people actually share. Portfolio beats degree — show us what you've made.",
    openings: 1,
    type: "Part time",
    mode: "Remote",
    location: "India (remote)",
  },
  {
    title: "Business Development Intern",
    blurb:
      "Learn how employer accounts are opened, priced, and kept. Interns who ship get full-time offers — that's the point of the program.",
    openings: 4,
    type: "Part time",
    mode: "Remote",
    location: "India (remote)",
  },
];

export const totalOpenings = jobs.reduce((n, j) => n + j.openings, 0);
