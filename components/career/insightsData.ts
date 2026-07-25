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
  topic: Topic;
  title: string;
  excerpt: string;
  image: string;
  content: ArticleBlock[];
};

/** Filter categories on the insights index. Order here is the order shown. */
export const TOPICS = [
  "Visa & Policy",
  "OPT Playbook",
  "Interviews",
  "Market & AI",
] as const;

export type Topic = (typeof TOPICS)[number];

// Newest first — the index page, the featured slot, the static routes and the
// metadata all read from this array, so adding an entry is all a new post needs.
export const posts: Post[] = [
  {
    slug: "f-1-duration-of-status-rule",
    date: "July 21, 2026",
    author: "Ananya Verma",
    role: "Head of Placements",
    readTime: "7 min read",
    topic: "Visa & Policy",
    title:
      "F-1 duration of status is ending: what a fixed admission period actually changes",
    excerpt:
      "The headlines said the U.S. ended Duration of Status for F-1 students. Here's what genuinely changed, what didn't, and the timeline decisions it moves earlier.",
    image: "/Images/insights/duration-of-status.svg",
    content: [
      {
        type: "p",
        text: "Every few months an immigration update goes viral, and the group chats fill with worst-case readings of it before anyone has read the rule itself. The latest one — the end of Duration of Status for F-1 students — is genuinely significant. It is also one of the most misread changes we've seen from the placement desk, and the misreading is doing more damage than the rule.",
      },
      {
        type: "h2",
        text: "What Duration of Status meant",
      },
      {
        type: "p",
        text: "Under Duration of Status, your permission to stay was tied to your student status rather than to a date. Stay enrolled, follow the rules, move through OPT or STEM OPT if eligible, and your stay remained valid. Your status set the clock, not the calendar. For long programmes and research degrees, that flexibility quietly removed a lot of paperwork.",
      },
      {
        type: "h2",
        text: "What replaces it",
      },
      {
        type: "p",
        text: "DHS has moved F-1 admissions to a fixed period of admission: a specific end date on your record instead of an open-ended stay. For most students that period is expected to run up to four years, and programmes that extend past it will need an Extension of Stay filed before the authorised period lapses. The stated aim is tighter monitoring; the practical effect for students is more filings and less room for a programme to run long.",
      },
      {
        type: "h2",
        text: "The four changes worth planning around",
      },
      {
        type: "ul",
        items: [
          "Your I-94 carries an end date. Extra time has to be requested before that date, not explained afterwards.",
          "The post-completion grace period drops from 60 days to 30. This is the change that gets the least attention and costs the most.",
          "Transfers and changes to your educational objective get more structured, with fewer informal paths through them.",
          "OPT and the 24-month STEM extension are unchanged. The rule governs how you're admitted, not whether you can work after graduating.",
        ],
      },
      {
        type: "p",
        text: "That third point deserves emphasis because it's where the panic concentrated. OPT has not been cancelled. Eligible students still apply for OPT and STEM OPT on the same basis as before.",
      },
      {
        type: "h2",
        text: "A 30-day grace period changes the maths",
      },
      {
        type: "p",
        text: "Halving the grace period doesn't sound dramatic until you map it against a real job search. Sixty days was enough to absorb one slow hiring process. Thirty is not. It means the search that used to start at graduation now has to be well underway before it — and it means a lapsed offer in month one is a materially harder problem than it was last year.",
      },
      {
        type: "quote",
        text: "Policy changes rarely decide who gets placed. Timelines do. The students who struggle are usually the ones who waited for clarity that was never going to arrive on their schedule.",
      },
      {
        type: "h2",
        text: "The mistake we see after every rule change",
      },
      {
        type: "p",
        text: "Every time the rules tighten, a group of strong candidates goes quiet. They stop applying, postpone interview prep, and wait for the situation to settle. Meanwhile the market keeps hiring — software, AI, data, cybersecurity, healthcare, cloud, and finance teams were all still making offers through the last three cycles. Employers hire the candidates who are ready that quarter, not the ones who were waiting for a better one.",
      },
      {
        type: "h2",
        text: "What to actually do this month",
      },
      {
        type: "ul",
        items: [
          "Write down your own dates: programme end, authorised admission end, OPT window, and the new 30-day grace period. Most students have never seen these on one page.",
          "If your programme could run past your admission period, ask your DSO about the Extension of Stay process now, not in your final term.",
          "Move your job search earlier by one full semester. Under a 30-day grace period, starting at graduation is starting late.",
          "Track the rule through your DSO and official sources rather than group chats — this one is still being litigated and interpreted.",
        ],
      },
      {
        type: "p",
        text: "Immigration policy will keep moving. A prepared profile survives all of it, and that's the part you control. If you want a second pair of eyes on your timeline before your window narrows, book a consultation with Kodelock Technologies — this is the conversation we have every day.",
      },
    ],
  },
  {
    slug: "mock-interview-before-us-client-interview",
    date: "July 17, 2026",
    author: "Vikram Chauhan",
    role: "Interview Prep Coach",
    readTime: "5 min read",
    topic: "Interviews",
    title: "Before your U.S. client interview, do this one thing first",
    excerpt:
      "Getting shortlisted proves your résumé works. Getting hired depends on a completely different skill — and most candidates test it for the first time in the interview that counts.",
    image: "/Images/insights/interview.svg",
    content: [
      {
        type: "p",
        text: "A shortlist email feels like the win. It isn't, quite. Being shortlisted means your résumé convinced a recruiter. Getting hired means convincing a client — and those are two different tests, assessed by two different people, on two different days. We watch strong candidates lose at the second one every week, and almost never because of what they know.",
      },
      {
        type: "h2",
        text: "Knowing the answer isn't explaining it",
      },
      {
        type: "p",
        text: "Most candidates prepare by revising. Very few prepare by explaining. A U.S. client isn't checking whether you memorised a definition — they're working out how you think, how you break down a problem, and whether you'll be understandable to the rest of their team on a Tuesday afternoon. For a software engineer, data analyst, business analyst, or cloud engineer, the ability to narrate your reasoning is doing as much work as the reasoning itself.",
      },
      {
        type: "h2",
        text: "Interviews have a pattern",
      },
      {
        type: "p",
        text: "Sit in on enough of them and the pattern stops being subtle. The candidates who convert offers aren't reliably the most technical people in the pipeline. They're the ones who structure an answer instead of wandering through it, tie their project back to something the business cared about, and stay composed when a question arrives that they didn't rehearse.",
      },
      {
        type: "h2",
        text: "The part you cannot practise alone",
      },
      {
        type: "p",
        text: "You can watch interview breakdowns, grind problems, and rehearse in front of a mirror. None of that will tell you that you're talking too fast, that you answered a question adjacent to the one asked, or that you just described your strongest project in a way that made it sound routine. Those are the failures that cost offers, and they're invisible from the inside.",
      },
      {
        type: "quote",
        text: "Nobody's first real interview should be the one that decides their year. Rehearse it while the stakes are still artificial.",
      },
      {
        type: "h2",
        text: "Why the stakes are higher on OPT",
      },
      {
        type: "p",
        text: "For an international candidate, an interview isn't just an interview. A converted client round can mean a full-time role, a sponsorship conversation later, and a timeline that stops feeling like a countdown. With fewer entry-level seats and more applicants per seat, walking in unrehearsed is a risk most students on a visa clock can't really afford.",
      },
      {
        type: "h2",
        text: "What a useful mock interview involves",
      },
      {
        type: "ul",
        items: [
          "A real interviewer who doesn't already like you, working from the actual job description.",
          "At least one question you haven't prepared for, so you practise composure rather than recall.",
          "Feedback on delivery — pace, structure, filler, and whether your best work landed as your best work.",
          "A second pass a week later. The first mock tells you what's broken; the second tells you whether you fixed it.",
        ],
      },
      {
        type: "p",
        text: "Athletes train before the match and speakers rehearse before the stage. The more familiar the room feels, the more naturally you'll talk in it. If you have a client round coming up, book a mock interview with Kodelock Technologies and find out what needs work while it's still cheap to learn.",
      },
    ],
  },
  {
    slug: "laid-off-on-opt",
    date: "July 16, 2026",
    author: "Sneha Kulkarni",
    role: "Career Coaching Lead",
    readTime: "6 min read",
    topic: "OPT Playbook",
    title: "Laid off on OPT? Protect the timeline before you touch the job boards",
    excerpt:
      "A layoff on OPT isn't only a lost paycheck — it starts a second clock. Here's the order of operations that keeps a setback from becoming a departure date.",
    image: "/Images/insights/rebound.svg",
    content: [
      {
        type: "p",
        text: "Being laid off is hard for anyone. Being laid off on F-1 OPT or STEM OPT is a different problem, because it doesn't only affect your income — it starts counting against your unemployment days, and it does it immediately. One meeting, and suddenly you're asking questions nobody prepared you for.",
      },
      {
        type: "h2",
        text: "First, count your days",
      },
      {
        type: "p",
        text: "Before you apply to anything, establish exactly where you stand: whether you're on OPT or STEM OPT, how many unemployment days you have left, what you're required to report and by when. Students make poor decisions after a layoff mostly because they're making them blind. An afternoon spent getting the timeline straight — with your DSO, in writing — will improve every decision that follows it.",
      },
      {
        type: "quote",
        text: "The question that helps isn't 'why did this happen to me'. It's 'what's the highest-value thing I can do with today'. One of those you can act on.",
      },
      {
        type: "h2",
        text: "Don't apply to everything",
      },
      {
        type: "p",
        text: "When the clock is loud, mass applying feels like progress. It rarely is. Five hundred generic applications produce a handful of automated rejections and a lot of exhausted evenings. The U.S. market rewards relevance over volume: fewer applications, each genuinely matched to your background, each tailored past the ATS filter, will out-perform the spray every time.",
      },
      {
        type: "h2",
        text: "Recruiters aren't judging the layoff",
      },
      {
        type: "p",
        text: "This is the fear we spend the most time talking candidates out of. Layoffs are common enough now that no serious recruiter reads one as a verdict on you. What they do read is what came next — whether the profile went quiet for four months or whether the person kept shipping. Update the résumé and LinkedIn while the details are fresh, and make the impact of your last role legible rather than modest.",
      },
      {
        type: "h2",
        text: "Where the next role actually comes from",
      },
      {
        type: "ul",
        items: [
          "Former colleagues and managers — the fastest referrals you will ever get, and the least used.",
          "University career services and alumni groups, which stay available to you after graduation more often than students assume.",
          "Recruiters who specifically place international candidates and already know how OPT authorisation works.",
          "Staffing partners with live mandates, where the role exists before it's ever posted publicly.",
        ],
      },
      {
        type: "p",
        text: "A large share of U.S. hiring never reaches a job board. One well-placed conversation genuinely does outperform a hundred applications, and after a layoff it's also the fastest route back into a pipeline.",
      },
      {
        type: "h2",
        text: "Keep shipping while you search",
      },
      {
        type: "p",
        text: "A search is not a pause. The skills employers are actively filtering for — cloud, data engineering, analytics, AI tooling, cybersecurity, SQL, Python — are all things you can visibly add during a gap. Recruiters notice candidates who kept building between roles, and it gives you something to talk about that isn't the layoff.",
      },
      {
        type: "h2",
        text: "The market is selective, not closed",
      },
      {
        type: "p",
        text: "It's easy to conclude from one layoff that hiring has stopped. It hasn't — it's got pickier. Teams are still hiring across AI, cloud, cybersecurity, data engineering, health tech, business analytics, and software, but they want demonstrable skill and business judgement rather than a credential. That's a harder market to enter casually and a very workable one to enter deliberately.",
      },
      {
        type: "p",
        text: "Your OPT clock is running, so the goal is to make every day of it count. If you'd rather not work out the regulations, the résumé, and the recruiter strategy alone, talk to Kodelock Technologies — we do this alongside candidates every season.",
      },
    ],
  },
  {
    slug: "first-30-days-of-opt",
    date: "July 9, 2026",
    author: "Rahul Saini",
    role: "Lead Technical Recruiter",
    readTime: "5 min read",
    topic: "OPT Playbook",
    title: "The first 30 days of OPT: what the students who get calls do differently",
    excerpt:
      "The first month rarely produces the job. It produces the habits that produce the job — and it's the clearest predictor we have of who gets interviews by month three.",
    image: "/Images/insights/calendar.svg",
    content: [
      {
        type: "p",
        text: "You wait years for this. The degree lands, the EAD arrives, the headline changes to Open to Work, and the real thing begins. What surprises most students is how much of the outcome is set in the first month — not because anyone gets hired in week two, but because the habits formed in those thirty days are the ones still running in month four.",
      },
      {
        type: "h2",
        text: "They treat the clock as real",
      },
      {
        type: "p",
        text: "The most expensive belief in an OPT job search is that there's plenty of time. Every day counts against a fixed window, and waiting for the right frame of mind to start applying turns into three lost weeks with remarkable ease. The candidates who do well aren't chasing the clock at the end; they got ahead of it at the start.",
      },
      {
        type: "h2",
        text: "They stop applying blindly",
      },
      {
        type: "p",
        text: "Three hundred identical applications isn't a strategy — it's frustration with a progress bar. Every application is a pitch to a specific team about a specific problem. The students getting calls tailor the résumé, get it through the ATS, and apply to roles that genuinely match what they can already do. Less guessing, more intent, far fewer applications.",
      },
      {
        type: "h2",
        text: "They make themselves findable",
      },
      {
        type: "p",
        text: "Your résumé isn't the only thing being read. LinkedIn, GitHub, a portfolio, certifications, and the projects you've actually shipped all tell your story before you speak to anyone. Month one isn't only about finding roles — it's about being easy to find when a recruiter is searching for someone exactly like you.",
      },
      {
        type: "quote",
        text: "By the time one candidate is wondering why the calls aren't coming, another is preparing for their third interview. The gap between them usually opened in month one.",
      },
      {
        type: "h2",
        text: "They learn how U.S. hiring actually works",
      },
      {
        type: "p",
        text: "Plenty of talented students struggle here — not from a skills gap, but because nobody taught them the mechanics. Referrals move faster than portals. Recruiter relationships compound. Staffing partners who understand F-1 timelines open doors that an online application never will. None of this is obvious from the outside, and all of it is learnable in a month.",
      },
      {
        type: "h2",
        text: "A workable first month",
      },
      {
        type: "ul",
        items: [
          "Week 1 — one strong base résumé, ATS-checked, plus a LinkedIn that says what you do rather than what you studied.",
          "Week 2 — a target list of 30–40 companies that hire your profile and have sponsored before. Quality of list beats size of list.",
          "Week 3 — outreach. Alumni, ex-colleagues, and recruiters in your field, with a specific ask rather than 'any openings?'.",
          "Week 4 — mock interview and one project cleaned up enough to defend line by line.",
        ],
      },
      {
        type: "p",
        text: "The first thirty days won't hand you a job, and they aren't supposed to. What they buy you is a head start, and in a market this selective a head start is most of the advantage. If you want that month structured with someone who places these roles for a living, talk to Kodelock Technologies.",
      },
    ],
  },
  {
    slug: "will-ai-replace-entry-level-tech-jobs",
    date: "June 30, 2026",
    author: "Lokesh Bhardwaj",
    role: "Founder & CEO",
    readTime: "6 min read",
    topic: "Market & AI",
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
    topic: "Visa & Policy",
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
  {
    slug: "h1b-100k-fee-struck-down",
    date: "June 11, 2026",
    author: "Arjun Mehta",
    role: "Employer Partnerships",
    readTime: "5 min read",
    topic: "Visa & Policy",
    title: "The $100,000 H-1B fee was struck down — what changes for sponsorship",
    excerpt:
      "A federal judge ruled the proposed six-figure H-1B fee unlawful. Here's what the decision actually said, and how employers we work with are reading it.",
    image: "/Images/insights/ruling.svg",
    content: [
      {
        type: "p",
        text: "For months the proposed $100,000 H-1B fee sat over every sponsorship conversation we had. Candidates asked whether companies would still hire them. Smaller employers asked whether they could still justify a filing. A federal court has now ruled the fee unlawful — which is real relief, and not quite the end of the story.",
      },
      {
        type: "h2",
        text: "Where the fee came from",
      },
      {
        type: "p",
        text: "In September 2025 the administration announced a $100,000 charge on new H-1B petitions, against traditional filing costs of a few thousand dollars. The stated goal was to discourage reliance on foreign labour and push companies toward domestic hiring. Critics argued it would land hardest on the institutions least able to absorb it — universities, hospitals, startups — rather than on the large filers it was aimed at.",
      },
      {
        type: "h2",
        text: "Why it mattered beyond the number",
      },
      {
        type: "p",
        text: "A six-figure charge doesn't just raise a cost; it changes who is willing to sponsor at all. From where we sit, the effect was visible before the fee ever took hold — roles quietly reclassified as no-sponsorship, and mid-size employers deciding the paperwork wasn't worth it. Given how large a share of H-1B holders are Indian professionals, the policy was watched extremely closely by students already in the pipeline.",
      },
      {
        type: "h2",
        text: "What the court decided",
      },
      {
        type: "p",
        text: "U.S. District Judge Leo Sorokin ruled the fee unlawful and invalidated it, finding that a charge of that size functions as a tax rather than a filing fee. Under U.S. law taxes are imposed by Congress, not by executive action, so the administration was held to have exceeded the authority Congress delegated. Federal agencies are barred from enforcing the fee, and petitions can be filed without it as things stand.",
      },
      {
        type: "quote",
        text: "The ruling restores predictability, which is the thing employers were really missing. Sponsorship decisions are made on forecasts, and nobody forecasts through a six-figure unknown.",
      },
      {
        type: "h2",
        text: "What it means for you",
      },
      {
        type: "ul",
        items: [
          "A major financial barrier to sponsoring skilled international hires is off the table for now.",
          "Employers planning next year's headcount can price sponsorship on normal filing costs again.",
          "The administration has signalled it may appeal, so this may move through higher courts before it settles.",
          "Nothing here changes eligibility, the cap, or the lottery — this was about cost, not access.",
        ],
      },
      {
        type: "h2",
        text: "The wider read",
      },
      {
        type: "p",
        text: "The useful lesson isn't about this fee. It's that the rules around skilled talent will keep moving while the demand for that talent stays fairly stable. Candidates who build genuinely valuable skills and keep their timelines tight tend to come through each cycle; candidates who pause every time a headline lands tend to lose a year to it. If you're weighing a sponsorship-track offer and want a read on the employer, that's a conversation worth having with Kodelock Technologies before you sign.",
      },
    ],
  },
  {
    slug: "multiple-jobs-on-opt",
    date: "June 9, 2026",
    author: "Divya Nair",
    role: "Résumé & Branding",
    readTime: "4 min read",
    topic: "OPT Playbook",
    title: "Can you work multiple jobs on OPT? Usually yes — and it can be the stronger play",
    excerpt:
      "The 'one perfect full-time offer' model doesn't match how the U.S. market actually hires. Two relevant roles often build a better profile than one long gap.",
    image: "/Images/insights/tracks.svg",
    content: [
      {
        type: "p",
        text: "One of the first things students hear after graduation is that they need a single, perfect, full-time job before the OPT clock runs out. The market rarely cooperates with that plan. Plenty of candidates start with a contract role, a part-time position, or two projects at once while they keep searching — and under OPT, multiple jobs are generally permitted provided the work relates to your field of study.",
      },
      {
        type: "h2",
        text: "The goal is relevant experience, not employment",
      },
      {
        type: "p",
        text: "OPT exists to let you apply your education in a real working environment. If you're doing analytics for one company and building reporting dashboards for a startup, and both connect to your degree, you're not treading water — you're accumulating evidence. In a selective market, evidence is the thing recruiters are short of.",
      },
      {
        type: "h2",
        text: "Why candidates choose this route",
      },
      {
        type: "p",
        text: "U.S. hiring processes take weeks and often months. Rather than wait in place for the ideal offer, many candidates take relevant work in the meantime. It matters because of what recruiters actually ask. They rarely ask whether you were employed. They ask what you built, what you fixed, and what changed because you were there.",
      },
      {
        type: "quote",
        text: "Two relevant roles tell a better story than one clean gap. Nobody has ever been impressed by an empty six months spent waiting for the right title.",
      },
      {
        type: "h2",
        text: "The part that gets people into trouble",
      },
      {
        type: "p",
        text: "Being allowed to work multiple jobs doesn't mean every job qualifies. The work has to connect to your degree programme, and your reporting and records need to be accurate for each employer — including start dates, hours, and how the role relates to your field. This is the detail that turns a good strategy into a compliance problem, and it's worth confirming with your DSO rather than a group chat.",
      },
      {
        type: "h2",
        text: "Before you take the second role, ask",
      },
      {
        type: "ul",
        items: [
          "Does this genuinely connect to my degree, in language I could defend in writing?",
          "Is the employer set up correctly for my authorisation, and have I reported it properly?",
          "Will this make my profile stronger in six months, or just busier now?",
          "Does it leave me enough time to keep interviewing for the role I actually want?",
        ],
      },
      {
        type: "p",
        text: "That last question is the one candidates skip. OPT isn't only a countdown — it's a window to build experience employers value. A couple of smart steps sideways often reach the destination faster than waiting for one straight line. If you want help judging whether a contract role strengthens your profile or just fills it, that's what we're here for.",
      },
    ],
  },
  {
    slug: "stem-opt-rules-2026",
    date: "June 3, 2026",
    author: "Ishita Rao",
    role: "Operations & HR",
    readTime: "6 min read",
    topic: "Visa & Policy",
    title: "STEM OPT in 2026: the rules worth knowing before you need them",
    excerpt:
      "STEM OPT is the strongest structural advantage most international graduates have. Most candidates only read the rules once they're already against a deadline.",
    image: "/Images/insights/shield.svg",
    content: [
      {
        type: "p",
        text: "Graduating with a STEM degree feels like the finish line. It's closer to a starting gun. The STEM OPT extension gives eligible students up to 36 months of work authorisation — 12 months of OPT plus a 24-month extension — and it's the single biggest structural advantage most international graduates have. It's also the thing most candidates first read about properly when a deadline is already close.",
      },
      {
        type: "h2",
        text: "Employers see it differently than you do",
      },
      {
        type: "p",
        text: "Students tend to read STEM OPT as two extra years to find something. Employers read it as three years of a skilled hire before an H-1B decision has to be made. That makes STEM-eligible graduates considerably more attractive than most candidates realise — but only when they know to say it out loud. The advantage isn't having STEM OPT; it's being able to explain what it means for the hiring manager's risk.",
      },
      {
        type: "h2",
        text: "Not every degree qualifies",
      },
      {
        type: "p",
        text: "Your degree has to appear on the official STEM Designated Degree Program List — computer science, data science, information technology, engineering, mathematics and analytics fields typically do. Check your specific CIP code rather than assuming from the course title, because the title and the code don't always agree. Knowing this before you enrol, or at least before your final year, changes what you can plan.",
      },
      {
        type: "h2",
        text: "Your employer has to qualify too",
      },
      {
        type: "p",
        text: "A common and expensive misconception is that any company can employ you on STEM OPT. To do so, the employer must be enrolled in E-Verify. This is often the real reason a promising process goes quiet after the paperwork conversation — not your profile, but the employer's eligibility. It's a reasonable thing to establish early rather than in week six of a process.",
      },
      {
        type: "quote",
        text: "Sometimes the rejection isn't about you at all. It's an employer discovering they aren't set up to hire you — which is a question you can ask on the first call.",
      },
      {
        type: "h2",
        text: "The unemployment rules don't go away",
      },
      {
        type: "p",
        text: "STEM OPT doesn't dissolve the timeline pressure. Limits on unemployment days still apply, along with reporting obligations and validation requirements through the extension period. Waiting until the final months to start searching remains one of the biggest avoidable risks in this whole process, and it's the one we see repeated most.",
      },
      {
        type: "h2",
        text: "The bar has moved",
      },
      {
        type: "ul",
        items: [
          "Practical skills that show up in something you've actually built and can walk through.",
          "Internship or project experience with a result attached, not just a technology list.",
          "A portfolio a recruiter can open in thirty seconds and understand.",
          "Communication clear enough to explain your work to someone outside your field.",
        ],
      },
      {
        type: "p",
        text: "A few years ago a STEM degree was often enough to attract recruiter attention on its own. Today the degree opens the door and the evidence gets you hired. Treat STEM OPT as a strategy to run early rather than a safety net to fall into, and it becomes what it should be — a genuine three-year advantage. If you want to map yours against your graduation date, book time with Kodelock Technologies.",
      },
    ],
  },
  {
    slug: "opt-clock-running-no-job-yet",
    date: "June 1, 2026",
    author: "Sneha Kulkarni",
    role: "Career Coaching Lead",
    readTime: "5 min read",
    topic: "OPT Playbook",
    title: "When the OPT clock keeps running and the job still hasn't come",
    excerpt:
      "The part of the international student experience nobody posts about. If you're months in with nothing to show, this is what the pattern usually means — and doesn't.",
    image: "/Images/insights/hourglass.svg",
    content: [
      {
        type: "p",
        text: "OPT arrives as the reward: a chance to work, to build something, to turn years of tuition and distance into a career. Underneath that there's a second feeling most students don't say out loud — the fear of running out of time. Because OPT isn't only a work opportunity. It's a countdown, and it starts whether or not you're ready.",
      },
      {
        type: "h2",
        text: "The pressure nobody prepares you for",
      },
      {
        type: "p",
        text: "At the start the maths looks fine. Three months feels like plenty. Then applications go into silence, recruiters don't reply, processes that were supposed to take two weeks take six, and the weeks move faster than they should. At some point the question stops being when will I get a job and becomes what happens if I don't — which is a much heavier thing to carry around.",
      },
      {
        type: "h2",
        text: "It stops being only about work",
      },
      {
        type: "p",
        text: "When the offer doesn't come, the pressure leaks into everything else. Was the degree worth it. Did I pick the wrong field. Am I already behind. Meanwhile rent continues, family expectations continue, and classmates keep posting offer announcements you have to be happy about. That combination is genuinely hard, and it's worth naming rather than treating as a personal failing.",
      },
      {
        type: "quote",
        text: "A slow search is usually evidence about the market, not about you. Those two things feel identical from the inside and are not remotely the same.",
      },
      {
        type: "h2",
        text: "What the silence usually means",
      },
      {
        type: "p",
        text: "The entry-level market has become slower and more selective, particularly for international candidates. Teams want tightly aligned profiles. A large share of roles move through referrals before they're ever posted. And some employers hesitate simply because they don't understand OPT authorisation well enough to feel safe. None of that is a judgement on your ability — it's a system you were never taught to navigate, being navigated for the first time.",
      },
      {
        type: "h2",
        text: "What tends to break the pattern",
      },
      {
        type: "ul",
        items: [
          "Narrowing the target rather than widening it — a specific role in a specific industry beats being open to anything.",
          "Getting a real critique of your résumé and interviews from someone with no reason to be kind about them.",
          "Moving from portals to people, because referrals convert at a different rate entirely.",
          "Protecting a fixed number of hours a week for skills, so the search compounds instead of just repeating.",
        ],
      },
      {
        type: "h2",
        text: "The part worth remembering",
      },
      {
        type: "p",
        text: "Not landing something immediately during OPT feels intensely personal. For a lot of the candidates we place, this stretch is where they actually learned how the U.S. market works — how to position, how to talk about their work, how to move deliberately rather than just quickly. Careers don't always begin with certainty. Plenty begin with a difficult few months and a strategy that got sharper each week.",
      },
      {
        type: "p",
        text: "If you're in that stretch right now, you don't have to work it out alone. Kodelock Technologies helps candidates restructure a stalled search — positioning, interviews, and introductions to employers who already hire on OPT. Direction beats desperation, and the clock respects neither.",
      },
    ],
  },
];
