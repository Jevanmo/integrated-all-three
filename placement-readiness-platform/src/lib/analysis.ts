/* ── Skill Extraction & Analysis Engine ─────────────────────── */

import { generateCompanyIntel } from "./companyIntel";

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ChecklistRound {
  round: string;
  title: string;
  items: string[];
}

export interface DayPlan {
  day: string;
  focus: string;
  tasks: string[];
}

export interface AnalysisEntry {
  id: string;
  createdAt: string;
  company: string;
  role: string;
  jdText: string;
  extractedSkills: SkillCategory[];
  plan: DayPlan[];
  checklist: ChecklistRound[];
  questions: string[];
  readinessScore: number;
  skillConfidenceMap: Record<string, "know" | "practice">;
  companyIntel?: import("./companyIntel").CompanyIntel;
}

/* ── Keyword map ───────────────────────────────── */

const SKILL_MAP: Record<string, string[]> = {
  "Core CS": ["dsa", "data structures", "algorithms", "oop", "object oriented", "dbms", "database management", "os", "operating system", "networks", "networking", "computer networks"],
  "Languages": ["java", "python", "javascript", "typescript", "\\bc\\b", "c\\+\\+", "c#", "golang", "go lang"],
  "Web": ["react", "next.js", "nextjs", "node.js", "nodejs", "express", "rest", "restful", "graphql", "angular", "vue", "html", "css", "frontend", "front-end", "backend", "back-end"],
  "Data": ["sql", "mongodb", "postgresql", "mysql", "redis", "database", "nosql"],
  "Cloud/DevOps": ["aws", "azure", "gcp", "google cloud", "docker", "kubernetes", "ci/cd", "cicd", "linux", "devops", "terraform", "jenkins"],
  "Testing": ["selenium", "cypress", "playwright", "junit", "pytest", "testing", "unit test", "integration test", "qa"],
};

/* ── Extract skills ────────────────────────────── */

export function extractSkills(jdText: string): SkillCategory[] {
  const lower = jdText.toLowerCase();
  const results: SkillCategory[] = [];

  for (const [category, keywords] of Object.entries(SKILL_MAP)) {
    const found = new Set<string>();
    for (const kw of keywords) {
      const regex = new RegExp(kw, "i");
      if (regex.test(lower)) {
        // Clean display name
        const display = kw.replace(/\\b/g, "").replace(/\\\+/g, "+").replace(/\\/g, "");
        const nice = display.charAt(0).toUpperCase() + display.slice(1);
        found.add(nice);
      }
    }
    if (found.size > 0) {
      results.push({ category, skills: Array.from(found) });
    }
  }

  if (results.length === 0) {
    results.push({ category: "General", skills: ["General fresher stack"] });
  }

  return results;
}

/* ── Readiness score ───────────────────────────── */

export function computeReadiness(
  skills: SkillCategory[],
  company: string,
  role: string,
  jdText: string
): number {
  let score = 35;
  const cats = new Set(skills.map((s) => s.category));
  score += Math.min(cats.size * 5, 30);
  if (company.trim().length > 0) score += 10;
  if (role.trim().length > 0) score += 10;
  if (jdText.length > 800) score += 10;
  return Math.min(score, 100);
}

/* ── Checklist generator ───────────────────────── */

export function generateChecklist(skills: SkillCategory[]): ChecklistRound[] {
  const allSkills = skills.flatMap((s) => s.skills.map((sk) => sk.toLowerCase()));
  const cats = new Set(skills.map((s) => s.category));

  const round1: string[] = [
    "Review quantitative aptitude basics",
    "Practice logical reasoning puzzles",
    "Brush up on verbal ability",
    "Take a timed aptitude mock test",
    "Review basic probability & permutations",
  ];

  const round2: string[] = [
    "Revise arrays, strings, and hashing",
    "Practice linked list & tree problems",
    "Review sorting & searching algorithms",
    "Solve 5 medium-level DSA problems",
    "Revise time & space complexity analysis",
  ];
  if (cats.has("Core CS")) {
    round2.push("Review OOP principles (SOLID, inheritance, polymorphism)");
    round2.push("Revise DBMS normalization & SQL joins");
    round2.push("Review OS concepts: processes, threads, deadlocks");
  }

  const round3: string[] = [
    "Prepare 2-minute project walkthrough",
    "Be ready to explain architecture decisions",
    "Prepare for live coding round",
  ];
  if (cats.has("Web")) round3.push("Review React component lifecycle & hooks", "Explain REST vs GraphQL trade-offs");
  if (cats.has("Data")) round3.push("Review SQL indexing and query optimization", "Explain CAP theorem and NoSQL use cases");
  if (cats.has("Cloud/DevOps")) round3.push("Explain CI/CD pipeline you've worked with", "Review Docker container basics");
  if (cats.has("Languages")) round3.push("Review language-specific nuances and gotchas");
  if (round3.length < 6) round3.push("Prepare to discuss a challenging bug you solved", "Review system design basics");

  const round4: string[] = [
    "Prepare 'Tell me about yourself' (2 min)",
    "Research company values and recent news",
    "Prepare answers for 'Why this company?'",
    "Practice behavioral STAR method responses",
    "Prepare questions to ask the interviewer",
    "Review salary expectation talking points",
  ];

  return [
    { round: "Round 1", title: "Aptitude / Basics", items: round1 },
    { round: "Round 2", title: "DSA + Core CS", items: round2.slice(0, 8) },
    { round: "Round 3", title: "Tech Interview (Projects + Stack)", items: round3.slice(0, 8) },
    { round: "Round 4", title: "Managerial / HR", items: round4 },
  ];
}

/* ── 7-day plan ────────────────────────────────── */

export function generatePlan(skills: SkillCategory[]): DayPlan[] {
  const cats = new Set(skills.map((s) => s.category));

  const day1Tasks = ["Review number systems & basic math", "Practice 10 aptitude questions", "Revise OS process scheduling"];
  if (cats.has("Core CS")) day1Tasks.push("Review DBMS ER diagrams");

  const day2Tasks = ["Revise OOP concepts with examples", "Review networking: TCP/IP, HTTP", "Practice SQL queries (joins, subqueries)"];
  if (cats.has("Data")) day2Tasks.push("Review MongoDB CRUD operations");

  const day3Tasks = ["Solve 5 easy array/string problems", "Practice recursion & backtracking", "Review stack & queue implementations"];
  if (cats.has("Languages")) day3Tasks.push("Solve problems in your primary language");

  const day4Tasks = ["Solve 3 medium tree/graph problems", "Practice dynamic programming (basic)", "Review greedy algorithms"];
  if (cats.has("Core CS")) day4Tasks.push("Solve a linked list reversal problem");

  const day5Tasks = ["Update resume with quantified achievements", "Align project descriptions to JD keywords", "Prepare project demo or walkthrough"];
  if (cats.has("Web")) day5Tasks.push("Review your React/frontend project architecture");
  if (cats.has("Cloud/DevOps")) day5Tasks.push("Document any DevOps/cloud work in resume");

  const day6Tasks = ["Do a mock behavioral interview", "Practice 'Tell me about yourself'", "Answer 5 technical questions out loud"];
  if (cats.has("Web")) day6Tasks.push("Practice explaining component design decisions");
  if (cats.has("Data")) day6Tasks.push("Practice explaining database schema choices");

  const day7Tasks = ["Review weak areas from practice", "Re-solve problems you got wrong", "Take a full-length mock test", "Rest and stay confident"];

  return [
    { day: "Day 1–2", focus: "Basics + Core CS", tasks: [...day1Tasks, ...day2Tasks].slice(0, 6) },
    { day: "Day 3–4", focus: "DSA + Coding Practice", tasks: [...day3Tasks, ...day4Tasks].slice(0, 6) },
    { day: "Day 5", focus: "Project + Resume Alignment", tasks: day5Tasks.slice(0, 5) },
    { day: "Day 6", focus: "Mock Interview Questions", tasks: day6Tasks.slice(0, 5) },
    { day: "Day 7", focus: "Revision + Weak Areas", tasks: day7Tasks },
  ];
}

/* ── Interview questions ───────────────────────── */

const QUESTION_BANK: Record<string, string[]> = {
  "Core CS": [
    "Explain the difference between process and thread.",
    "What is deadlock? How can it be prevented?",
    "Explain normalization in DBMS with examples.",
    "What are ACID properties in databases?",
    "Describe the OSI model layers and their functions.",
  ],
  "Languages": [
    "What is the difference between compiled and interpreted languages?",
    "Explain garbage collection and how it works.",
    "What are closures and when would you use them?",
    "Explain pass-by-value vs pass-by-reference.",
  ],
  "Web": [
    "Explain the virtual DOM and why React uses it.",
    "What are React hooks? Compare useState vs useReducer.",
    "Explain REST API design principles.",
    "What is server-side rendering and when is it beneficial?",
    "How does the browser render a web page?",
  ],
  "Data": [
    "Explain indexing in databases and when it helps performance.",
    "What is the difference between SQL and NoSQL databases?",
    "Explain transactions and isolation levels.",
    "How would you optimize a slow SQL query?",
  ],
  "Cloud/DevOps": [
    "Explain the benefits of containerization with Docker.",
    "What is a CI/CD pipeline? Describe one you've used.",
    "Explain the difference between horizontal and vertical scaling.",
    "What is Infrastructure as Code?",
  ],
  "Testing": [
    "What is the testing pyramid?",
    "Explain the difference between unit, integration, and e2e tests.",
    "When would you choose Cypress over Selenium?",
  ],
  "General": [
    "How would you optimize search in a sorted array?",
    "Explain time complexity of common sorting algorithms.",
    "What data structure would you use for a cache? Why?",
    "Describe a project you're most proud of.",
    "How do you approach debugging a production issue?",
  ],
};

export function generateQuestions(skills: SkillCategory[]): string[] {
  const questions: string[] = [];
  const cats = skills.map((s) => s.category);

  for (const cat of cats) {
    const pool = QUESTION_BANK[cat] || [];
    questions.push(...pool.slice(0, 3));
  }

  // Always add some general ones
  const general = QUESTION_BANK["General"] || [];
  for (const q of general) {
    if (!questions.includes(q) && questions.length < 10) {
      questions.push(q);
    }
  }

  return questions.slice(0, 10);
}

/* ── localStorage helpers ──────────────────────── */

const STORAGE_KEY = "placement-prep-history";

export function saveAnalysis(entry: AnalysisEntry): void {
  const history = getHistory();
  history.unshift(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

export function updateAnalysis(entry: AnalysisEntry): void {
  const history = getHistory();
  const idx = history.findIndex((e) => e.id === entry.id);
  if (idx !== -1) {
    history[idx] = entry;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }
}

export function getHistory(): AnalysisEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getAnalysisById(id: string): AnalysisEntry | undefined {
  return getHistory().find((e) => e.id === id);
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/* ── Full analysis runner ──────────────────────── */

export function runAnalysis(company: string, role: string, jdText: string): AnalysisEntry {
  const extractedSkills = extractSkills(jdText);
  const readinessScore = computeReadiness(extractedSkills, company, role, jdText);
  const checklist = generateChecklist(extractedSkills);
  const plan = generatePlan(extractedSkills);
  const questions = generateQuestions(extractedSkills);
  const companyIntel = generateCompanyIntel(company, jdText, extractedSkills);

  // Build default confidence map — all "practice"
  const skillConfidenceMap: Record<string, "know" | "practice"> = {};
  for (const cat of extractedSkills) {
    for (const s of cat.skills) {
      skillConfidenceMap[s] = "practice";
    }
  }

  const entry: AnalysisEntry = {
    id: generateId(),
    createdAt: new Date().toISOString(),
    company: company.trim() || "Unknown",
    role: role.trim() || "General",
    jdText,
    extractedSkills,
    plan,
    checklist,
    questions,
    readinessScore,
    skillConfidenceMap,
    companyIntel,
  };

  saveAnalysis(entry);
  return entry;
}
