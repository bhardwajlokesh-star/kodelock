export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  date: string;
  author: string;
  role: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  content: ArticleBlock[];
};

// Two posts only, by design — add to this array as new articles ship and
// the cards, static routes, and metadata all pick them up automatically.
export const posts: Post[] = [
  {
    slug: "will-ai-replace-entry-level-tech-jobs",
    date: "June 30, 2026",
    author: "Lokesh Bhardwaj",
    role: "Founder & CEO",
    readTime: "6 min read",
    title:
      "Will AI replace entry-level tech jobs? What international students actually need to know",
    excerpt:
      "AI is reshaping junior hiring faster than any visa cycle. Here's where the entry-level market is really heading — and how to position for the roles that survive it.",
    image: "/Images/photos/insight-ai.jpg",
    content: [
      {
        type: "p",
        text: "As AI transforms the workplace faster than any policy cycle, one question keeps thousands of international students awake at night: will there still be a place for me in the U.S. job market by the time I graduate? From where we sit — on the placement desk, watching offers land or not land every week — the honest answer is: yes, but not in the roles most students are still preparing for.",
      },
      {
        type: "h2",
        text: "What's actually disappearing",
      },
      {
        type: "p",
        text: "The junior roles most exposed to AI are the ones that were already checklist-shaped: manual QA passes, basic report building, first-draft code that a senior was going to rewrite anyway, and support tickets with known answers. Employers we work with aren't cutting headcount so much as raising the bar for what a first-year hire is expected to own.",
      },
      {
        type: "p",
        text: "That's the real shift. Three years ago a strong graduate could get hired to learn the job. Today, teams expect a junior to arrive already knowing how to use AI tools to do the work of what used to be two juniors — and to bring judgment the tools don't have.",
      },
      {
        type: "h2",
        text: "What's growing instead",
      },
      {
        type: "ul",
        items: [
          "Roles that sit between systems — data engineering, integration work, platform and DevOps — where context matters more than syntax.",
          "AI-adjacent roles: evaluation, fine-tuning, prompt and workflow design, and the unglamorous work of making AI outputs safe to ship.",
          "Domain-heavy engineering — healthcare, fintech, logistics — where the bottleneck is understanding the business, not writing the code.",
          "Anything customer-facing plus technical: solutions engineering, technical account management, implementation roles.",
        ],
      },
      {
        type: "h2",
        text: "What this means on an F-1 timeline",
      },
      {
        type: "p",
        text: "International students don't get the luxury of waiting out a market correction. OPT starts ticking the day you graduate, and STEM extension or not, you need a first role that can plausibly lead to sponsorship. That changes the strategy: optimize for roles with a visible path, not for the most prestigious logo that will interview you.",
      },
      {
        type: "quote",
        text: "The students who land offers in this market aren't the ones who avoided AI. They're the ones who show up to the interview already using it like a senior does.",
      },
      {
        type: "h2",
        text: "The practical checklist",
      },
      {
        type: "ul",
        items: [
          "Rebuild one project on your résumé so it demonstrably uses AI tooling end to end — and be ready to defend every decision in it.",
          "Pick one domain (not one framework) and go deep enough to talk to a hiring manager about their problems, not your coursework.",
          "Practice explaining what you'd do when the AI is wrong. That answer is the new fizzbuzz.",
          "Target teams that sponsor and are hiring for the growing categories above — we keep a live list, and it changes quarterly.",
        ],
      },
      {
        type: "p",
        text: "The entry level isn't dying — it's being redefined mid-flight. If you're graduating into this market on a visa timeline and want a second pair of eyes on your positioning, book a consultation. This is exactly the conversation we have every day.",
      },
    ],
  },
  {
    slug: "stem-opt-rejection-mistakes",
    date: "June 16, 2026",
    author: "Ananya Verma",
    role: "Head of Placements",
    readTime: "5 min read",
    title: "STEM OPT rejections: the mistakes that quietly end U.S. careers",
    excerpt:
      "Most STEM OPT denials trace back to a handful of avoidable filing mistakes. We've seen them all from the placement desk — here's the checklist that prevents them.",
    image: "/Images/photos/insight-visa.jpg",
    content: [
      {
        type: "p",
        text: "A STEM OPT denial rarely feels dramatic when it happens. A request for evidence arrives, a deadline is missed by a week, an employer's E-Verify status turns out to be lapsed — and suddenly a two-year runway becomes a sixty-day grace period. From the placement desk, the pattern is painfully consistent: most denials we see were preventable months earlier.",
      },
      {
        type: "h2",
        text: "The mistakes we see most",
      },
      {
        type: "ul",
        items: [
          "Filing late — the I-765 window opens 90 days before your OPT ends, and every week of delay eats your buffer for an RFE.",
          "An I-983 training plan written in one evening. Officers read these. Vague goals and copy-pasted duties are the single most common RFE trigger we see.",
          "Employer not enrolled in E-Verify — or enrolled under a different legal entity than the one on your paperwork.",
          "Duties that don't clearly connect to your STEM degree. 'Analyst' on the offer letter isn't enough; the plan has to draw the line explicitly.",
          "Address and SEVIS record mismatches — small clerical inconsistencies that snowball once a file gets human review.",
        ],
      },
      {
        type: "h2",
        text: "Why good candidates get caught",
      },
      {
        type: "p",
        text: "None of these mistakes correlate with talent. They correlate with doing a high-stakes legal filing for the first time, alone, while also working a full-time job. Most students get exactly one attempt at this — the people reviewing thousands of these files can spot a rushed one in seconds.",
      },
      {
        type: "quote",
        text: "The I-983 isn't paperwork about your job. It's the argument for why your job needs your degree. Write it like the argument it is.",
      },
      {
        type: "h2",
        text: "The prevention checklist",
      },
      {
        type: "ul",
        items: [
          "Start the I-983 with your manager 4–6 weeks before filing — it needs their signature and their honest input on duties.",
          "Verify the employer's E-Verify enrollment yourself, against the exact legal entity name on your offer.",
          "Map every listed duty to a course or skill from your degree, in writing, before your DSO sees the plan.",
          "File in the first two weeks of your window. The buffer isn't for you — it's for the RFE you hope never comes.",
          "Keep SEVIS, I-20, lease, and payroll addresses in sync for the entire period. Boring, and decisive.",
        ],
      },
      {
        type: "p",
        text: "If your extension window opens in the next six months, don't run this gauntlet unsupervised. We review filings alongside candidates and their DSOs every season — a one-hour review now is a lot cheaper than a sixty-day grace period later.",
      },
    ],
  },
];
