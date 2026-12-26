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
  pipelineCaption: string;
  pipelineSubcaption: string;
  pipelineSteps: string[];
  modules: ProjectModule[];
  details: ProjectDetail[];
  codeCaption: string;
  codeSnippet: string;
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
  role: "Full-Stack & AI Engineer",
  location: "Hyderabad, India",
  timezone: "Asia/Kolkata",
  email: "koushalkarthik5@gmail.com",
  portfolioUrl: "https://koushalkarthik5-portfolio.vercel.app",
  avatar: "/my-photo.jpg",
  resumeUrl:
    "https://drive.google.com/file/d/1CEPCEqoD5v_VG1HoEZ7yZ0vun3j6Pg3n/view?usp=sharing",
  availability: "Web Dev Intern @ Peaklyy · B.Tech CSE '27",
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
    period: "National",
    badge: "Top 10",
    summary:
      "Led a multidisciplinary team to the regional top 10 at the AMD Ryzen Slingshot National Hackathon.",
    details: [
      "Directed rapid prototyping, task breakdown, and end-to-end architecture delivery under hackathon deadlines.",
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
      "Top team finish across machine learning, statistics, and applied data science problem solving.",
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
    tagline: "Phishing-safe QR links, minus the blind trust",
    shortTitle: "QRShield++",
    status: "Security",
    accent: "emerald",
    featured: true,
    summary:
      "QR scanner that checks where a code leads and classifies phishing or malware risk with ML before redirecting through secure tokens.",
    detailIntro:
      "Built a QR scanner that lets users check where a code leads and assess the risk of phishing or malware before opening the link. Connected a Next.js upload interface to a FastAPI service that decodes QR images, classifies URLs with a scikit-learn ML model, and uses token-based redirects to control access.",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "scikit-learn", "Docker"],
    githubUrl: "https://github.com/koushalkarthik15/QR-Code-security",
    detailUrl: "/projects/qrshield",
    metrics: [
      { value: "[TBD ms]", label: "scan & redirect latency", note: "placeholder — add benchmark" },
      { value: "[TBD]%", label: "ML classifier accuracy", note: "placeholder — scikit-learn eval" },
      { value: "[TBD]", label: "URL features extracted", note: "placeholder — model vector size" },
      { value: "[TBD]", label: "tests passing", note: "placeholder — pytest coverage" },
    ],
    pipelineCaption: "fig. 1 — QRShield++ decode, ML risk classification & token redirect flow",
    pipelineSubcaption: "next.js · fastapi · scikit-learn · postgresql · docker",
    pipelineSteps: ["QR Upload", "Decode URL", "ML Classifier", "Token Store", "Safe Redirect"],
    modules: [
      {
        name: "Next.js Upload Interface",
        description:
          "Lets users upload QR images, inspect decoded destinations, and review phishing/malware risk before opening links.",
        href: "https://github.com/koushalkarthik15/QR-Code-security",
      },
      {
        name: "FastAPI Decoding Service",
        description:
          "Decodes uploaded QR images and orchestrates URL validation, ML classification, and token generation.",
      },
      {
        name: "scikit-learn URL Classifier",
        description:
          "Scores decoded destination URLs for phishing and malware indicators prior to granting redirect access.",
      },
      {
        name: "PostgreSQL & Docker",
        description:
          "Persists redirect tokens, access control state, and expiry rules inside a Dockerized stack.",
      },
    ],
    details: [
      {
        title: "Token-based access control",
        description:
          "QR destinations are gated behind intermediary tokens so risky or unverified URLs are blocked before a browser ever opens them.",
      },
      {
        title: "ML-assisted URL risk scoring",
        description:
          "Combines QR decoding with a scikit-learn classifier to flag suspicious phishing and malware links automatically.",
      },
      {
        title: "Dockerized deployment",
        description:
          "Containerized backend and database setup keeps local testing and cloud environments consistent.",
      },
      {
        title: "[Placeholder] Dataset & model notes",
        description:
          "Add training dataset details, precision/recall metrics, or revocation rules from your repo here.",
      },
    ],
    codeCaption: "Placeholder snippet — swap with your verbatim FastAPI QR decode/redirect handler",
    codeSnippet: `# Placeholder — replace with your actual token redirect code
@router.get("/r/{token}")
async def resolve_qr_token(token: str, session: Session = Depends(get_session)):
    record = get_active_token(session, token)
    if not record or record.is_expired():
        raise HTTPException(status_code=404, detail="Invalid or expired QR token")
    risk = classify_url(record.target_url)
    if risk.is_malicious:
        raise HTTPException(status_code=403, detail="Blocked suspicious URL")
    return RedirectResponse(url=record.target_url, status_code=302)`,
  },
  {
    slug: "crisispilot",
    title: "CrisisPilot",
    tagline: "Multi-agent incident response inside Slack",
    shortTitle: "CrisisPilot",
    status: "AI Agents",
    accent: "sky",
    featured: true,
    summary:
      "Slack application using LangGraph AI agents (news, weather, inventory) and a 12-table SQL schema to manage crisis response end to end.",
    detailIntro:
      "Built a Slack application with Slack Bolt that lets teams report incidents, assign owners, and track status changes without leaving the conversation. Used LangGraph to route requests to specialized AI agents checking news, weather, and inventory, backed by a 12-table SQLAlchemy SQL schema.",
    tags: ["Python", "FastAPI", "LangGraph", "SQLAlchemy", "Slack Bolt"],
    githubUrl: "https://github.com/koushalkarthik15/CrisisPilot-Slack",
    detailUrl: "/projects/crisispilot",
    metrics: [
      { value: "12", label: "SQL schema tables", note: "incidents, assignments & event histories" },
      { value: "3", label: "specialized AI agents", note: "news, weather & inventory routing" },
      { value: "[TBD ms]", label: "Slack command response", note: "placeholder — add benchmark" },
      { value: "[TBD]", label: "tests passing", note: "placeholder — pytest suite" },
    ],
    pipelineCaption: "fig. 1 — CrisisPilot Slack Bolt & LangGraph multi-agent routing flow",
    pipelineSubcaption: "slack bolt · fastapi · langgraph · sqlalchemy",
    pipelineSteps: ["Slack Event", "LangGraph Router", "AI Agents", "12-Table SQL", "Action Update"],
    modules: [
      {
        name: "Slack Bolt Interface",
        description:
          "Lets teams report incidents, assign owners, and update statuses directly inside Slack threads.",
        href: "https://github.com/koushalkarthik15/CrisisPilot-Slack",
      },
      {
        name: "LangGraph Agent Router",
        description:
          "Routes incoming incident requests to specialized agents covering live news, weather conditions, and inventory.",
      },
      {
        name: "12-Table SQL Schema",
        description:
          "Designed normalized SQLAlchemy tables capturing incidents, ownership assignments, and full event histories.",
      },
      {
        name: "FastAPI Backend",
        description:
          "Coordinates webhook handling, agent execution, and persistent audit updates cleanly.",
      },
    ],
    details: [
      {
        title: "Conversation-native incident workflow",
        description:
          "Teams manage the entire incident lifecycle — reporting, owner assignment, and status changes — inside Slack without context switching.",
      },
      {
        title: "Specialized LangGraph routing",
        description:
          "Decomposes recommendations into focused agents (news, weather, inventory) so responses stay structured and relevant.",
      },
      {
        title: "Auditable 12-table relational design",
        description:
          "Tracks full assignment trails and status transitions in SQLAlchemy for clear post-incident review.",
      },
      {
        title: "[Placeholder] Agent prompt & retry notes",
        description:
          "Add exact LLM provider details, state graph nodes, or webhook signature verification from your repo.",
      },
    ],
    codeCaption: "Placeholder snippet — swap with your verbatim LangGraph router or Slack Bolt handler",
    codeSnippet: `# Placeholder — replace with your actual LangGraph / Slack Bolt code
async def route_incident(state: CrisisState):
    intent = classify_intent(state["message"])
    if intent == "weather":
        return await weather_agent.run(state)
    if intent == "inventory":
        return await inventory_agent.run(state)
    return await news_agent.run(state)`,
  },
  {
    slug: "ecosphere",
    title: "EcoSphere",
    tagline: "Emissions & wildfire intelligence on an interactive map",
    shortTitle: "EcoSphere",
    status: "Live",
    accent: "teal",
    featured: true,
    summary:
      "Interactive map dashboards combining Climate TRACE emissions, NASA FIRMS fire detections, and Copernicus satellite data via JWT FastAPI.",
    detailIntro:
      "Created dashboards for residents, farmers, and industry users to explore carbon emissions and wildfire activity on an interactive map. Combined Climate TRACE emissions data, NASA FIRMS fire detections, and Copernicus satellite data in a Next.js + TypeScript interface backed by a JWT-authenticated FastAPI service.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "JWT", "Docker"],
    githubUrl: "https://github.com/koushalkarthik15/EcoSphere",
    liveUrl: "https://eco-sphere-wine.vercel.app",
    detailUrl: "/projects/ecosphere",
    metrics: [
      { value: "3", label: "satellite & data feeds", note: "Climate TRACE, NASA FIRMS & Copernicus" },
      { value: "3", label: "user dashboard views", note: "residents, farmers & industry" },
      { value: "JWT", label: "API authentication", note: "secured FastAPI backend" },
      { value: "[TBD]", label: "regions / records mapped", note: "placeholder — add dataset count" },
    ],
    pipelineCaption: "fig. 1 — EcoSphere geospatial ingestion & JWT FastAPI architecture",
    pipelineSubcaption: "climate trace · nasa firms · copernicus · fastapi (jwt) · next.js",
    pipelineSteps: ["3 Data Feeds", "FastAPI (JWT)", "Geo Aggregation", "Next.js UI", "Interactive Map"],
    modules: [
      {
        name: "Next.js Interactive Map",
        description:
          "Responsive TypeScript & Tailwind dashboards tailored for residents, farmers, and industry users.",
        href: "https://eco-sphere-wine.vercel.app",
      },
      {
        name: "JWT-Authenticated FastAPI",
        description:
          "Serves normalized carbon emissions and wildfire endpoints protected with JWT authentication.",
        href: "https://github.com/koushalkarthik15/EcoSphere",
      },
      {
        name: "Multi-Source Data Fusion",
        description:
          "Combines Climate TRACE emissions, NASA FIRMS fire detections, and Copernicus satellite feeds.",
      },
      {
        name: "Docker Containerization",
        description:
          "Packaged backend services with Docker for clean deployment and reproducible local setup.",
      },
    ],
    details: [
      {
        title: "Role-tailored environmental dashboards",
        description:
          "Presents actionable views for residents, farmers, and industry stakeholders rather than a single raw data dump.",
      },
      {
        title: "Three authoritative geospatial sources",
        description:
          "Unifies Climate TRACE, NASA FIRMS active fire alerts, and Copernicus satellite data inside one interactive map.",
      },
      {
        title: "JWT-secured FastAPI service",
        description:
          "Protects API routes cleanly while keeping the Next.js frontend decoupled and fast.",
      },
      {
        title: "[Placeholder] Caching & map library notes",
        description:
          "Add exact map library (e.g., Leaflet/Mapbox), polling interval, or API caching details here.",
      },
    ],
    codeCaption: "Placeholder snippet — swap with your verbatim JWT FastAPI route",
    codeSnippet: `# Placeholder — replace with your actual EcoSphere FastAPI handler
@router.get("/emissions/wildfires")
async def get_environmental_layers(
    region: str,
    user: User = Depends(verify_jwt_token),
):
    emissions = await fetch_climate_trace(region)
    fires = await fetch_nasa_firms(region)
    satellite = await fetch_copernicus(region)
    return {"emissions": emissions, "fires": fires, "satellite": satellite}`,
  },
  {
    slug: "mini-soc",
    title: "Mini-SOC",
    tagline: "Automated log triage and threat scoring",
    shortTitle: "Mini-SOC",
    status: "Archive",
    accent: "violet",
    featured: false,
    summary:
      "Modular Security Operations Center ingesting logs, classifying threat severity with Random Forest ML, and enriching IPs via GeoLite2.",
    detailIntro:
      "A modular Security Operations Center built to ingest security logs, predict threat severity via Random Forest machine learning, and geolocate malicious activity in real time. Led a team of 4 engineers.",
    tags: ["Python", "scikit-learn", "SQLite", "GeoLite2"],
    githubUrl: "https://github.com/koushalkarthik15/SecurityOperationCenter",
    detailUrl: "/projects/mini-soc",
    metrics: [
      { value: "[TBD]%", label: "model precision", note: "placeholder — Random Forest eval" },
      { value: "4", label: "engineers led", note: "team lead — architecture & integration" },
      { value: "[TBD]", label: "logs processed", note: "placeholder — dataset size" },
      { value: "[TBD]%", label: "false-positive drop", note: "placeholder — vs baseline" },
    ],
    pipelineCaption: "fig. 1 — Mini-SOC log ingestion & ML scoring pipeline",
    pipelineSubcaption: "python · scikit-learn · maxmind geolite2 · sqlite",
    pipelineSteps: ["Raw Logs", "Parser", "GeoLite2 IP", "Random Forest", "Risk Score"],
    modules: [
      {
        name: "Ingestion & Parser",
        description:
          "Normalizes incoming security events into structured vectors ready for scoring and persistence.",
        href: "https://github.com/koushalkarthik15/SecurityOperationCenter",
      },
      {
        name: "ML Classifier (Random Forest)",
        description:
          "scikit-learn classification model predicting attack probability and threat category with low noise.",
      },
      {
        name: "GeoLite2 Enrichment",
        description:
          "Maps raw source IPs to geographic origins to surface anomalous logins and brute-force bursts.",
      },
      {
        name: "Persistence & Triage (SQLite)",
        description:
          "Stores scored alerts and reputation history so analysts can investigate high-severity incidents first.",
      },
    ],
    details: [
      {
        title: "Random Forest severity classification",
        description:
          "Scores event vectors dynamically to separate benign noise from high-confidence threat signals.",
      },
      {
        title: "Geospatial anomaly enrichment",
        description:
          "MaxMind GeoLite2 tags each event with origin metadata, catching suspicious regions and distributed probes.",
      },
    ],
    codeCaption: "Placeholder snippet — swap with your verbatim risk-scoring logic",
    codeSnippet: `# Placeholder — replace with your actual risk scoring code
def score_event(event_features: dict, ip_geo: dict, model) -> float:
    ml_prob = model.predict_proba([vectorize(event_features)])[0][1]
    geo_penalty = 0.2 if ip_geo.get("is_anomalous") else 0.0
    return round(min(1.0, ml_prob + geo_penalty), 2)`,
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "SQL", "HTML", "CSS"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "Vite"],
  },
  {
    title: "Backend & APIs",
    skills: [
      "FastAPI",
      "Django",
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
    skills: ["Git", "GitHub Actions", "Docker", "Linux", "pytest", "Jest", "Playwright"],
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
