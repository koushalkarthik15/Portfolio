export type ProjectAccent = "emerald" | "violet" | "sky";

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
  slug: "qrshield" | "mini-soc" | "crisispilot";
  title: string;
  tagline: string;
  shortTitle: string;
  status: string;
  accent: ProjectAccent;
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
  role: "Full-Stack & Backend Engineer",
  location: "Hyderabad, India",
  timezone: "Asia/Kolkata",
  email: "koushalkarthik5@gmail.com",
  avatar: "/my-photo.jpg",
  resumeUrl:
    "https://drive.google.com/file/d/1CEPCEqoD5v_VG1HoEZ7yZ0vun3j6Pg3n/view?usp=sharing",
  availability: "Open to Software Engineering Roles",
  socials: {
    github: "https://github.com/koushalkarthik15",
    linkedin: "https://linkedin.com/in/koushalkarthikrao",
    leetcode: "https://leetcode.com/u/blacktongue343",
    leetcodeHandle: "blacktongue343",
  },
} as const;

export const INDEX_SECTIONS = [
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "amd-slingshot",
    role: "Top 10 Finalist",
    org: "AMD Ryzen Slingshot National Hackathon",
    period: "National",
    badge: "Finalist",
    summary:
      "Recognized among the top 10 engineering teams nationwide for rapid systems prototyping and architectural execution.",
    details: [
      "Engineered an end-to-end solution under strict hackathon timelines with clean service boundaries.",
      "Presented architecture trade-offs, live reliability demos, and scaling strategy to judges.",
    ],
    defaultOpen: true,
  },
  {
    id: "mind-marathon",
    role: "1st Place Winner",
    org: "Mind Marathon — AI & Data Science Competition",
    period: "Winner",
    badge: "1st Place",
    summary:
      "Secured first place competing across applied machine learning, data pipelines, and analytical problem solving.",
    details: [
      "Built and evaluated predictive models focusing on practical accuracy and low false-positive rates.",
      "Clear communication of feature engineering choices and measurable validation results.",
    ],
  },
  {
    id: "education",
    role: "B.Tech in Computer Science",
    org: "AVN Institute of Engineering and Technology",
    period: "8.51 / 10.0 CGPA",
    badge: "Education",
    summary:
      "Focused on clean architecture, distributed systems, database internals, and applied cybersecurity.",
    details: [
      "Core coursework across Data Structures, Algorithms, OOP, Operating Systems, and DBMS.",
      "Led a 4-engineer team on Mini-SOC and actively practices competitive programming on LeetCode.",
    ],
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
    summary:
      "Secure QR platform using FastAPI, SQLModel, PostgreSQL, and token-based intermediary redirection to neutralize phishing.",
    detailIntro:
      "A production-ready secure QR code platform designed to neutralize phishing attacks via RESTful URL validation, SQLModel persistent storage, and token-based intermediary redirection. Built with FastAPI, PostgreSQL, Docker, and Next.js.",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "SQLModel", "Docker"],
    githubUrl: "https://github.com/koushalkarthik15/QR-Code-security",
    detailUrl: "/projects/qrshield",
    metrics: [
      { value: "[TBD ms]", label: "redirect latency", note: "placeholder — add k6 / benchmark" },
      { value: "[TBD]", label: "scans validated", note: "placeholder — total / demo count" },
      { value: "[TBD]%", label: "phishing catch rate", note: "placeholder — test dataset score" },
      { value: "[TBD]", label: "unit & API tests", note: "placeholder — pytest coverage" },
    ],
    pipelineCaption: "fig. 1 — QRShield++ intermediary redirection flow (placeholder diagram)",
    pipelineSubcaption: "fastapi · postgresql + sqlmodel · docker",
    pipelineSteps: ["QR Scan", "Token Gateway", "URL Sanitizer", "Postgres Audit", "Safe Redirect"],
    modules: [
      {
        name: "API Service (FastAPI)",
        description:
          "Asynchronous REST endpoints for QR token generation, destination validation, and expiration checks.",
        href: "https://github.com/koushalkarthik15/QR-Code-security",
      },
      {
        name: "Database Layer (SQLModel)",
        description:
          "PostgreSQL persistence tracking token lifecycles, destination state, expiry timestamps, and scan audit logs.",
      },
      {
        name: "Web Client (Next.js)",
        description:
          "[Placeholder] Frontend interface for generating signed QR codes and previewing target verification status.",
      },
      {
        name: "Deployment (Docker)",
        description:
          "Containerized application setup for reproducible local runs and clean cloud deployments.",
      },
    ],
    details: [
      {
        title: "Token-based intermediary redirection",
        description:
          "QR codes never encode raw destination URLs directly. Scans hit a controlled token endpoint where the target is validated before redirecting.",
      },
      {
        title: "Schema-validated URL sanitization",
        description:
          "FastAPI and SQLModel enforce strict request/response schemas so malformed or disallowed schemes are rejected early.",
      },
      {
        title: "Persistent lifecycle & audit trail",
        description:
          "PostgreSQL stores creation time, expiry state, and scan history so compromised links can be revoked immediately.",
      },
      {
        title: "[Placeholder] Threat-feed / heuristic check",
        description:
          "Add your specific blocklist, domain reputation API, or URL heuristic scoring logic here once finalized.",
      },
    ],
    codeCaption: "Placeholder snippet — swap with your verbatim FastAPI redirect handler",
    codeSnippet: `# Placeholder — replace with your actual token redirect code
@router.get("/r/{token}")
async def resolve_qr_token(token: str, session: Session = Depends(get_session)):
    record = get_active_token(session, token)
    if not record or record.is_expired():
        raise HTTPException(status_code=404, detail="Invalid or expired QR token")
    verify_destination_safety(record.target_url)
    return RedirectResponse(url=record.target_url, status_code=302)`,
  },
  {
    slug: "mini-soc",
    title: "Mini-SOC",
    tagline: "Automated log triage and threat scoring",
    shortTitle: "Mini-SOC",
    status: "Threat ML",
    accent: "violet",
    summary:
      "Modular Security Operations Center ingesting logs, classifying threat severity with Random Forest ML, and enriching IPs via GeoLite2.",
    detailIntro:
      "A modular Security Operations Center built to ingest security logs, predict threat severity via Random Forest machine learning, and geolocate malicious activity in real time. Led a team of 4 engineers.",
    tags: ["Python", "Scikit-learn", "SQLite", "GeoLite2", "Threat ML"],
    githubUrl: "https://github.com/koushalkarthik15/SecurityOperationCenter",
    detailUrl: "/projects/mini-soc",
    metrics: [
      { value: "[TBD]%", label: "model precision", note: "placeholder — Random Forest eval" },
      { value: "[TBD]", label: "logs processed", note: "placeholder — dataset / batch size" },
      { value: "4", label: "engineers led", note: "team lead — architecture & integration" },
      { value: "[TBD]%", label: "false-positive drop", note: "placeholder — vs rule-only baseline" },
    ],
    pipelineCaption: "fig. 1 — Mini-SOC log ingestion & ML scoring pipeline (placeholder diagram)",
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
          "Scikit-learn classification model predicting attack probability and threat category with low noise.",
      },
      {
        name: "GeoLite2 Enrichment",
        description:
          "Maps raw source IPs to geographic origins to surface impossible travel and distributed brute-force bursts.",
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
      {
        title: "Weighted compound risk score",
        description:
          "Combines event frequency, payload entropy, geo-anomaly, and historical IP reputation into one triage metric.",
      },
      {
        title: "[Placeholder] Model training & evaluation notes",
        description:
          "Add dataset name, feature list, confusion matrix stats, or alert export format here when ready.",
      },
    ],
    codeCaption: "Placeholder snippet — swap with your verbatim risk-scoring logic",
    codeSnippet: `# Placeholder — replace with your actual risk scoring code
def score_event(event_features: dict, ip_geo: dict, model) -> float:
    ml_prob = model.predict_proba([vectorize(event_features)])[0][1]
    geo_penalty = 0.2 if ip_geo.get("is_anomalous") else 0.0
    freq_weight = min(0.25, event_features.get("burst_count", 0) * 0.02)
    return round(min(1.0, ml_prob + geo_penalty + freq_weight), 2)`,
  },
  {
    slug: "crisispilot",
    title: "CrisisPilot",
    tagline: "Structured crisis dispatch inside Slack",
    shortTitle: "CrisisPilot",
    status: "Backend",
    accent: "sky",
    summary:
      "Humanitarian crisis orchestration backend connecting field reports to responders via async Slack workflows and repository architecture.",
    detailIntro:
      "A modular backend platform for humanitarian disaster response and crisis incident orchestration, connecting field reports directly to dispatch teams via automated Slack workflows and environmental intelligence.",
    tags: ["Python", "FastAPI", "SQLite", "Slack API", "Clean Arch"],
    githubUrl: "https://github.com/koushalkarthik15/CrisisPilot-Slack",
    detailUrl: "/projects/crisispilot",
    metrics: [
      { value: "[TBD ms]", label: "webhook dispatch", note: "placeholder — event to Slack alert" },
      { value: "[TBD]", label: "incident modules", note: "placeholder — feature domains" },
      { value: "[TBD]", label: "API endpoints", note: "placeholder — FastAPI routes" },
      { value: "[TBD]", label: "tests passing", note: "placeholder — DI mock suite" },
    ],
    pipelineCaption: "fig. 1 — CrisisPilot incident dispatch pipeline (placeholder diagram)",
    pipelineSubcaption: "fastapi · slack webhooks · weather & mapping apis · sqlite",
    pipelineSteps: ["Field Report", "FastAPI Router", "Weather Enrich", "Repository DB", "Slack Dispatch"],
    modules: [
      {
        name: "Slack Event Layer",
        description:
          "Bidirectional Slack API webhooks letting responders escalate and update incidents directly from chat channels.",
        href: "https://github.com/koushalkarthik15/CrisisPilot-Slack",
      },
      {
        name: "Enrichment Services",
        description:
          "Integrates meteorological and mapping APIs to attach weather risks and geo-context to each ticket.",
      },
      {
        name: "Repository Pattern & SQLite",
        description:
          "Domain-isolated repositories decouple business rules from storage details for clean swapping and testing.",
      },
      {
        name: "DI Service Container",
        description:
          "Uses FastAPI dependency injection to wire services cleanly and keep unit tests isolated from external APIs.",
      },
    ],
    details: [
      {
        title: "Bidirectional Slack workflows",
        description:
          "Turns emergency alerts into actionable chat threads where dispatchers update status without switching tools.",
      },
      {
        title: "Feature-first clean architecture",
        description:
          "Separates routers, services, and repositories by domain so changes stay localized and predictable.",
      },
      {
        title: "Automated weather & map enrichment",
        description:
          "Enriches raw field coordinates with live conditions and advisories before notifying responders.",
      },
      {
        title: "[Placeholder] Retry & offline handling",
        description:
          "Add webhook signature verification, retry/backoff behavior, or Slack rate-limit details here later.",
      },
    ],
    codeCaption: "Placeholder snippet — swap with your verbatim repository / Slack handler",
    codeSnippet: `# Placeholder — replace with your actual incident dispatch code
async def handle_incident(payload: IncidentIn, repo: IncidentRepo, slack: SlackClient):
    enriched = await enrich_with_weather(payload)
    incident = repo.save(enriched)
    await slack.post_dispatch_alert(channel="#dispatch-ops", incident=incident)
    return incident`,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Python", "Java", "C", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Backend & Architecture",
    skills: [
      "FastAPI",
      "Express.js",
      "SQLModel",
      "REST API Design",
      "Repository Pattern",
      "Dependency Injection",
    ],
  },
  {
    title: "Computer Science",
    skills: [
      "Data Structures",
      "Algorithms",
      "OOP",
      "Distributed Systems",
      "System Architecture",
    ],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "Framer Motion"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "SQLite", "MongoDB"],
  },
  {
    title: "DevOps & Cloud",
    skills: [
      "Docker",
      "Git & GitHub",
      "GitHub Actions",
      "Linux",
      "Railway",
      "Vercel",
    ],
  },
  {
    title: "AI & ML",
    skills: [
      "Gemini API",
      "LangChain",
      "Scikit-learn (Random Forest)",
      "Prompt Engineering",
    ],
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
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
