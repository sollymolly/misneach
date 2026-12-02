// Placeholder content. Swap for a CMS or database later.

export type ResourceCategory =
  | "Fundraising"
  | "Hiring"
  | "Go-to-market"
  | "Legal & Finance"
  | "Product"
  | "Founder Wellbeing";

export type ResourceFormat = "Guide" | "Template" | "Playbook" | "Essay";

export type Resource = {
  slug: string;
  title: string;
  summary: string;
  category: ResourceCategory;
  format: ResourceFormat;
  readTime: string;
  author: string;
  date: string;
  featured?: boolean;
};

export const categories: ResourceCategory[] = [
  "Fundraising",
  "Hiring",
  "Go-to-market",
  "Legal & Finance",
  "Product",
  "Founder Wellbeing",
];

export const resources: Resource[] = [
  {
    slug: "seed-round-field-guide",
    title: "The seed round field guide",
    summary:
      "How to size your raise, build a target list, and run a tight two-week process without losing focus on the business.",
    category: "Fundraising",
    format: "Guide",
    readTime: "18 min",
    author: "Aoife Brennan",
    date: "Nov 2026",
    featured: true,
  },
  {
    slug: "first-ten-hires",
    title: "Your first ten hires",
    summary:
      "Who to hire, in what order, and the interview loops that help you find people who thrive in ambiguity.",
    category: "Hiring",
    format: "Playbook",
    readTime: "12 min",
    author: "Daniel Okafor",
    date: "Oct 2026",
    featured: true,
  },
  {
    slug: "founder-led-sales",
    title: "Founder-led sales, without the script",
    summary:
      "Running discovery calls, writing honest follow-ups, and knowing when you're ready to hire your first seller.",
    category: "Go-to-market",
    format: "Playbook",
    readTime: "15 min",
    author: "Maya Lindqvist",
    date: "Oct 2026",
    featured: true,
  },
  {
    slug: "safe-vs-priced-round",
    title: "SAFE or priced round? A plain-English comparison",
    summary:
      "The trade-offs on dilution, control, and speed, with a worked cap table you can copy.",
    category: "Legal & Finance",
    format: "Guide",
    readTime: "10 min",
    author: "Aoife Brennan",
    date: "Sep 2026",
  },
  {
    slug: "investor-update-template",
    title: "Monthly investor update template",
    summary:
      "The format our best founders use: metrics, wins, lowlights, and specific asks that investors can act on.",
    category: "Fundraising",
    format: "Template",
    readTime: "4 min",
    author: "Misneach Platform",
    date: "Sep 2026",
  },
  {
    slug: "offer-letter-and-equity",
    title: "Offer letters and early equity grants",
    summary:
      "Benchmarks for early-stage option grants, vesting, and how to explain equity to candidates clearly.",
    category: "Hiring",
    format: "Template",
    readTime: "8 min",
    author: "Daniel Okafor",
    date: "Aug 2026",
  },
  {
    slug: "pricing-your-first-product",
    title: "Pricing your first product",
    summary:
      "Start higher than you think, anchor on value, and run pricing conversations as discovery.",
    category: "Product",
    format: "Essay",
    readTime: "9 min",
    author: "Maya Lindqvist",
    date: "Aug 2026",
  },
  {
    slug: "board-meeting-playbook",
    title: "Running your first board meeting",
    summary:
      "A pre-read structure, an agenda that leaves room for real discussion, and what to do afterwards.",
    category: "Legal & Finance",
    format: "Playbook",
    readTime: "11 min",
    author: "Seán Gallagher",
    date: "Jul 2026",
  },
  {
    slug: "the-long-middle",
    title: "The long middle",
    summary:
      "On pacing yourself through the years between first customer and real traction, from founders who made it.",
    category: "Founder Wellbeing",
    format: "Essay",
    readTime: "7 min",
    author: "Seán Gallagher",
    date: "Jul 2026",
  },
];

export type PortfolioCompany = {
  name: string;
  tagline: string;
  sector: string;
  stage: "Pre-seed" | "Seed" | "Series A" | "Series B+";
  year: number;
  location: string;
};

export const portfolio: PortfolioCompany[] = [
  { name: "Tidewater", tagline: "Grid-scale storage forecasting", sector: "Climate", stage: "Series A", year: 2023, location: "Dublin" },
  { name: "Ledgerly", tagline: "Close the books in a day", sector: "Fintech", stage: "Seed", year: 2024, location: "London" },
  { name: "Brightpath", tagline: "Care coordination for clinics", sector: "Health", stage: "Series B+", year: 2021, location: "Boston" },
  { name: "Foundry OS", tagline: "Operating system for small factories", sector: "Industrial", stage: "Seed", year: 2025, location: "Cork" },
  { name: "Northwind AI", tagline: "Agents for customer support", sector: "AI", stage: "Series A", year: 2024, location: "San Francisco" },
  { name: "Harrow", tagline: "Soil data for regenerative farms", sector: "Climate", stage: "Pre-seed", year: 2026, location: "Galway" },
  { name: "Quillwork", tagline: "Contracts that write themselves", sector: "Legal tech", stage: "Seed", year: 2025, location: "Berlin" },
  { name: "Halcyon", tagline: "Sleep therapy, clinically proven", sector: "Health", stage: "Series A", year: 2023, location: "Amsterdam" },
];

export type TeamMember = {
  name: string;
  role: string;
  focus: string;
  bio: string;
  initials: string;
};

export const team: TeamMember[] = [
  {
    name: "Aoife Brennan",
    role: "General Partner",
    focus: "Fintech, Infrastructure",
    bio: "Two-time founder. Previously built and sold a payments company. Leads our fundraising curriculum.",
    initials: "AB",
  },
  {
    name: "Daniel Okafor",
    role: "Partner",
    focus: "AI, Developer tools",
    bio: "Former VP Engineering. Spends most of his time helping founders hire their first engineering team.",
    initials: "DO",
  },
  {
    name: "Maya Lindqvist",
    role: "Partner",
    focus: "B2B SaaS, Go-to-market",
    bio: "Ran sales at three startups from zero to $20M ARR. Hosts our monthly GTM office hours.",
    initials: "ML",
  },
  {
    name: "Seán Gallagher",
    role: "Founder Success",
    focus: "Climate, Health",
    bio: "Connects founders with operators, advisors, and each other. Runs the Misneach founder community.",
    initials: "SG",
  },
];

export type EventItem = {
  title: string;
  date: string;
  day: string;
  month: string;
  time: string;
  location: string;
  type: "Workshop" | "Dinner" | "Office Hours" | "Talk";
  description: string;
};

export const events: EventItem[] = [
  {
    title: "Fundraising clinic: building your target list",
    date: "2026-12-08",
    day: "08",
    month: "Dec",
    time: "16:00 – 17:30 GMT",
    location: "Online",
    type: "Workshop",
    description: "A hands-on session with Aoife on mapping, prioritising, and warming up the right investors.",
  },
  {
    title: "Founder dinner: the first year",
    date: "2026-12-12",
    day: "12",
    month: "Dec",
    time: "19:00 GMT",
    location: "Dublin",
    type: "Dinner",
    description: "An off-the-record dinner for first-time founders in their first year of building.",
  },
  {
    title: "GTM office hours with Maya",
    date: "2026-12-17",
    day: "17",
    month: "Dec",
    time: "10:00 – 12:00 GMT",
    location: "Online",
    type: "Office Hours",
    description: "Bring your pipeline, your pitch, or your pricing page. 20-minute slots.",
  },
  {
    title: "Hiring your first engineers",
    date: "2027-01-14",
    day: "14",
    month: "Jan",
    time: "17:00 – 18:00 GMT",
    location: "London",
    type: "Talk",
    description: "Daniel and two portfolio CTOs on sourcing, interviewing, and closing early engineers.",
  },
];

export const officeHours = [
  {
    partner: "Aoife Brennan",
    initials: "AB",
    topic: "Fundraising strategy & pitch review",
    cadence: "Every Tuesday",
    slots: "20-min slots",
  },
  {
    partner: "Daniel Okafor",
    initials: "DO",
    topic: "Engineering hiring & technical architecture",
    cadence: "Every other Thursday",
    slots: "30-min slots",
  },
  {
    partner: "Maya Lindqvist",
    initials: "ML",
    topic: "Sales, pricing & go-to-market",
    cadence: "Every Wednesday",
    slots: "20-min slots",
  },
];
