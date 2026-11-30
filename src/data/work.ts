export const workFilters = [
  "All",
  "Platform",
  "E-commerce",
  "Campaign",
  "Lead gen",
] as const;

export type WorkFilterLabel = (typeof workFilters)[number];

export interface CaseStudy {
  client: string;
  category: Exclude<WorkFilterLabel, "All">;
  summary: string;
  stat1: string;
  stat1label: string;
  stat2: string;
  stat2label: string;
  logo?: string; // filename under public/images/clients/, when available
}

// Placeholder copy/stats from the design handoff — replace with real
// case-study content from the client.
export const caseStudies: CaseStudy[] = [
  {
    client: "VetsBrands",
    logo: "vetsbrands.png",
    category: "Platform",
    summary:
      "Custom web platform and brand refresh for a national veterinary distributor.",
    stat1: "2.5×",
    stat1label: "Lead volume",
    stat2: "6wk",
    stat2label: "To launch",
  },
  {
    client: "beautific",
    logo: "beautific.png",
    category: "E-commerce",
    summary:
      "E-commerce build plus always-on social and PPC for a growing beauty brand.",
    stat1: "3.2×",
    stat1label: "Online revenue",
    stat2: "18mo",
    stat2label: "Partnership",
  },
  {
    client: "Focal Shipping",
    logo: "focal.png",
    category: "Lead gen",
    summary:
      "SEO and PPC engine driving qualified logistics enquiries month after month.",
    stat1: "-35%",
    stat1label: "Cost per lead",
    stat2: "12mo",
    stat2label: "Retained",
  },
  {
    client: "blueprint society.",
    logo: "blueprint-society.png",
    category: "Campaign",
    summary:
      "Brand and content campaign building an engaged community from scratch.",
    stat1: "+120%",
    stat1label: "Audience growth",
    stat2: "3",
    stat2label: "Channels",
  },
  {
    client: "Rooibos Limited",
    category: "Campaign",
    summary:
      "Global content campaign growing market share for South Africa’s iconic tea export.",
    stat1: "+40%",
    stat1label: "Global reach",
    stat2: "12",
    stat2label: "Markets",
  },
  {
    client: "CUDU Active Gear",
    category: "E-commerce",
    summary:
      "Full e-commerce build plus always-on social for an active-gear brand.",
    stat1: "2.8×",
    stat1label: "Conversion rate",
    stat2: "40+",
    stat2label: "Campaigns",
  },
  {
    client: "Afrivet Rewards",
    category: "Platform",
    summary:
      "A role-based rewards app for a national veterinary distributor, built and rolled out with dedicated training for every user type, from field agents to super admins.",
    stat1: "6",
    stat1label: "User roles trained",
    stat2: "5",
    stat2label: "Training videos produced",
  },
  {
    client: "Foresight for Development",
    category: "Platform",
    summary:
      "A knowledge-sharing platform rebuild with AI-powered search, a members' community hub, a resource library and an automated newsletter digest.",
    stat1: "18",
    stat1label: "Library categories indexed",
    stat2: "2",
    stat2label: "Delivery phases shipped",
  },
];
