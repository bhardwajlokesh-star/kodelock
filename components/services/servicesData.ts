import {
  Compass,
  FileText,
  GraduationCap,
  Target,
  MessagesSquare,
  Handshake,
} from "lucide-react";

export type Feature = {
  title: string;
  body: string;
};

export type Service = {
  id: string; // anchor + quick-jump target
  nav: string; // short label for the jump chips
  icon: typeof Compass;
  title: string;
  tagline: string;
  intro: string;
  features: Feature[];
  outcome: string; // the one-line promise shown on the accent strip
};

export const services: Service[] = [
  {
    id: "strategic-planning",
    nav: "Planning",
    icon: Compass,
    title: "Strategic career planning",
    tagline: "Every job hunt starts with the same question: what's next?",
    intro:
      "Most career advice is either generic or wishful. We build a plan the way a product team would — grounded in what you can already do, what the U.S. market is actually hiring for this quarter, and how much runway your visa timeline gives you. It's built for career switchers, early-career candidates, and anyone tired of vague encouragement.",
    features: [
      {
        title: "Skills and interest discovery",
        body: "A working session, not a form. We map what you've genuinely done, what you want to be doing in two years, and where those two things overlap — including the parts of your background you've been undervaluing.",
      },
      {
        title: "Market and role matching",
        body: "We match your profile against roles that are actually open and actually sponsor, from data engineering to AI-adjacent analyst work, using hiring signal we see across our employer network rather than job-board noise.",
      },
      {
        title: "A 30-60-90 day blueprint",
        body: "What to learn, what to build as proof, when to start applying, and what to expect at each stage. Specific enough to follow on a Monday morning.",
      },
    ],
    outcome: "You leave with a written plan and a date next to every step.",
  },
  {
    id: "resume-rebranding",
    nav: "Résumé",
    icon: FileText,
    title: "Résumé and profile rebranding",
    tagline: "Build a profile that speaks before you do.",
    intro:
      "Your résumé isn't a history sheet and your LinkedIn isn't a formality. Together they're the first handshake — with recruiters, with hiring managers, and with the filters in front of both. If they describe what you've already done rather than what you're aiming at, they're quietly costing you interviews.",
    features: [
      {
        title: "A résumé that converts",
        body: "Rebuilt around impact and measurable outcomes, in the language of the roles you want. ATS-safe as a baseline — but written to hold a human's attention for the six seconds that decide it.",
      },
      {
        title: "A LinkedIn recruiters can find",
        body: "Headline, summary and history rewritten around how recruiters actually search and skim, so you surface for the right queries and read as credible when you do.",
      },
      {
        title: "A digital footprint that agrees with itself",
        body: "GitHub, portfolio, writing — aligned with the story the résumé tells. Consistency is what turns a good application into a believable one.",
      },
    ],
    outcome: "One coherent story across every place a recruiter will look.",
  },
  {
    id: "mentorship",
    nav: "Mentorship",
    icon: GraduationCap,
    title: "Technical guidance and mentorship",
    tagline: "For candidates who'd rather not improvise the hard rounds.",
    intro:
      "Built for engineers, analysts, product and platform people who want structure instead of another playlist of tutorials. You get a curated path for your specific target role, a mentor who has sat on the other side of that interview table, and honest feedback while it's still cheap to act on.",
    features: [
      {
        title: "Role-based preparation paths",
        body: "System design, data structures, SQL, case studies, ML fundamentals — sequenced for the role you're targeting, so you stop losing weekends to deciding what to study next.",
      },
      {
        title: "1:1 mentor matching",
        body: "Matched deliberately by domain, role and seniority — someone who has recently hired or been hired for the job you're chasing, not a randomly assigned coach.",
      },
      {
        title: "Live mock rounds and feedback",
        body: "Real interview conditions, then a frank breakdown of your reasoning, structure and delivery — the gaps identified before a real panel finds them for you.",
      },
    ],
    outcome: "You walk into the technical round having already had it once.",
  },
  {
    id: "application-campaigns",
    nav: "Applications",
    icon: Target,
    title: "Curated application campaigns",
    tagline: "Applying at random is exhausting, and it's why it isn't working.",
    intro:
      "Volume is not a strategy. We run your search as a campaign instead: a shortlist of roles where your profile genuinely competes, a résumé tuned for each one, and a record of what went out and what came back — while you keep working or preparing.",
    features: [
      {
        title: "Targeted role hunting",
        body: "Roles filtered by fit, sponsorship history and how recently the team actually hired, using recruiter tooling and manual screening rather than a keyword alert.",
      },
      {
        title: "Application personalisation",
        body: "Each version tailored to the job description and the company's own language, with cover notes where they still matter and the tedious form fields handled.",
      },
      {
        title: "A progress tracker you can see",
        body: "What was applied for, when, what's pending, and what came back. No black box, and no wondering whether anything is happening this week.",
      },
    ],
    outcome: "Fewer applications, a far better response rate on them.",
  },
  {
    id: "interview-prep",
    nav: "Interviews",
    icon: MessagesSquare,
    title: "Interview preparation",
    tagline: "Interviews aren't knowledge tests. They're communication tests.",
    intro:
      "Most candidates who lose an offer didn't lack the skill — they lost the room. We train for the room: how to frame an answer, how to handle the question you didn't prepare for, and how to sound like the strongest honest version of yourself rather than a rehearsed one.",
    features: [
      {
        title: "Job description breakdown",
        body: "Before any mock, we work out what the team is actually screening for and where they're likely to probe, so preparation is aimed rather than general.",
      },
      {
        title: "Customised mock rounds",
        body: "Behavioural, technical, case or cross-functional — simulated as the real loop, with red flags called out in the moment rather than softened afterwards.",
      },
      {
        title: "Post-mock analysis",
        body: "What landed, what stalled, and the frameworks worth having ready — with a second pass later to confirm the fix actually held.",
      },
    ],
    outcome: "Composure on the day, because the day is no longer a first.",
  },
  {
    id: "offer-onboarding",
    nav: "Offer",
    icon: Handshake,
    title: "Offer finalisation and onboarding",
    tagline: "The offer isn't the finish line — it's the start of the negotiation.",
    intro:
      "Most candidates accept the first number because they don't know what's normal, and international candidates especially worry that asking will cost them the role. We help you read the offer properly, ask well, and start the job with the awkward parts already handled.",
    features: [
      {
        title: "Offer review and benchmarking",
        body: "Base, bonus, equity, sign-on and the benefits nobody reads — broken down and compared against what comparable roles are actually paying right now.",
      },
      {
        title: "Negotiation scripts and scenarios",
        body: "What to ask for, what to trade, and the exact wording for the difficult message — including how to negotiate without putting a sponsorship-track offer at risk.",
      },
      {
        title: "Onboarding support",
        body: "Paperwork, start-date logistics, and what to get right in the first month so you land as someone the team is glad they hired.",
      },
    ],
    outcome: "A better offer than the one you were about to accept.",
  },
];
