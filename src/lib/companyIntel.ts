/* ── Company Intel & Round Mapping Engine ─────── */

import type { SkillCategory } from "./analysis";

export type CompanySize = "Startup" | "Mid-size" | "Enterprise";

export interface RoundInfo {
  round: string;
  title: string;
  why: string;
}

export interface CompanyIntel {
  company: string;
  industry: string;
  size: CompanySize;
  hiringFocus: string;
  rounds: RoundInfo[];
}

/* ── Known enterprise companies ────────────────── */

const ENTERPRISE_LIST = new Set([
  "amazon", "google", "microsoft", "meta", "apple", "infosys", "tcs",
  "wipro", "hcl", "cognizant", "accenture", "ibm", "oracle", "salesforce",
  "adobe", "intel", "cisco", "samsung", "flipkart", "walmart", "paytm",
  "deloitte", "capgemini", "ey", "pwc", "kpmg", "jpmorgan", "goldman sachs",
  "morgan stanley", "barclays", "hsbc", "uber", "netflix", "airbnb", "spotify",
]);

const MIDSIZE_LIST = new Set([
  "zomato", "swiggy", "razorpay", "cred", "phonepe", "groww", "meesho",
  "freshworks", "zoho", "postman", "browserstack", "hasura", "chargebee",
  "clevertap", "druva", "unacademy", "byju", "byjus",
]);

/* ── Industry inference ────────────────────────── */

const INDUSTRY_HINTS: [RegExp, string][] = [
  [/bank|financ|capital|invest|trading/i, "Financial Services"],
  [/health|medic|pharma|biotech/i, "Healthcare & Life Sciences"],
  [/retail|ecommerce|e-commerce|shop|mart/i, "Retail & E-commerce"],
  [/consult|advisory|deloitte|ey|pwc|kpmg|accenture/i, "Consulting & Professional Services"],
  [/telecom|network|airtel|jio|vodafone/i, "Telecommunications"],
  [/gaming|game|entertainment/i, "Gaming & Entertainment"],
  [/edtech|education|learn|unacademy|byju/i, "Education Technology"],
  [/food|zomato|swiggy|delivery/i, "Food & Delivery"],
];

function inferIndustry(company: string, jdText: string): string {
  const combined = `${company} ${jdText}`.toLowerCase();
  for (const [re, label] of INDUSTRY_HINTS) {
    if (re.test(combined)) return label;
  }
  return "Technology Services";
}

/* ── Size inference ────────────────────────────── */

function inferSize(company: string): CompanySize {
  const lower = company.toLowerCase().trim();
  if (ENTERPRISE_LIST.has(lower)) return "Enterprise";
  if (MIDSIZE_LIST.has(lower)) return "Mid-size";
  return "Startup";
}

/* ── Round mapping ─────────────────────────────── */

function generateRounds(size: CompanySize, skills: SkillCategory[]): RoundInfo[] {
  const cats = new Set(skills.map((s) => s.category));
  const hasWeb = cats.has("Web");
  const hasDSA = cats.has("Core CS");
  const hasCloud = cats.has("Cloud/DevOps");

  if (size === "Enterprise") {
    return [
      {
        round: "Round 1",
        title: "Online Assessment (DSA + Aptitude)",
        why: "Enterprise companies screen at scale — this round filters for problem-solving speed and logical reasoning.",
      },
      {
        round: "Round 2",
        title: hasDSA ? "Technical (DSA + Core CS Fundamentals)" : "Technical (Coding + Fundamentals)",
        why: "Deep technical evaluation ensures candidates have strong foundational knowledge required for large-scale systems.",
      },
      {
        round: "Round 3",
        title: hasWeb ? "Tech + Projects (Stack Deep-dive)" : "Tech + Projects",
        why: "Interviewers assess how you apply knowledge in real projects and evaluate your architectural thinking.",
      },
      {
        round: "Round 4",
        title: "HR / Managerial",
        why: "Cultural fit and communication skills are critical in large organizations with cross-functional teams.",
      },
    ];
  }

  if (size === "Mid-size") {
    return [
      {
        round: "Round 1",
        title: "Coding Challenge (Timed)",
        why: "Mid-size companies value practical coding ability — expect real-world problem formats over pure algorithmic puzzles.",
      },
      {
        round: "Round 2",
        title: hasWeb ? "Technical (Full-stack Discussion)" : hasDSA ? "Technical (DSA + System Design)" : "Technical Discussion",
        why: "Candidates are evaluated on breadth across the stack and ability to reason about trade-offs.",
      },
      {
        round: "Round 3",
        title: hasCloud ? "System Design + DevOps" : "System Design / Architecture",
        why: "Growing companies need engineers who can design scalable solutions from day one.",
      },
      {
        round: "Round 4",
        title: "Culture Fit + Team Lead",
        why: "Team dynamics matter — they want to know if you'll thrive in a fast-paced, collaborative environment.",
      },
    ];
  }

  // Startup
  return [
    {
      round: "Round 1",
      title: hasWeb ? "Practical Coding (Build a Feature)" : "Practical Coding Challenge",
      why: "Startups need builders — this round tests if you can ship working code under time constraints.",
    },
    {
      round: "Round 2",
      title: "System Discussion + Problem Solving",
      why: "With small teams, every engineer makes architecture decisions. They want to see your reasoning process.",
    },
    {
      round: "Round 3",
      title: "Culture Fit + Founder Chat",
      why: "Early-stage teams are tight-knit — alignment on vision, work style, and ownership mentality is essential.",
    },
  ];
}

/* ── Hiring focus text ─────────────────────────── */

function hiringFocusText(size: CompanySize): string {
  switch (size) {
    case "Enterprise":
      return "Structured DSA rounds, core CS fundamentals, and behavioral assessments. Expect multiple rounds with standardized evaluation criteria.";
    case "Mid-size":
      return "Balanced approach — practical coding combined with system design discussions. They value both technical depth and product thinking.";
    case "Startup":
      return "Practical problem solving and stack depth. They prioritize builders who can ship fast and wear multiple hats.";
  }
}

/* ── Public API ────────────────────────────────── */

export function generateCompanyIntel(
  company: string,
  jdText: string,
  skills: SkillCategory[]
): CompanyIntel {
  const size = inferSize(company);
  return {
    company: company.trim() || "Unknown",
    industry: inferIndustry(company, jdText),
    size,
    hiringFocus: hiringFocusText(size),
    rounds: generateRounds(size, skills),
  };
}
