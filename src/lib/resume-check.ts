export type CheckResult = {
  score: number;
  words: number;
  sections: { label: string; ok: boolean; hint: string }[];
  keywords: { label: string; found: boolean }[];
  strengths: string[];
  fixes: string[];
};

const SECTION_RULES: { label: string; words: (text: string) => boolean; hint: string }[] = [
  { 
    label: "Contact details", 
    words: (text) => text.includes("@") && /\d{9,11}/.test(text), 
    hint: "Add a valid email and a 10-digit phone number at the top." 
  },
  { 
    label: "Summary / objective", 
    words: (text) => ["summary", "objective", "profile", "about me"].some(w => text.includes(w)), 
    hint: "Add a 2-line summary of who you are and what you want." 
  },
  { 
    label: "Education", 
    words: (text) => ["education", "b.tech", "bachelor", "degree", "university", "college"].some(w => text.includes(w)), 
    hint: "Add your degree, college and graduation year." 
  },
  { 
    label: "Skills", 
    words: (text) => ["skills", "technologies", "tech stack", "tools"].some(w => text.includes(w)), 
    hint: "Add a dedicated skills line with tools you actually use." 
  },
  { 
    label: "Experience / internship", 
    words: (text) => ["experience", "internship", "intern", "worked", "company"].some(w => text.includes(w)), 
    hint: "Add internships, freelance or club work with dates." 
  },
  { 
    label: "Projects", 
    words: (text) => ["project", "projects"].some(w => text.includes(w)), 
    hint: "Add 2-3 projects with what you built and the outcome." 
  }
];

export type TargetRole = "software" | "data" | "design" | "product" | "marketing" | "general";

const ROLE_KEYWORDS: Record<TargetRole, string[]> = {
  software: ["python", "java", "c++", "react", "javascript", "typescript", "git", "aws", "docker", "node", "api", "testing", "kubernetes", "sql", "linux"],
  data: ["python", "sql", "excel", "power bi", "tableau", "machine learning", "pandas", "dashboard", "statistics", "analytics", "hadoop", "spark", "r"],
  design: ["figma", "ui", "ux", "wireframes", "prototyping", "adobe", "research", "user flows", "accessibility", "design system", "illustrator", "creative"],
  product: ["agile", "scrum", "jira", "roadmap", "strategy", "metrics", "kpi", "stakeholder", "a/b testing", "go-to-market", "user stories", "cross-functional"],
  marketing: ["seo", "content", "campaigns", "social media", "analytics", "google ads", "crm", "copywriting", "strategy", "growth", "b2b", "engagement"],
  general: ["python", "sql", "excel", "power bi", "figma", "react", "javascript", "testing", "dashboard", "api", "git", "aws", "docker"]
};

const ACTION_VERBS = [
  "built", "designed", "developed", "led", "improved", "created", "analyzed",
  "automated", "delivered", "optimized", "launched", "managed", "implemented",
  "orchestrated", "spearheaded", "architected"
];

const CLICHES = [
  "team player", "hard worker", "hardworking", "responsible for", 
  "helped", "assisted", "worked on", "duties included"
];

export function analyzeResume(raw: string, role: TargetRole = "general"): CheckResult {
  const text = raw.toLowerCase();
  const words = raw.trim().split(/\s+/).filter(Boolean).length;

  const sections = SECTION_RULES.map((r) => ({
    label: r.label,
    hint: r.hint,
    ok: r.words(text),
  }));

  const activeKeywords = ROLE_KEYWORDS[role] || ROLE_KEYWORDS.general;
  const keywords = activeKeywords.map((k) => ({ label: k, found: text.includes(k) }));
  const verbHits = ACTION_VERBS.filter((v) => text.includes(v)).length;
  
  // Real world impact numbers matching
  const numberMatches = text.match(/\d+\s*(%|\+|k\b)|(\b\d{2,}\b)/g) || [];
  const hasImpact = numberMatches.length >= 2; 

  const clicheHits = CLICHES.filter((c) => text.includes(c)).length;
  const usesPronouns = [" i ", " me ", " my "].some(p => text.includes(p));

  // Stricter weight distribution (Out of 100)
  // Sections: 30, Keywords: 30, Verbs: 25, Impact: 10, Length: 5
  const sectionScore = (sections.filter((s) => s.ok).length / sections.length) * 30;
  const keywordScore = Math.min(keywords.filter((k) => k.found).length / 7, 1) * 30;
  const verbScore = Math.min(verbHits / 7, 1) * 25;
  const lengthScore = words >= 250 && words <= 700 ? 5 : (words >= 150 ? 2 : 0);
  const impactScore = hasImpact ? 10 : (numberMatches.length === 1 ? 5 : 0);

  let score = sectionScore + keywordScore + verbScore + lengthScore + impactScore;

  // Penalties for unprofessional writing
  if (clicheHits > 0) score -= Math.min(clicheHits * 2, 8);
  if (usesPronouns) score -= 5;

  const strengths: string[] = [];
  const fixes: string[] = [];

  sections.forEach((s) => {
    if (!s.ok) fixes.push(s.hint);
  });

  if (verbHits >= 6) strengths.push("Excellent use of strong action verbs.");
  else fixes.push("Replace weak wording with action verbs like 'orchestrated' or 'architected'.");
  
  if (hasImpact) strengths.push("Great job quantifying your impact with data/metrics.");
  else fixes.push("Quantify results! Add metrics (%, $, time saved) to prove your impact.");

  if (clicheHits > 0) fixes.push("Avoid clichés and passive phrases like 'responsible for' or 'helped'. Focus on what YOU delivered.");
  if (usesPronouns) fixes.push("Remove personal pronouns (I, me, my) to match professional ATS standards.");

  if (words < 250) fixes.push("Resume is alarmingly short. Expand on bullet points heavily.");
  if (words > 750) fixes.push("Resume is too long and may lose recruiter attention. Trim fluff.");
  
  if (keywords.filter((k) => k.found).length < 5) {
    fixes.push(`ATS might auto-reject you for missing core ${role !== 'general' ? role : ''} industry keywords. Add them naturally.`);
  }

  score = Math.round(score);
  return { 
    score: Math.max(12, Math.min(score, 99)), 
    words, 
    sections, 
    keywords, 
    strengths, 
    fixes 
  };
}