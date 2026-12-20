import { CAREERS, type Career } from "./careers";
import { extractSkills, SKILLS, type SkillDef } from "./skills";

// ---------- Types ----------

export interface ScorePart {
  label: string;
  score: number;
  max: number;
  note: string;
}

export interface Suggestion {
  priority: "high" | "medium" | "low";
  text: string;
}

export interface CareerMatch {
  career: Career;
  score: number; // 0-100
  matched: string[];
  missingCore: string[];
  missingBonus: string[];
}

export interface Analysis {
  name: string | null;
  contact: { email: string | null; phone: string | null; linkedin: string | null; github: string | null; website: string | null };
  sections: { key: SectionKey; label: string; found: boolean }[];
  skills: { skill: SkillDef; count: number }[];
  stats: {
    words: number;
    bullets: number;
    actionVerbs: string[];
    quantified: number;
    weakPhrases: string[];
    firstPerson: number;
  };
  experience: { years: number; level: "Student / Fresher" | "Entry level" | "Mid level" | "Senior level" };
  breakdown: ScorePart[];
  score: number;
  grade: string;
  suggestions: Suggestion[];
  careers: CareerMatch[];
}

export interface JobMatch {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  matchedKeywords: string[];
  missingKeywords: string[];
}

// ---------- Section detection ----------

type SectionKey = "summary" | "education" | "experience" | "skills" | "projects" | "certifications" | "achievements";

const SECTION_PATTERNS: { key: SectionKey; label: string; re: RegExp }[] = [
  { key: "summary", label: "Summary / Objective", re: /^\s*(professional\s+)?(summary|profile|objective|about\s+me|career\s+objective|personal\s+statement)\b/im },
  { key: "education", label: "Education", re: /^\s*(education|academic(s| background| qualifications?)?|qualifications?)\b/im },
  { key: "experience", label: "Work Experience", re: /^\s*((work|professional|relevant)\s+)?(experience|employment(\s+history)?|work\s+history|internships?)\b/im },
  { key: "skills", label: "Skills", re: /^\s*((technical|core|key)\s+)?(skills|competencies|technologies|tech\s+stack|expertise)\b/im },
  { key: "projects", label: "Projects", re: /^\s*((academic|personal|key|selected)\s+)?projects?\b/im },
  { key: "certifications", label: "Certifications", re: /^\s*(certifications?|certificates?|licen[cs]es|courses|training)\b/im },
  { key: "achievements", label: "Achievements / Awards", re: /^\s*(achievements?|awards?|honou?rs|accomplishments)\b/im },
];

// ---------- Word lists ----------

const ACTION_VERBS = [
  "achieved", "analyzed", "analysed", "architected", "automated", "built", "collaborated", "conducted", "coordinated",
  "created", "decreased", "delivered", "deployed", "designed", "developed", "drove", "enhanced", "established",
  "executed", "facilitated", "generated", "grew", "implemented", "improved", "increased", "initiated", "integrated",
  "launched", "led", "managed", "mentored", "migrated", "negotiated", "optimized", "optimised", "organized",
  "organised", "oversaw", "planned", "produced", "programmed", "reduced", "redesigned", "refactored", "resolved",
  "researched", "saved", "scaled", "spearheaded", "streamlined", "supervised", "taught", "tested", "trained",
  "transformed", "won", "wrote", "boosted", "published", "presented", "engineered", "maintained", "supported",
];

const WEAK_PHRASES = [
  "responsible for", "duties included", "worked on", "helped with", "hard worker", "hard-working", "team player",
  "go-getter", "detail-oriented", "self-motivated", "think outside the box", "results-driven", "dynamic",
  "synergy", "references available upon request", "various tasks",
];

const STOPWORDS = new Set(
  ("a about above after again against all am an and any are as at be because been before being below between both but by " +
    "can could did do does doing down during each few for from further had has have having he her here hers him his how i " +
    "if in into is it its itself just me more most my no nor not now of off on once only or other our ours out over own " +
    "same she should so some such than that the their theirs them then there these they this those through to too under " +
    "until up very was we were what when where which while who whom why will with would you your yours will must able " +
    "work working job role team year years experience strong good excellent ability skills skill knowledge looking join " +
    "including etc using use new candidate company plus well within across required requirements preferred responsibilities " +
    "also may like make ensure based help one two three understanding minimum least degree related field opportunity apply " +
    "position environment proven candidates high level days per time part full who hiring seeking seek write writing want wants need needs looking hire juniors senior junior great passionate responsible duties day across various ideal successful successfully salary benefits location remote office apply applicants").split(/\s+/),
);

// ---------- Helpers ----------

function findContact(text: string) {
  const email = text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/)?.[0] ?? null;
  const phone =
    text.match(/(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{2,4}\)?[\s.-]?)\d{3,4}[\s.-]?\d{3,4}/)?.[0]?.trim() ?? null;
  const linkedin = text.match(/(?:https?:\/\/)?(?:[a-z]{2,3}\.)?linkedin\.com\/[A-Za-z0-9_\-/%]+/i)?.[0] ?? null;
  const github = text.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[A-Za-z0-9_-]+/i)?.[0] ?? null;
  const withoutEmails = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, " ");
  const website =
    withoutEmails
      .match(/(?:https?:\/\/)?(?:www\.)?[a-z0-9-]+\.(?:dev|io|me|com|net|org|app|site|vercel\.app|netlify\.app)(?:\/[^\s]*)?/gi)
      ?.find((u) => !/linkedin|github|gmail|yahoo|hotmail|outlook|@/i.test(u)) ?? null;
  return { email, phone: phone && phone.replace(/\D/g, "").length >= 9 ? phone : null, linkedin, github, website };
}

function guessName(text: string): string | null {
  const lines = text.split(/\n/).map((l) => l.trim()).filter(Boolean).slice(0, 6);
  for (const line of lines) {
    if (/@|\d|https?:|www\.|resume|curriculum|vitae|\bcv\b/i.test(line)) continue;
    const words = line.split(/\s+/);
    if (words.length >= 2 && words.length <= 4 && words.every((w) => /^[A-Z][a-zA-Z'.-]*$/.test(w) || /^[A-Z]+$/.test(w))) {
      return words.map((w) => w[0] + w.slice(1).toLowerCase()).join(" ");
    }
  }
  return null;
}

const MONTHS: Record<string, number> = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11,
};

/** Estimates years of work experience from date ranges such as "Jan 2021 - Present" or "2019 – 2022". */
function estimateExperience(text: string): number {
  // Only look at the experience part of the resume when we can find it, so education dates are not counted.
  const expStart = text.search(/^\s*((work|professional|relevant)\s+)?(experience|employment|work\s+history|internships?)\b/im);
  let scope = text;
  if (expStart >= 0) {
    const rest = text.slice(expStart + 10);
    const nextSection = rest.search(/^\s*(education|projects?|skills|certifications?|achievements?|awards?|languages|references|interests)\b/im);
    scope = nextSection >= 0 ? text.slice(expStart, expStart + 10 + nextSection) : text.slice(expStart);
  } else {
    return 0;
  }

  const now = new Date();
  const toMonths = (mon: string | undefined, year: string) => {
    const m = mon ? (MONTHS[mon.toLowerCase().slice(0, 3)] ?? 0) : 0;
    return parseInt(year, 10) * 12 + m;
  };

  const re =
    /(?:(jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec)[a-z]*\.?\s*)?((?:19|20)\d{2})\s*(?:-|–|—|to)\s*(?:(?:(jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec)[a-z]*\.?\s*)?((?:19|20)\d{2})|(present|current|now|date|ongoing))/gi;

  const ranges: [number, number][] = [];
  for (const m of scope.matchAll(re)) {
    const start = toMonths(m[1], m[2]);
    const end = m[5] ? now.getFullYear() * 12 + now.getMonth() : toMonths(m[3], m[4]) + (m[3] ? 0 : 11);
    if (end > start && end - start < 12 * 45) ranges.push([start, end]);
  }
  // Merge overlapping ranges so concurrent jobs are not double-counted.
  ranges.sort((a, b) => a[0] - b[0]);
  let total = 0;
  let cur: [number, number] | null = null;
  for (const r of ranges) {
    if (!cur || r[0] > cur[1]) {
      if (cur) total += cur[1] - cur[0];
      cur = [...r];
    } else cur[1] = Math.max(cur[1], r[1]);
  }
  if (cur) total += cur[1] - cur[0];
  return Math.round((total / 12) * 10) / 10;
}

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

// ---------- Career recommendation ----------

export function recommendCareers(skillNames: Set<string>): CareerMatch[] {
  return CAREERS.map((career) => {
    const coreHit = career.core.filter((s) => skillNames.has(s));
    const bonusHit = career.bonus.filter((s) => skillNames.has(s));
    // Core skills decide 80% of the match. Bonus skills saturate: knowing about
    // half of them earns the full remaining 20%.
    const bonusCap = Math.max(1, Math.ceil(career.bonus.length / 2));
    const coreRatio = coreHit.length / career.core.length;
    const bonusRatio = Math.min(bonusHit.length, bonusCap) / bonusCap;
    const score = Math.round((coreRatio * 0.8 + bonusRatio * 0.2) * 100);
    return {
      career,
      score: clamp(score, 0, 100),
      matched: [...coreHit, ...bonusHit],
      missingCore: career.core.filter((s) => !skillNames.has(s)),
      missingBonus: career.bonus.filter((s) => !skillNames.has(s)),
    };
  })
    .filter((m) => m.matched.length > 0)
    .sort((a, b) => b.score - a.score || b.matched.length - a.matched.length);
}

// ---------- Main analysis ----------

export function analyzeResume(rawText: string): Analysis {
  const text = rawText.replace(/\r/g, "").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n");
  const lower = text.toLowerCase();
  const words = text.split(/\s+/).filter((w) => /[A-Za-z]/.test(w)).length;
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const bullets = lines.filter((l) => /^[•●▪◦‣\-*–·○■►✓]\s*/.test(l)).length;

  const contact = findContact(text);
  const name = guessName(text);
  const sections = SECTION_PATTERNS.map(({ key, label, re }) => ({ key, label, found: re.test(text) }));
  const has = (k: SectionKey) => sections.find((s) => s.key === k)!.found;

  const skills = extractSkills(text).sort((a, b) => b.count - a.count);
  const hardSkills = skills.filter((s) => s.skill.category !== "Soft Skills");
  const softSkills = skills.filter((s) => s.skill.category === "Soft Skills");

  const actionVerbs = ACTION_VERBS.filter((v) => new RegExp(`\\b${v}\\b`, "i").test(text));
  const quantified = lines.filter((l) =>
    /(\d+(\.\d+)?\s*(%|percent|x\b|k\b|\+)|[$€£₨]\s?\d|\brs\.?\s?\d|\b\d{2,}\s+(users|customers|clients|students|people|members|projects|downloads|hours|days|sales|leads|orders|employees|transactions))/i.test(l),
  ).length;
  const weakPhrases = WEAK_PHRASES.filter((p) => lower.includes(p));
  const firstPerson = (text.match(/\b(I|me|my|myself)\b/g) ?? []).length;

  const years = estimateExperience(text);
  const level: Analysis["experience"]["level"] =
    years >= 5 ? "Senior level" : years >= 2 ? "Mid level" : years > 0 ? "Entry level" : "Student / Fresher";

  // ----- Scoring (out of 100) -----
  const contactScore =
    (contact.email ? 4 : 0) + (contact.phone ? 3 : 0) + (contact.linkedin || contact.github || contact.website ? 3 : 0);

  const sectionWeights: Record<SectionKey, number> = {
    summary: 3, education: 5, experience: 6, skills: 5, projects: 3, certifications: 2, achievements: 1,
  };
  let sectionScore = sections.reduce((sum, s) => sum + (s.found ? sectionWeights[s.key] : 0), 0);
  // Freshers without work experience get credit for a projects section instead.
  if (!has("experience") && has("projects")) sectionScore += 3;
  sectionScore = clamp(sectionScore, 0, 25);

  const skillsScore = clamp(Math.round(hardSkills.length * 1.6 + Math.min(softSkills.length, 3)), 0, 20);

  const impactScore = clamp(Math.min(actionVerbs.length, 10) + Math.min(quantified * 2, 10), 0, 20);

  let formatScore = 0;
  if (words >= 350 && words <= 900) formatScore += 7;
  else if (words >= 200 && words <= 1200) formatScore += 4;
  else if (words >= 120) formatScore += 2;
  formatScore += bullets >= 8 ? 5 : bullets >= 3 ? 3 : 0;
  formatScore += lines.length >= 15 ? 3 : 1;
  formatScore = clamp(formatScore, 0, 15);

  const languageScore = clamp(10 - weakPhrases.length * 2 - Math.max(0, firstPerson - 3), 0, 10);

  const breakdown: ScorePart[] = [
    { label: "Contact details", score: contactScore, max: 10, note: "Email, phone and a professional link" },
    { label: "Structure & sections", score: sectionScore, max: 25, note: "Standard sections recruiters and ATS expect" },
    { label: "Skills", score: skillsScore, max: 20, note: `${hardSkills.length} technical/domain + ${softSkills.length} soft skills detected` },
    { label: "Impact", score: impactScore, max: 20, note: `${actionVerbs.length} action verbs, ${quantified} quantified results` },
    { label: "Length & formatting", score: formatScore, max: 15, note: `${words} words, ${bullets} bullet points` },
    { label: "Language", score: languageScore, max: 10, note: "Avoids clichés and first-person pronouns" },
  ];
  const score = breakdown.reduce((s, p) => s + p.score, 0);
  const grade = score >= 85 ? "Excellent" : score >= 70 ? "Good" : score >= 50 ? "Fair" : "Needs work";

  // ----- Suggestions -----
  const suggestions: Suggestion[] = [];
  if (!contact.email) suggestions.push({ priority: "high", text: "Add a professional email address at the top of your resume." });
  if (!contact.phone) suggestions.push({ priority: "high", text: "Add a phone number so recruiters can reach you quickly." });
  if (!contact.linkedin) suggestions.push({ priority: "medium", text: "Add your LinkedIn profile URL." });
  if (!contact.github && hardSkills.some((s) => ["Programming Languages", "Web & Mobile", "Data & AI", "Cloud & DevOps"].includes(s.skill.category)))
    suggestions.push({ priority: "medium", text: "You list technical skills: link your GitHub or portfolio so employers can see your work." });
  for (const s of sections) {
    if (s.found) continue;
    if (s.key === "experience" && has("projects")) {
      suggestions.push({ priority: "low", text: "No work experience section found. If you have internships, freelance or volunteer work, add them under 'Experience'." });
    } else if (s.key === "education" || s.key === "skills" || s.key === "experience") {
      suggestions.push({ priority: "high", text: `Add a clearly titled "${s.label}" section: ATS software looks for standard headings.` });
    } else if (s.key === "summary") {
      suggestions.push({ priority: "medium", text: "Add a 2–3 line professional summary that states your target role and strongest skills." });
    } else if (s.key === "projects" && years < 3) {
      suggestions.push({ priority: "medium", text: "Add a Projects section: for students and early-career candidates it is the best proof of skill." });
    } else if (s.key === "certifications") {
      suggestions.push({ priority: "low", text: "Consider adding relevant certifications or online courses." });
    }
  }
  if (hardSkills.length < 6) suggestions.push({ priority: "high", text: `Only ${hardSkills.length} technical/domain skills were detected. List the tools and technologies you actually use in a dedicated Skills section.` });
  if (actionVerbs.length < 5) suggestions.push({ priority: "medium", text: "Start bullet points with strong action verbs such as Developed, Led, Improved, Automated or Reduced." });
  if (quantified < 3) suggestions.push({ priority: "high", text: "Quantify your achievements with numbers (e.g. \"reduced load time by 40%\", \"served 2,000+ users\")." });
  if (words < 250) suggestions.push({ priority: "high", text: `Your resume is short (${words} words). Add more detail on your experience, projects and results.` });
  if (words > 1100) suggestions.push({ priority: "medium", text: `Your resume is long (${words} words). Aim for one page (two at most) and cut older or less relevant detail.` });
  if (bullets < 3) suggestions.push({ priority: "medium", text: "Use bullet points for responsibilities and achievements: they are easier to scan than paragraphs." });
  if (weakPhrases.length) suggestions.push({ priority: "medium", text: `Replace vague phrases (${weakPhrases.slice(0, 4).map((p) => `"${p}"`).join(", ")}) with specific accomplishments.` });
  if (firstPerson > 3) suggestions.push({ priority: "low", text: `Avoid first-person pronouns ("I", "my"): found ${firstPerson}. Write "Built X" rather than "I built X".` });
  if (softSkills.length === 0) suggestions.push({ priority: "low", text: "Show soft skills (leadership, communication, teamwork) through examples in your experience." });

  const order = { high: 0, medium: 1, low: 2 };
  suggestions.sort((a, b) => order[a.priority] - order[b.priority]);

  const careers = recommendCareers(new Set(skills.map((s) => s.skill.name))).slice(0, 6);

  return {
    name,
    contact,
    sections,
    skills,
    stats: { words, bullets, actionVerbs, quantified, weakPhrases, firstPerson },
    experience: { years, level },
    breakdown,
    score,
    grade,
    suggestions,
    careers,
  };
}

// ---------- Job description matching ----------

function keywords(text: string): Map<string, number> {
  const counts = new Map<string, number>();
  for (const w of text.toLowerCase().match(/[a-z][a-z+#.\-]{2,}/g) ?? []) {
    const word = w.replace(/[.\-]+$/, "");
    if (word.length < 3 || STOPWORDS.has(word)) continue;
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return counts;
}

export function matchJob(resumeText: string, jobText: string): JobMatch {
  const resumeSkills = new Set(extractSkills(resumeText).map((s) => s.skill.name));
  const jobSkills = extractSkills(jobText).map((s) => s.skill.name);
  const matchedSkills = jobSkills.filter((s) => resumeSkills.has(s));
  const missingSkills = jobSkills.filter((s) => !resumeSkills.has(s));

  // Frequent non-skill keywords from the job description.
  const skillWords = new Set(SKILLS.flatMap((s) => [s.name, ...(s.aliases ?? [])]).map((s) => s.toLowerCase()));
  const jobKw = [...keywords(jobText).entries()]
    .filter(([w]) => !skillWords.has(w))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([w]) => w);
  const resumeLower = resumeText.toLowerCase();
  const matchedKeywords = jobKw.filter((w) => resumeLower.includes(w));
  const missingKeywords = jobKw.filter((w) => !resumeLower.includes(w));

  const skillPart = jobSkills.length ? matchedSkills.length / jobSkills.length : 0;
  const kwPart = jobKw.length ? matchedKeywords.length / jobKw.length : 0;
  const score = Math.round((jobSkills.length ? skillPart * 0.75 + kwPart * 0.25 : kwPart) * 100);

  return { score, matchedSkills, missingSkills, matchedKeywords, missingKeywords };
}
