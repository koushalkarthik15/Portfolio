export type ProjectAccent = "emerald" | "violet" | "sky" | "teal";

export interface ProjectMetric {
  value: string;
  label: string;
  note: string;
}

export interface ProjectModule {
  name: string;
  description: string;
  href?: string;
}

export interface ProjectDetail {
  title: string;
  description: string;
}

export interface ProjectItem {
  slug: "qrshield" | "crisispilot" | "ecosphere" | "mini-soc";
  title: string;
  tagline: string;
  shortTitle: string;
  status: string;
  accent: ProjectAccent;
  featured: boolean;
  summary: string;
  detailIntro: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  detailUrl: string;
  metrics: ProjectMetric[];
  evidence?: { label: string; href: string };
  pipelineSteps: string[];
  modules: ProjectModule[];
  details: ProjectDetail[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  bullets: string[];
  defaultOpen?: boolean;
}

export interface AchievementItem {
  id: string;
  role: string;
  org: string;
  period: string;
  badge: string;
  summary: string;
  details: string[];
  defaultOpen?: boolean;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export const PROFILE = {
  name: "D Koushal Karthik Rao",
  shortName: "Koushal Karthik",
  initials: "KR",
  role: "Backend & Full-Stack Developer",
  location: "Hyderabad, India",
  timezone: "Asia/Kolkata",
  email: "koushalkarthik5@gmail.com",
  portfolioUrl: "https://koushalkarthik5-portfolio.vercel.app",
  avatar: "/my-photo.jpg",
  resumeUrl:
    "https://drive.google.com/file/d/1CEPCEqoD5v_VG1HoEZ7yZ0vun3j6Pg3n/view?usp=sharing",
  availability: "Web Development Intern at Peaklyy · B.Tech CSE '27",
  socials: {
    github: "https://github.com/koushalkarthik15",
    linkedin: "https://linkedin.com/in/koushalkarthikrao",
    leetcode: "https://leetcode.com/u/blacktongue343",
    leetcodeHandle: "blacktongue343",
  },
} as const;

export const INDEX_SECTIONS = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Education & Honors" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "peaklyy",
    company: "Peaklyy",
    role: "Web Development Intern",
    location: "Remote",
    period: "Nov 2026 – Present",
    summary:
      "Building responsive full-stack web features, REST API integrations, and automated test workflows in CI.",
    bullets: [
      "Built responsive, accessible pages and interactive components with Next.js, React, TypeScript, and Tailwind CSS.",
      "Connected forms and UI components to NestJS REST APIs, managing application state, validating input, and handling API errors.",
      "Debugged UI issues and ran unit tests and Playwright end-to-end tests in continuous integration.",
    ],
    defaultOpen: true,
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "amd-slingshot",
    role: "Regional Finalist (Top 10 Teams)",
    org: "AMD Ryzen Slingshot National Hackathon",
    period: "Regional round",
    badge: "Top 10",
    summary:
      "Led a multidisciplinary team to the regional top 10 at the AMD Ryzen Slingshot National Hackathon.",
    details: [
      "Divided the work across the team and coordinated the prototype from design through integration.",
    ],
    defaultOpen: true,
  },
  {
    id: "mind-marathon",
    role: "First Place",
    org: "Mind Marathon — AVN Institute",
    period: "Winner",
    badge: "1st Place",
    summary:
      "Led the winning team at Mind Marathon, an AI and Data Science quiz at AVN Institute.",
    details: [
      "The quiz covered machine learning, statistics and applied data science.",
    ],
  },
  {
    id: "avn-btech",
    role: "B.Tech in Computer Science",
    org: "AVN Institute of Engineering and Technology · Hyderabad, Telangana",
    period: "Sep 2023 – 2027 (Expected)",
    badge: "8.51 / 10.0",
    summary:
      "Undergraduate studies focused on full-stack engineering, database systems, REST APIs, and AI-powered applications.",
    details: [
      "Graduating in 2027 with hands-on internship experience at Peaklyy and independent full-stack/AI projects.",
    ],
  },
  {
    id: "narayana-mpc",
    role: "Board of Intermediate Education (MPC)",
    org: "Narayana Junior College · Hyderabad, Telangana",
    period: "June 2023",
    badge: "84.5%",
    summary: "Completed higher secondary education in Mathematics, Physics, and Chemistry.",
    details: [],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "qrshield",
    title: "QRShield++",
    shortTitle: "QRShield++",
    tagline: "QR link analysis before navigation",
    status: "Security",
    accent: "emerald",
    featured: true,
    summary: "I built a QR scanner that checks 40 URL features and explains potential risks before a user opens the link.",
    detailIntro: "I built a QR scanner that decodes the image and evaluates the payload before the user opens a link. I also audited the URL dataset and compared it with the Tranco ranking.",
    tags: [
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "scikit-learn",
      "Docker"
    ],
    githubUrl: "https://github.com/koushalkarthik15/QR-Code-security",
    liveUrl: "https://qr-code-security-6caq.vercel.app",
    detailUrl: "/projects/qrshield",
    evidence: {
      label: "View the 40 URL features and training split on GitHub",
      href: "https://github.com/koushalkarthik15/QR-Code-security/blob/main/qrshieldpp-backend/app/ml/models/static_url/training_metadata.json"
    },
    metrics: [
      {
        value: "1M",
        label: "benign URLs",
        note: "Dataset audit"
      },
      {
        value: "4.3K",
        label: "phishing URLs",
        note: "Dataset audit"
      },
      {
        value: "40",
        label: "URL features",
        note: "Including host length, subdomain count and encoding"
      },
      {
        value: "31",
        label: "automated tests",
        note: "Run in CI"
      }
    ],
    pipelineSteps: [
      "QR image",
      "Decode payload",
      "Check structure",
      "Classify URL",
      "Explain risk"
    ],
    modules: [
      {
        name: "Image upload",
        description: "The web client accepts a QR image so users can inspect a destination without visiting it."
      },
      {
        name: "Payload checks",
        description: "The backend distinguishes URLs from plain text before applying URL analysis."
      },
      {
        name: "Threat classification",
        description: "The classifier distinguishes benign links from risks such as phishing and malware."
      },
      {
        name: "Results",
        description: "The interface pairs the risk assessment with an explanation."
      }
    ],
    details: [
      {
        title: "Class imbalance",
        description: "Benign examples greatly outnumber phishing examples in the audited data. Overall accuracy alone could hide missed phishing links."
      },
      {
        title: "Interpreting the result",
        description: "The score helps users decide whether to proceed. A low score cannot guarantee that a destination is safe."
      }
    ]
  },
  {
    slug: "crisispilot",
    title: "CrisisPilot",
    shortTitle: "CrisisPilot",
    tagline: "Incident management in Slack",
    status: "Backend & AI",
    accent: "sky",
    featured: true,
    summary: "Teams can assign incidents, review AI recommendations and track decisions in the Slack channel where they coordinate.",
    detailIntro: "I built a FastAPI service that connects Slack interactions to incident records, monitoring jobs and AI agents. Responders can review evidence and recommendations alongside the history of an incident.",
    tags: [
      "Python",
      "FastAPI",
      "LangGraph",
      "SQLAlchemy",
      "Slack Bolt"
    ],
    githubUrl: "https://github.com/koushalkarthik15/CrisisPilot-Slack",
    detailUrl: "/projects/crisispilot",
    metrics: [
      {
        value: "50+",
        label: "Slack handlers",
        note: "Interactive workflows"
      },
      {
        value: "12",
        label: "database tables",
        note: "Async SQLAlchemy"
      },
      {
        value: "27",
        label: "automated tests",
        note: "Application test suite"
      },
      {
        value: "3",
        label: "example domains",
        note: "News, weather and inventory"
      }
    ],
    pipelineSteps: [
      "Slack event",
      "Handler",
      "Supervisor",
      "Specialist agent",
      "Human review"
    ],
    modules: [
      {
        name: "Slack interface",
        description: "Slack Bolt handlers capture assignments and changes to incident status."
      },
      {
        name: "Monitoring",
        description: "Background jobs check watchlists for developments relevant to an operation."
      },
      {
        name: "Agent routing",
        description: "A supervisor selects a specialist based on the information a responder needs."
      },
      {
        name: "Incident history",
        description: "SQLite stores incident records, evidence and an audit timeline."
      }
    ],
    details: [
      {
        title: "Human review",
        description: "Responders can inspect the evidence behind a recommendation before deciding how to act."
      },
      {
        title: "Separating storage from Slack",
        description: "Repository classes handle database access. Dependency injection lets handlers use those classes without managing database sessions directly."
      }
    ]
  },
  {
    slug: "ecosphere",
    title: "EcoSphere",
    shortTitle: "EcoSphere",
    tagline: "Emissions and wildfire data on one map",
    status: "Climate data",
    accent: "teal",
    featured: true,
    summary: "Explore emissions, wildfire detections and satellite observations through dashboards for residents, farmers and industry.",
    detailIntro: "For this hackathon project, I worked on bringing environmental data from several providers into one dashboard. Users can explore conditions in a region through a view tailored to their role.",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI"
    ],
    githubUrl: "https://github.com/koushalkarthik15/EcoSphere",
    liveUrl: "https://eco-sphere-wine.vercel.app",
    detailUrl: "/projects/ecosphere",
    metrics: [
      {
        value: "3",
        label: "dashboard roles",
        note: "Residents, farmers and industry"
      },
      {
        value: "CO₂",
        label: "emissions data",
        note: "Climate TRACE"
      },
      {
        value: "FIRMS",
        label: "active fires",
        note: "NASA observations"
      },
      {
        value: "EO",
        label: "Earth observation",
        note: "Copernicus"
      }
    ],
    pipelineSteps: [
      "Select role",
      "Choose region",
      "Request data",
      "Map observations"
    ],
    modules: [
      {
        name: "Climate TRACE",
        description: "Emissions estimates provide context for industrial activity in a region."
      },
      {
        name: "NASA FIRMS",
        description: "Active fire detections highlight locations worth investigating."
      },
      {
        name: "Copernicus",
        description: "Satellite observations add geographic context to the map."
      },
      {
        name: "Dashboard",
        description: "Next.js presents the data through role-specific views backed by FastAPI."
      }
    ],
    details: [
      {
        title: "Different questions by role",
        description: "A farmer can look for nearby fire activity while an industrial user can focus on emissions in the same region."
      },
      {
        title: "Reading the map",
        description: "Fire detections and emissions estimates describe different phenomena. Keeping the sources visible helps users interpret each layer."
      }
    ]
  },
  {
    slug: "mini-soc",
    title: "Mini-SOC",
    shortTitle: "Mini-SOC",
    tagline: "Network monitoring and alert triage",
    status: "Team lead",
    accent: "violet",
    featured: true,
    summary: "I led a team of four building a network monitoring dashboard. Our classifier achieved 96% precision and 61% recall for attacks on 1,908 test sessions.",
    detailIntro: "I led a team of four building a dashboard that scores network sessions and maps source IPs. We evaluated a Random Forest classifier on 1,908 held-out sessions, including 866 labeled attacks, from a dataset of 9,537 sessions.",
    tags: [
      "Python",
      "FastAPI",
      "scikit-learn",
      "SQLite",
      "React"
    ],
    githubUrl: "https://github.com/koushalkarthik15/SecurityOperationCenter",
    detailUrl: "/projects/mini-soc",
    evidence: {
      label: "View the classification report and test split on GitHub",
      href: "https://github.com/koushalkarthik15/SecurityOperationCenter/blob/main/backend/ml/train_model.ipynb"
    },
    metrics: [
      {
        value: "81.2%",
        label: "test accuracy",
        note: "Across all 1,908 test sessions"
      },
      {
        value: "96%",
        label: "attack precision",
        note: "Share of predicted attacks that were labeled attacks"
      },
      {
        value: "61%",
        label: "attack recall",
        note: "Share of the 866 labeled attacks detected"
      },
      {
        value: "0.75",
        label: "attack F1 score",
        note: "Harmonic mean of precision and recall"
      }
    ],
    pipelineSteps: [
      "Session log",
      "Extract features",
      "Score risk",
      "Update dashboard",
      "Check alert threshold"
    ],
    modules: [
      {
        name: "Traffic simulator",
        description: "A simulator generates sample events for testing the monitoring workflow."
      },
      {
        name: "Classification",
        description: "The model labels sessions as normal, suspicious or malicious."
      },
      {
        name: "Geolocation",
        description: "GeoIP2 and Leaflet display approximate source locations on a map."
      },
      {
        name: "Notifications",
        description: "The service sends email when a score exceeds a configurable threshold."
      }
    ],
    details: [
      {
        title: "Alert volume",
        description: "Administrators can adjust the alert threshold while keeping lower-scoring events visible in the dashboard."
      },
      {
        title: "Detection tradeoff",
        description: "The classifier missed about 39% of labeled attacks in the test set. Its high precision makes flagged sessions useful for prioritizing review, but unflagged sessions can still contain attacks."
      },
      {
        title: "API and test coverage",
        description: "The dashboard connects to seven REST endpoints. The project includes 26 automated tests across pytest and Jest."
      }
    ]
  }
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Python", "Java", "C", "JavaScript", "TypeScript", "SQL", "HTML", "CSS"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "Vite"],
  },
  {
    title: "Backend & APIs",
    skills: [
      "FastAPI",
      "Django", "Slack Bolt",
      "REST APIs",
      "JWT authentication",
      "NestJS API integration",
    ],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "SQLite", "MongoDB", "SQLAlchemy"],
  },
  {
    title: "AI & LLMs",
    skills: ["OpenAI API", "Groq API", "LangGraph", "MCP", "scikit-learn"],
  },
  {
    title: "DevOps & Testing",
    skills: ["Git", "GitHub Actions", "Docker", "Linux", "pytest", "Jest", "Vitest", "Playwright"],
  },
];

export const SPOKEN_LANGUAGES = [
  "English (Fluent)",
  "Telugu (Native)",
  "Hindi (Fluent)",
];

export function getProjectBySlug(slug: ProjectItem["slug"]): ProjectItem {
  const found = PROJECTS.find((p) => p.slug === slug);
  if (!found) {
    throw new Error(`Unknown project slug: ${slug}`);
  }
  return found;
}

export function getNextProject(slug: ProjectItem["slug"]): ProjectItem {
  const list = FEATURED_PROJECTS;
  const idx = list.findIndex((p) => p.slug === slug);
  if (idx === -1) return list[0];
  return list[(idx + 1) % list.length];
}
