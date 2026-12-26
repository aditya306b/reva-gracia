// The three launch articles, word for word from "Reva Gracia: Launch Articles" (26 December 2026).
// To publish a new article, add an entry to the top of this list.

export type Block =
  | { t: "p"; v: string }
  | { t: "h2"; v: string }
  | { t: "ul"; v: string[] }
  | { t: "close"; v: string };

export type Article = {
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO date
  minutes: number;
  body: Block[];
};

export const articles: Article[] = [
  {
    slug: "why-customers-try-but-do-not-return",
    title: "Why customers try but do not return",
    summary: "A first trial shows curiosity. A return shows value. Where the gap opens, and how to close it.",
    date: "2026-12-26",
    minutes: 3,
    body: [
      { t: "p", v: "Many businesses celebrate the first transaction: a download, a sign-up, a first order. But a trial only tells you that your promise was interesting enough to test. It does not tell you that the product earned a place in the customer’s life." },
      { t: "h2", v: "The promise and the experience differ" },
      { t: "p", v: "Marketing sets an expectation. The first use either confirms it or breaks it. If an advertisement offers speed and the sign-up asks for eight fields and two verifications, the customer has learned something about you before receiving any benefit." },
      { t: "h2", v: "Value arrives too late" },
      { t: "p", v: "A new customer has little patience and no habit. If the useful part of your service appears only after setup, browsing and learning, many will leave before they reach it. Ask what the customer can gain in the first few minutes, and remove whatever stands in the way." },
      { t: "h2", v: "There is no reason to come back" },
      { t: "p", v: "Some products solve a problem once. Others depend on a rhythm: a match today, a reading tomorrow, a monthly statement. Know which one you are. If repeat use matters, give the customer a natural occasion to return, and make the reminder useful rather than noisy." },
      { t: "h2", v: "The wrong customer was acquired" },
      { t: "p", v: "Heavy discounts attract people who came for the discount. They are real customers on the acquisition report and absent from the repeat report. Compare repeat behaviour by channel and offer, not only cost per acquisition." },
      { t: "h2", v: "What to do this month" },
      {
        t: "ul",
        v: [
          "Group customers by the month they joined and track how many return after 7, 30 and 90 days, adjusting the intervals to your buying cycle.",
          "Speak to ten people who tried once and left. Ask what they expected and what happened.",
          "Define the one action that signals a customer has received value, then measure how many reach it.",
          "Fix the biggest point of drop-off before spending more on acquisition.",
        ],
      },
      { t: "close", v: "Growth that does not return has to be bought again every month." },
    ],
  },
  {
    slug: "what-builds-trust-in-a-digital-service",
    title: "What builds trust in a digital service",
    summary: "Trust is earned in small moments: the price, the payment, the problem and the exit.",
    date: "2026-12-26",
    minutes: 3,
    body: [
      { t: "p", v: "In a shop, a customer can see the goods and the person selling them. In a digital service, they see a screen. Every unclear line or unexpected charge carries more weight, because there is little else to judge by." },
      { t: "h2", v: "Say what it costs" },
      { t: "p", v: "State the price, the billing frequency and what happens after a free period, before asking for payment. A customer who feels surprised by a debit rarely reads your explanation. They remember the surprise." },
      { t: "h2", v: "Make payment predictable" },
      { t: "p", v: "Confirm every transaction at once. When a payment fails or money is debited without the service being delivered, say what happens next and by when. Silence at that moment does more damage than the failure." },
      { t: "h2", v: "Ask only for what you need" },
      { t: "p", v: "Each request for a contact list, location or document raises a question: why do they want this? Answer it where you ask, and drop requests you cannot justify." },
      { t: "h2", v: "Be reachable when something goes wrong" },
      { t: "p", v: "Automation handles routine questions well. A customer with a real problem needs a clear route to a person, a reference number and a response time that you keep." },
      { t: "h2", v: "Make leaving easy" },
      { t: "p", v: "Hidden cancellation may delay a departure, but it turns a quiet exit into a complaint. A customer who can leave cleanly is more willing to return." },
      { t: "h2", v: "A simple test" },
      { t: "p", v: "Take your own service as a first-time user. Subscribe, pay, raise a complaint and cancel. Note every point where you had to guess. Each one is a place where trust is at risk, and most can be fixed with plain language and a named owner." },
      { t: "close", v: "Brand campaigns can introduce you. Consistent conduct is what makes a customer willing to pay you again." },
    ],
  },
  {
    slug: "what-subscription-businesses-teach-about-retention",
    title: "What subscription businesses teach about retention",
    summary: "Retention is built long before the renewal date, and it applies well beyond subscriptions.",
    date: "2026-12-26",
    minutes: 3,
    body: [
      { t: "p", v: "A subscription business cannot rest on a single sale. The customer decides, again and again, whether to stay. That discipline is useful to any company that depends on repeat business, from a distributor to a clinic." },
      { t: "h2", v: "Renewal is decided by use" },
      { t: "p", v: "A customer who has not used the service is unlikely to defend the charge. Watch for falling usage early. It gives you time to help, while a cancellation request gives you very little." },
      { t: "h2", v: "The first cycle matters most" },
      { t: "p", v: "The opening weeks set the habit. Guide new customers to one useful result quickly, and check whether they reached it. Onboarding is part of the product, not a welcome message." },
      { t: "h2", v: "Not all churn is a decision" },
      { t: "p", v: "Some customers leave by choice. Others drop off because a payment failed, a card expired or a balance ran low. Measure the two separately. The first needs a better offer or experience; the second needs better billing and a timely, honest reminder." },
      { t: "h2", v: "Freshness needs a calendar" },
      { t: "p", v: "Content and services lose their pull when nothing changes. Plan around the occasions your customers already care about, such as a sporting fixture, a festival or a financial year end." },
      { t: "h2", v: "Discounts are not a retention plan" },
      { t: "p", v: "A lower price can hold a customer who finds the service too expensive. It does little for one who finds it irrelevant. Ask why they are leaving before choosing what to offer." },
      { t: "h2", v: "Questions for your next review" },
      {
        t: "ul",
        v: [
          "What share of customers who joined three months ago are still active?",
          "How much of our loss is voluntary and how much is billing failure?",
          "Which early behaviour is most common among those who stay?",
          "Who is accountable for retention, by name?",
        ],
      },
      { t: "close", v: "When acquisition and retention are reviewed together, a business can see whether it is growing or merely replacing the customers it lost." },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00+05:30`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
