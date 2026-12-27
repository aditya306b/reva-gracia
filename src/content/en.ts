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
  services: {
    eyebrow: "What we do",
    title: "Start with a clear diagnosis. Then get the help you need to act on it.",
    lead: "Reva Gracia is a growth consulting firm for founder-led and family businesses, starting in Bhopal and Indore and working with businesses across India. We begin with a Growth Diagnostic, then help you act on it as your Fractional CMO or through a Retention and Loyalty Programme.",
    more: "All services",
  },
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
  lead: "Growth consulting for founder-led and family businesses in Bhopal, Indore and across India: a Growth Diagnostic, Fractional CMO leadership and Retention and Loyalty programmes, supported by business reviews and founder mentoring.",
  faqLink: "Common questions about our services",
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
  lead: "Family business consulting, founder-led growth and customer retention advice, from Bhopal and Indore to businesses across India.",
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

// Questions and answers for /faq (also published as FAQPage structured data and in llms-full.txt).
// Every answer comes from the brief or the Brand Book: answer first, detail after. No fees, no promises.
export type Faq = { id: string; q: string; a: string; more: string[]; link?: { href: string; label: string } };

export const faqPage = {
  eyebrow: "Questions",
  title: "Questions founders ask us",
  intro: "Short, direct answers about Reva Gracia, our services and how we work.",
  items: [
    {
      id: "what-does-reva-gracia-do",
      q: "What does Reva Gracia do?",
      a: "Reva Gracia is a growth consulting firm that helps founder and family-led businesses win customers, keep them and grow with discipline.",
      more: [
        "Our core services are a Growth Diagnostic, Fractional CMO leadership and Retention and Loyalty programmes. We also run business reviews and KPIs, and offer founder mentoring within our engagements.",
        "Every engagement follows four steps: Diagnose, Design, Deliver and Review. A named senior adviser works on your business from the first conversation, and we stay through execution: every plan has a review date.",
      ],
      link: { href: "/services", label: "What we do" },
    },
    {
      id: "who-do-you-work-with",
      q: "Who do you work with?",
      a: "Founder-led and family businesses, including SMEs and MSMEs, that have outgrown informal ways of working.",
      more: [
        "That includes family businesses, founder-led businesses, digital and subscription businesses, and consumer, education and healthcare businesses.",
        "We work with founders and owners of family businesses, next-generation family members joining the business, and leaders of fintech, consumer, education, healthcare and subscription businesses.",
      ],
      link: { href: "/clients", label: "Who we serve" },
    },
    {
      id: "where-do-you-work",
      q: "Do you work only in Bhopal and Indore?",
      a: "No. We start in Bhopal and Indore, in Madhya Pradesh, and work with businesses across India.",
      more: ["A first 30-minute conversation is enough to see whether we are a good fit, wherever your business is based."],
    },
    {
      id: "what-is-a-growth-diagnostic",
      q: "What is a Growth Diagnostic?",
      a: "A Growth Diagnostic is a four-week engagement that finds where you lose customers and which opportunities deserve your attention.",
      more: [
        "You receive a scorecard, a clear set of priorities and a 90-day plan.",
        "It is the Diagnose step of how we work: Diagnose, Design, Deliver and Review.",
      ],
      link: { href: "/services#growth-diagnostic", label: "About the Growth Diagnostic" },
    },
    {
      id: "what-is-a-fractional-cmo",
      q: "What is a fractional CMO?",
      a: "A fractional CMO is a senior marketing leader who works with your business part-time, so you get senior marketing leadership without a full-time hire.",
      more: [
        "As your Fractional CMO, Reva Gracia provides strategy, team direction and measurable reviews. A typical engagement runs for 6 to 12 months.",
      ],
      link: { href: "/services#fractional-cmo", label: "About Fractional CMO" },
    },
    {
      id: "what-is-a-retention-programme",
      q: "What is a Retention and Loyalty Programme?",
      a: "It is an engagement in which we design, launch and measure ways to bring your customers back.",
      more: [
        "Its length depends on the scope. Our articles explain why customers try but do not return, and what subscription businesses teach about retention.",
      ],
      link: { href: "/insights", label: "Read our insights" },
    },
    {
      id: "how-much-does-it-cost",
      q: "How much does it cost?",
      a: "Fees depend on the scope of the work, so we do not publish a price list.",
      more: ["Every engagement starts with a conversation about what you need. We agree scope and fees in writing before work begins."],
    },
    {
      id: "do-you-guarantee-results",
      q: "Do you guarantee growth?",
      a: "No. We do not promise guaranteed growth or guaranteed returns.",
      more: [
        "What we commit to is candour and follow-through: clear priorities with owners and numbers, and regular reviews of those numbers until they become results.",
        "Discretion is one of our values: family matters stay private, and we publish client results only with the client’s permission.",
      ],
    },
    {
      id: "who-is-the-founder",
      q: "Who founded Reva Gracia?",
      a: "Reva Gracia was founded by Dr. Himanshu Agrawal, who holds an MBA and a PhD, with doctoral research on consumer adoption of digital payments.",
      more: [
        "Dr. Himanshu spent over a decade at OnMobile Global on the Airtel account, building subscription services and managing them from customer acquisition to retention, later led Believe Music’s business in Pakistan, Afghanistan and Nepal, and has advised startups on business plans and various financial models.",
      ],
      link: { href: "/about", label: "About the founder" },
    },
    {
      id: "how-do-i-start",
      q: "How do I get started?",
      a: "Book a 30-minute conversation through the contact form or on WhatsApp.",
      more: ["Tell us a little about your business and your main challenge. We will reply within two working days and suggest a time."],
      link: { href: "/contact", label: "Book a conversation" },
    },
  ] satisfies Faq[],
};
