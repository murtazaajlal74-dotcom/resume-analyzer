// Skills taxonomy used for extraction from resumes and job descriptions.
// Each skill has a canonical name and optional aliases that also count as a match.

export type SkillCategory =
  | "Programming Languages"
  | "Web & Mobile"
  | "Data & AI"
  | "Cloud & DevOps"
  | "Databases"
  | "Security"
  | "Design"
  | "Business & Marketing"
  | "Finance & Accounting"
  | "Soft Skills";

export interface SkillDef {
  name: string;
  category: SkillCategory;
  aliases?: string[];
}

export const SKILLS: SkillDef[] = [
  // Programming languages
  { name: "Python", category: "Programming Languages" },
  { name: "Java", category: "Programming Languages" },
  { name: "JavaScript", category: "Programming Languages", aliases: ["JS", "ES6"] },
  { name: "TypeScript", category: "Programming Languages" },
  { name: "C++", category: "Programming Languages", aliases: ["CPP"] },
  { name: "C#", category: "Programming Languages", aliases: ["C Sharp"] },
  { name: "C", category: "Programming Languages", aliases: ["C programming", "C language"] },
  { name: "Go", category: "Programming Languages", aliases: ["Golang"] },
  { name: "Rust", category: "Programming Languages" },
  { name: "Kotlin", category: "Programming Languages" },
  { name: "Swift", category: "Programming Languages" },
  { name: "Dart", category: "Programming Languages" },
  { name: "PHP", category: "Programming Languages" },
  { name: "Ruby", category: "Programming Languages" },
  { name: "R", category: "Programming Languages", aliases: ["RStudio"] },
  { name: "MATLAB", category: "Programming Languages" },
  { name: "Solidity", category: "Programming Languages" },
  { name: "Bash", category: "Programming Languages", aliases: ["Shell scripting", "Shell"] },

  // Web & mobile
  { name: "HTML", category: "Web & Mobile", aliases: ["HTML5"] },
  { name: "CSS", category: "Web & Mobile", aliases: ["CSS3", "SCSS", "Sass"] },
  { name: "React", category: "Web & Mobile", aliases: ["React.js", "ReactJS"] },
  { name: "Next.js", category: "Web & Mobile", aliases: ["NextJS"] },
  { name: "Angular", category: "Web & Mobile", aliases: ["AngularJS"] },
  { name: "Vue.js", category: "Web & Mobile", aliases: ["Vue", "VueJS"] },
  { name: "Tailwind CSS", category: "Web & Mobile", aliases: ["Tailwind"] },
  { name: "Bootstrap", category: "Web & Mobile" },
  { name: "Node.js", category: "Web & Mobile", aliases: ["Node", "NodeJS"] },
  { name: "Express.js", category: "Web & Mobile", aliases: ["Express", "ExpressJS"] },
  { name: "Django", category: "Web & Mobile" },
  { name: "Flask", category: "Web & Mobile" },
  { name: "FastAPI", category: "Web & Mobile" },
  { name: "Spring Boot", category: "Web & Mobile", aliases: ["Spring"] },
  { name: "Laravel", category: "Web & Mobile" },
  { name: ".NET", category: "Web & Mobile", aliases: ["ASP.NET", "dotnet", ".NET Core"] },
  { name: "REST APIs", category: "Web & Mobile", aliases: ["REST", "RESTful", "REST API", "API development"] },
  { name: "GraphQL", category: "Web & Mobile" },
  { name: "Redux", category: "Web & Mobile" },
  { name: "Flutter", category: "Web & Mobile" },
  { name: "React Native", category: "Web & Mobile" },
  { name: "Android", category: "Web & Mobile", aliases: ["Android Studio"] },
  { name: "iOS", category: "Web & Mobile", aliases: ["SwiftUI", "Xcode"] },
  { name: "WordPress", category: "Web & Mobile" },
  { name: "Unity", category: "Web & Mobile" },
  { name: "Unreal Engine", category: "Web & Mobile", aliases: ["Unreal"] },
  { name: "Web3", category: "Web & Mobile", aliases: ["Ethereum", "Smart Contracts", "Blockchain"] },

  // Data & AI
  { name: "Machine Learning", category: "Data & AI", aliases: ["ML"] },
  { name: "Deep Learning", category: "Data & AI", aliases: ["Neural Networks", "DL"] },
  { name: "NLP", category: "Data & AI", aliases: ["Natural Language Processing"] },
  { name: "Computer Vision", category: "Data & AI", aliases: ["OpenCV", "Image Processing"] },
  { name: "LLMs", category: "Data & AI", aliases: ["LLM", "Large Language Models", "Generative AI", "GenAI", "Prompt Engineering", "RAG"] },
  { name: "TensorFlow", category: "Data & AI", aliases: ["Keras"] },
  { name: "PyTorch", category: "Data & AI" },
  { name: "scikit-learn", category: "Data & AI", aliases: ["sklearn", "scikit learn"] },
  { name: "Pandas", category: "Data & AI" },
  { name: "NumPy", category: "Data & AI" },
  { name: "Data Analysis", category: "Data & AI", aliases: ["Data Analytics", "Exploratory Data Analysis", "EDA"] },
  { name: "Data Visualization", category: "Data & AI", aliases: ["Matplotlib", "Seaborn", "Plotly", "D3.js"] },
  { name: "Statistics", category: "Data & AI", aliases: ["Statistical Analysis", "Hypothesis Testing", "Probability"] },
  { name: "Power BI", category: "Data & AI", aliases: ["PowerBI"] },
  { name: "Tableau", category: "Data & AI" },
  { name: "Excel", category: "Data & AI", aliases: ["MS Excel", "Microsoft Excel", "Spreadsheets", "VLOOKUP", "Pivot Tables"] },
  { name: "Apache Spark", category: "Data & AI", aliases: ["Spark", "PySpark"] },
  { name: "Hadoop", category: "Data & AI" },
  { name: "ETL", category: "Data & AI", aliases: ["Data Pipelines", "Airflow", "Apache Airflow"] },
  { name: "Data Warehousing", category: "Data & AI", aliases: ["Snowflake", "BigQuery", "Redshift", "dbt"] },
  { name: "MLOps", category: "Data & AI", aliases: ["MLflow", "Kubeflow", "Model Deployment"] },

  // Cloud & DevOps
  { name: "AWS", category: "Cloud & DevOps", aliases: ["Amazon Web Services", "EC2", "S3", "Lambda"] },
  { name: "Azure", category: "Cloud & DevOps", aliases: ["Microsoft Azure"] },
  { name: "Google Cloud", category: "Cloud & DevOps", aliases: ["GCP", "Google Cloud Platform", "Firebase"] },
  { name: "Docker", category: "Cloud & DevOps", aliases: ["Containers", "Containerization"] },
  { name: "Kubernetes", category: "Cloud & DevOps", aliases: ["K8s"] },
  { name: "CI/CD", category: "Cloud & DevOps", aliases: ["GitHub Actions", "Jenkins", "GitLab CI", "Continuous Integration"] },
  { name: "Terraform", category: "Cloud & DevOps", aliases: ["Infrastructure as Code", "IaC", "Ansible"] },
  { name: "Linux", category: "Cloud & DevOps", aliases: ["Ubuntu", "Unix"] },
  { name: "Git", category: "Cloud & DevOps", aliases: ["GitHub", "GitLab", "Version Control"] },
  { name: "Networking", category: "Cloud & DevOps", aliases: ["TCP/IP", "DNS", "CCNA", "Network Administration"] },
  { name: "Monitoring", category: "Cloud & DevOps", aliases: ["Prometheus", "Grafana", "Observability"] },
  { name: "Microservices", category: "Cloud & DevOps", aliases: ["Microservice architecture"] },
  { name: "System Design", category: "Cloud & DevOps", aliases: ["Software Architecture", "Distributed Systems", "Scalability"] },
  { name: "Testing", category: "Cloud & DevOps", aliases: ["Unit Testing", "Jest", "PyTest", "Selenium", "Cypress", "Test Automation", "QA"] },
  { name: "Agile", category: "Cloud & DevOps", aliases: ["Scrum", "Kanban", "Jira", "Sprint Planning"] },

  // Databases
  { name: "SQL", category: "Databases", aliases: ["T-SQL", "PL/SQL"] },
  { name: "MySQL", category: "Databases" },
  { name: "PostgreSQL", category: "Databases", aliases: ["Postgres"] },
  { name: "MongoDB", category: "Databases", aliases: ["Mongo", "Mongoose"] },
  { name: "Redis", category: "Databases" },
  { name: "Oracle", category: "Databases", aliases: ["Oracle DB"] },
  { name: "SQL Server", category: "Databases", aliases: ["MSSQL", "Microsoft SQL Server"] },
  { name: "SQLite", category: "Databases" },
  { name: "NoSQL", category: "Databases", aliases: ["DynamoDB", "Cassandra", "Firestore"] },

  // Security
  { name: "Cybersecurity", category: "Security", aliases: ["Cyber Security", "Information Security", "InfoSec"] },
  { name: "Penetration Testing", category: "Security", aliases: ["Pentesting", "Ethical Hacking", "Burp Suite", "Metasploit", "Kali Linux"] },
  { name: "Network Security", category: "Security", aliases: ["Firewalls", "IDS", "IPS", "VPN", "Wireshark"] },
  { name: "SIEM", category: "Security", aliases: ["Splunk", "SOC", "Incident Response", "Threat Detection"] },
  { name: "Cryptography", category: "Security", aliases: ["Encryption", "PKI"] },
  { name: "Security Compliance", category: "Security", aliases: ["ISO 27001", "GDPR", "NIST", "OWASP", "Risk Assessment"] },

  // Design
  { name: "Figma", category: "Design" },
  { name: "Adobe XD", category: "Design" },
  { name: "Photoshop", category: "Design", aliases: ["Adobe Photoshop"] },
  { name: "Illustrator", category: "Design", aliases: ["Adobe Illustrator"] },
  { name: "Canva", category: "Design" },
  { name: "UI Design", category: "Design", aliases: ["User Interface Design", "UI/UX", "Visual Design"] },
  { name: "UX Research", category: "Design", aliases: ["User Research", "Usability Testing", "User Experience", "UX"] },
  { name: "Wireframing", category: "Design", aliases: ["Prototyping", "Wireframes", "Mockups"] },
  { name: "Graphic Design", category: "Design", aliases: ["Branding", "Logo Design", "Typography"] },
  { name: "Video Editing", category: "Design", aliases: ["Premiere Pro", "After Effects", "Final Cut", "DaVinci Resolve"] },
  { name: "3D Modeling", category: "Design", aliases: ["Blender", "Maya", "3ds Max", "AutoCAD", "SolidWorks"] },

  // Business & marketing
  { name: "Project Management", category: "Business & Marketing", aliases: ["PMP", "Project Planning", "Stakeholder Management"] },
  { name: "Product Management", category: "Business & Marketing", aliases: ["Product Roadmap", "Product Strategy", "PRD"] },
  { name: "Business Analysis", category: "Business & Marketing", aliases: ["Requirements Gathering", "BRD", "Process Mapping", "Business Requirements"] },
  { name: "Digital Marketing", category: "Business & Marketing", aliases: ["Online Marketing", "Performance Marketing"] },
  { name: "SEO", category: "Business & Marketing", aliases: ["Search Engine Optimization", "SEM", "Google Search Console"] },
  { name: "Social Media Marketing", category: "Business & Marketing", aliases: ["Social Media", "SMM", "Facebook Ads", "Instagram Marketing", "Meta Ads"] },
  { name: "Content Writing", category: "Business & Marketing", aliases: ["Copywriting", "Content Creation", "Blogging", "Technical Writing"] },
  { name: "Google Analytics", category: "Business & Marketing", aliases: ["GA4", "Google Ads"] },
  { name: "Email Marketing", category: "Business & Marketing", aliases: ["Mailchimp", "HubSpot"] },
  { name: "Sales", category: "Business & Marketing", aliases: ["Business Development", "Lead Generation", "B2B Sales", "Cold Calling"] },
  { name: "CRM", category: "Business & Marketing", aliases: ["Salesforce", "Zoho"] },
  { name: "Customer Service", category: "Business & Marketing", aliases: ["Customer Support", "Client Relations", "Customer Success"] },
  { name: "Recruitment", category: "Business & Marketing", aliases: ["Talent Acquisition", "Recruiting", "Onboarding", "Interviewing"] },
  { name: "HR Management", category: "Business & Marketing", aliases: ["Human Resources", "HRM", "Payroll", "Employee Relations", "Performance Management"] },
  { name: "Market Research", category: "Business & Marketing", aliases: ["Competitive Analysis", "Market Analysis"] },
  { name: "Supply Chain", category: "Business & Marketing", aliases: ["Logistics", "Procurement", "Inventory Management"] },
  { name: "Teaching", category: "Business & Marketing", aliases: ["Lesson Planning", "Curriculum Development", "Tutoring", "Classroom Management"] },

  // Finance & accounting
  { name: "Accounting", category: "Finance & Accounting", aliases: ["Bookkeeping", "General Ledger", "Accounts Payable", "Accounts Receivable", "Reconciliation"] },
  { name: "Financial Analysis", category: "Finance & Accounting", aliases: ["Financial Modeling", "Forecasting", "Budgeting", "Valuation"] },
  { name: "Auditing", category: "Finance & Accounting", aliases: ["Audit", "Internal Audit", "Internal Controls"] },
  { name: "Taxation", category: "Finance & Accounting", aliases: ["Tax", "Tax Returns", "Tax Planning"] },
  { name: "QuickBooks", category: "Finance & Accounting", aliases: ["Xero", "Tally", "SAP", "Peachtree"] },
  { name: "IFRS", category: "Finance & Accounting", aliases: ["GAAP", "Financial Reporting"] },

  // Soft skills
  { name: "Communication", category: "Soft Skills", aliases: ["Presentation Skills", "Public Speaking", "Written Communication"] },
  { name: "Leadership", category: "Soft Skills", aliases: ["Team Lead", "Team Leadership", "Mentoring", "Mentored"] },
  { name: "Teamwork", category: "Soft Skills", aliases: ["Collaboration", "Team Player", "Cross-functional"] },
  { name: "Problem Solving", category: "Soft Skills", aliases: ["Critical Thinking", "Analytical Skills", "Troubleshooting"] },
  { name: "Time Management", category: "Soft Skills", aliases: ["Prioritization", "Organizational Skills"] },
  { name: "Negotiation", category: "Soft Skills" },
  { name: "Creativity", category: "Soft Skills", aliases: ["Creative Thinking", "Innovation"] },
  { name: "Adaptability", category: "Soft Skills", aliases: ["Flexibility", "Fast Learner", "Quick Learner"] },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  "Programming Languages",
  "Web & Mobile",
  "Data & AI",
  "Cloud & DevOps",
  "Databases",
  "Security",
  "Design",
  "Business & Marketing",
  "Finance & Accounting",
  "Soft Skills",
];

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

// Very short or ambiguous terms (e.g. "C", "R", "Go", "ML", "UX") are matched
// case-sensitively so that ordinary words do not trigger false positives.
function buildMatcher(term: string): RegExp {
  const caseSensitive = term.length <= 3 && /[A-Z]/.test(term);
  const body = escapeRegex(term).replace(/\\ |\s+/g, "[\\s-]+");
  // Custom boundaries so terms like "C++", "C#" and ".NET" match correctly.
  let pattern = `(?<![A-Za-z0-9+#.])${body}(?![A-Za-z0-9+#])`;
  if (term === "C") pattern = `(?<![A-Za-z0-9+#./-])C(?![A-Za-z0-9+#/'’-])(?!\\s*[-–:]\\s*Level)`;
  if (term === "R") pattern = `(?<![A-Za-z0-9+#./&-])R(?![A-Za-z0-9+#/&'’-])`;
  if (term === "Go") pattern = `(?<![A-Za-z0-9+#.])Go(?![A-Za-z0-9+#'’-])(?=\\s*(?:,|\\||/|\\)|lang|$))`;
  return new RegExp(pattern, caseSensitive ? "gm" : "gim");
}

const MATCHERS: { skill: SkillDef; regexes: RegExp[] }[] = SKILLS.map((skill) => ({
  skill,
  regexes: [skill.name, ...(skill.aliases ?? [])].map(buildMatcher),
}));

/** Returns the canonical skills found in the text, with a mention count for each. */
export function extractSkills(text: string): { skill: SkillDef; count: number }[] {
  const found: { skill: SkillDef; count: number }[] = [];
  for (const { skill, regexes } of MATCHERS) {
    // Count distinct positions so "Node" inside "Node.js" is not counted twice.
    const positions = new Set<number>();
    for (const re of regexes) {
      re.lastIndex = 0;
      for (const m of text.matchAll(re)) positions.add(m.index ?? 0);
    }
    if (positions.size > 0) found.push({ skill, count: positions.size });
  }
  return found;
}
