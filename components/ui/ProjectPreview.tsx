import Image from "next/image";
import { ArrowDown, Cable, Database, Layers, Network } from "lucide-react";
import type { ProjectItem } from "@/lib/data";

const systems = {
  budgetatlas: {
    color: "#6fddd8",
    entry: "React chat",
    service: "FastAPI",
    branches: ["SQLite records", "ChromaDB passages"],
    caption: "Budget Atlas combines spending calculations with cited policy passages.",
  },
  qrshield: {
    color: "#69dfaf",
    entry: "Next.js and Flutter clients",
    service: "FastAPI scanner",
    branches: ["Payload checks", "URL classifier"],
    caption: "The scanner checks the decoded payload and evaluates URLs with a Random Forest model.",
  },
  crisispilot: {
    color: "#89c7ff",
    entry: "Slack interactions",
    service: "Slack Bolt and FastAPI",
    branches: ["LangGraph agents", "SQLite history"],
    caption: "Slack handlers coordinate specialist agents and store incident history through SQLAlchemy.",
  },
  ecosphere: {
    color: "#6fddd8",
    entry: "Next.js dashboard",
    service: "FastAPI data service",
    branches: ["Climate TRACE", "FIRMS", "Copernicus"],
    caption: "The dashboard brings together emissions estimates, fire detections and satellite data.",
  },
};

export default function ProjectPreview({
  slug,
  detail = false,
}: {
  slug: ProjectItem["slug"];
  detail?: boolean;
}) {
  if (slug === "budgetatlas" && detail) {
    return (
      <a href="/budgetatlas-architecture.svg" target="_blank" rel="noopener noreferrer" className="block">
        <Image src="/budgetatlas-architecture.svg" width={773} height={865}
          alt="Budget Atlas UML showing React, FastAPI, spending calculations and policy retrieval"
          className="w-full h-auto rounded-lg bg-white" />
        <span className="mt-2 block text-sm">Open the full-size UML diagram ↗</span>
      </a>
    );
  }

  if (slug === "mini-soc") {
    return (
      <div className="relative w-full aspect-[16/10] bg-[#03101c]">
        <Image
          src="/mini-soc-dashboard.png"
          alt="Mini-SOC dashboard with a threat map and network event stream"
          fill
          sizes="(max-width: 640px) 95vw, 330px"
          className="object-contain"
        />
      </div>
    );
  }

  const { color, entry, service, branches, caption } = systems[slug];
  return (
    <figure
      className={`flex flex-col items-center justify-center w-full px-3 text-slate-100 ${detail ? "rounded-xl py-7 text-sm" : "aspect-[16/10] py-3 text-xs"}`}
      style={{ background: `radial-gradient(ellipse at top, ${color}21, transparent 75%), #09111d` }}
    >
      <div className="flex items-center gap-2">
        <Layers size={15} color={color} /> {entry}
      </div>
      <ArrowDown size={17} className="my-1" color={color} />
      <div className="flex items-center gap-2 rounded-lg border px-3 py-2" style={{ borderColor: color, color, background: color + "12" }}>
        <Network size={16} /> {service}
      </div>
      <div className="w-px h-3 bg-slate-500" />
      <div className="flex w-full max-w-md">
        {branches.map((name, index) => (
          <div key={name} className="flex-1 flex flex-col items-center px-0.5 relative">
            <div className="absolute h-px bg-slate-500 top-0" style={{ left: index ? 0 : "50%", right: index === branches.length - 1 ? "50%" : 0 }} />
            <div className="h-3 w-px bg-slate-500" />
            <div className={`flex flex-col h-full items-center text-center gap-1 w-full rounded-md bg-white/5 py-2 ${detail ? "text-xs" : "text-[11px]"}`}>
              {slug === "ecosphere" || name.includes("SQLite") ? <Database size={14} color={color} /> : <Cable size={14} color={color} />}
              {name}
            </div>
          </div>
        ))}
      </div>
      {detail && <figcaption className="mt-5 max-w-md text-center text-sm text-slate-300">{caption}</figcaption>}
    </figure>
  );
}
