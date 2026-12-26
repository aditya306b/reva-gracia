// Page copy in English. Wording comes from the Reva Gracia Website Requirements Brief and the
// Brand Book v1.0 (Dec 2026). To add Hindi later, copy this file to hi.ts with the same shape
// and serve it from a /hi route segment; components read copy only through these objects.

export const home = {
  hero: {
    title: "Win customers. Keep them. Grow with discipline.",
    sub: "Research-backed, operator-tested growth advice for founder and family-led businesses.",
    cta: "Book a 30-minute conversation",
    secondary: "See what we do",
  },
  problems: {
    title: "Does this sound familiar?",
    items: [
      "Customers try you once and do not return.",
      "Sales are growing, but profit is not.",
      "Every decision still comes to you.",
    ],
  },
  framework: {
    eyebrow: "Our framework",
    title: "How we look at growth",
    intro: "Growth is a loop, not a funnel. Each stage feeds the next, and the loop only holds if every stage works.",
    steps: [
      { key: "Adopt", text: "Help the right customers choose you." },
      { key: "Use", text: "Make the first experience easy and trustworthy." },
      { key: "Stay", text: "Bring customers back." },
      { key: "Refer", text: "Turn satisfied customers into advocates." },
    ],
  },
  services: { eyebrow: "What we do", title: "Start with a clear diagnosis. Then get the help you need to act on it.", more: "All services" },
  why: {
    title: "Why Reva Gracia",
    items: [
      { title: "Senior attention.", text: "A named senior adviser works on your business, from the first conversation onwards." },
      { title: "Practical advice.", text: "Plain priorities you can act on, with owners and numbers, not a thick report." },
      { title: "We stay through execution.", text: "Every plan has a review date, and we come back for it." },
    ],
  },
  founder: { eyebrow: "The founder", link: "About Reva Gracia and our approach" },
  closing: { title: "Where do you want your business to be in three years?", cta: "Let’s talk" },
};

export type Service = {
  id: string;
  name: string;
  copy: string;
  duration: string;
  deliverables?: string[];
  prominent: boolean;
};

export const services: Service[] = [
  {
    id: "growth-diagnostic",
    name: "Growth Diagnostic",
    copy: "Find where you lose customers and which opportunities deserve your attention. You receive a scorecard, priorities and a 90-day plan.",
    duration: "4 weeks",
    deliverables: ["A scorecard", "Priorities", "A 90-day plan"],
    prominent: true,
  },
  {
    id: "fractional-cmo",
    name: "Fractional CMO",
    copy: "Senior marketing leadership without a full-time hire: strategy, team direction and measurable reviews.",
    duration: "6–12 months",
    prominent: true,
  },
  {
    id: "retention-and-loyalty",
    name: "Retention and Loyalty Programme",
    copy: "Design, launch and measure ways to bring customers back.",
    duration: "Based on scope",
    prominent: true,
  },
  {
    id: "business-reviews-and-kpis",
    name: "Business Reviews and KPIs",
    copy: "Agree the numbers that matter, assign owners and review progress regularly.",
    duration: "Ongoing",
    prominent: false,
  },
  {
    id: "founder-mentoring",
    name: "Founder Mentoring",
    copy: "A thinking partner for founders and next-generation leaders, offered within our engagements.",
    duration: "Ongoing",
    prominent: false,
  },
];

export const servicesPage = {
  title: "What We Do",
  intro: "Start with a clear diagnosis. Then get the help you need to act on it.",
  core: "Core services",
  supporting: "Supporting services",
  supportingNote: "Offered alongside our core engagements.",
  durationLabel: "Typical duration",
  feesNote: "Every engagement starts with a conversation about what you need. We agree scope and fees in writing before work begins.",
  process: {
    title: "How an engagement runs",
    steps: [
      { key: "Diagnose", text: "Find where customers are lost and which opportunities matter most." },
      { key: "Design", text: "Agree the priorities, the owners and a plan with dates." },
      { key: "Deliver", text: "Act on the plan with your team, not just hand it over." },
      { key: "Review", text: "Check the numbers on a fixed rhythm and adjust." },
    ],
  },
};

export const clientsPage = {
  title: "Who We Serve",
  intro: "We work with businesses that have outgrown informal ways of working, and with the people who lead them.",
  segments: [
    { id: "family", title: "Family businesses", text: "Bring structure to growth while respecting the relationships that built the company." },
    { id: "founder", title: "Founder-led businesses", text: "Move beyond growth that depends on one person." },
    { id: "digital", title: "Digital and subscription businesses", text: "Turn sign-ups into regular, paying customers." },
    { id: "consumer", title: "Consumer, education and healthcare businesses", text: "Improve experience, repeat business and referrals." },
  ],
  people: {
    title: "The people we work with",
    items: [
      "Founders and owners of family businesses",
      "Next-generation family members joining the business",
      "Leaders of fintech, consumer, education, healthcare and subscription businesses",
    ],
  },
  where: {
    title: "Where we work",
    text: "We start in Bhopal and Indore, and work with businesses across India.",
  },
  recognise: "If any of these sound familiar, a 30-minute conversation is a good place to start.",
};

export const aboutPage = {
  title: "About",
  belief: { eyebrow: "Our belief", text: "Good businesses should not stall because they have outgrown informal ways of working." },
  founderBio: [
    "Dr. Himanshu Agrawal holds an MBA and a PhD, with doctoral research on consumer adoption of digital payments.",
    "Dr. Himanshu’s experience spans telecom, digital content, music, financial services and consulting. At OnMobile Global, Dr. Himanshu spent over a decade on the Airtel account, building subscription services and managing them from customer acquisition to retention.",
    "Dr. Himanshu later led Believe Music’s business in Pakistan, Afghanistan and Nepal, and has advised startups on business plans and various financial models.",
  ],
  founderShort:
    "MBA and PhD, with doctoral research on consumer adoption of digital payments. Over a decade building and running subscription services on the Airtel account at OnMobile Global, from acquisition to retention.",
  name: {
    title: "Why the name",
    items: [
      { term: "Reva", text: "A name of the Narmada river: constant movement that nourishes what it touches." },
      { term: "Gracia", text: "Grace: the poise to grow without losing character." },
      { term: "The symbol", text: "An infinity loop flowing like a river. The navy loop is governance, the gold loop is growth, a little larger. The crossing is where family and professional management meet." },
    ],
  },
  purpose: [
    { term: "Purpose", text: "Help Indian enterprises grow and endure across generations." },
    { term: "Vision", text: "To be the most trusted growth counsel to founder-led and family businesses." },
    { term: "Mission", text: "Turn ambition into measurable priorities, and review them until they become results." },
  ],
  values: {
    title: "What we hold to",
    items: [
      { term: "Candour", text: "Say what the numbers say." },
      { term: "Discretion", text: "Family matters stay private." },
      { term: "Stewardship", text: "Build for the next generation." },
      { term: "Follow-through", text: "Every plan has a review date." },
    ],
  },
};

export const contactPage = {
  title: "Let’s talk about your next stage of growth.",
  intro: "Tell us a little about your business. We will suggest a time for a 30-minute conversation.",
  challenges: ["Winning customers", "Keeping customers", "Profitability", "Team and processes", "Other"],
  success: "Thank you. We will reply within two working days.",
  other: "Prefer to reach us directly?",
};
