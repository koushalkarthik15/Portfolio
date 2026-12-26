import React from "react";
import type { ProjectItem } from "@/lib/data";

/**
 * Crisp editorial miniature preview card artwork for each project.
 */
export default function ProjectPreview({ slug }: { slug: ProjectItem["slug"] }) {
  if (slug === "qrshield") {
    return (
      <div
        className="relative w-full aspect-[16/10] overflow-hidden border-b flex items-center justify-center p-4"
        style={{
          background: "linear-gradient(135deg, #0d1914 0%, #11241c 100%)",
          borderColor: "var(--line)",
        }}
      >
        <div className="w-full max-w-[220px] rounded-lg border border-[#2a4f3c] bg-[#09120e] p-3 shadow-lg">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[10px] font-mono text-[#5ec28c]">● SAFE REDIRECT</span>
            <span className="text-[10px] font-mono text-[#7a9a8a]">/t/8f92a</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="grid grid-cols-4 gap-0.5 w-10 h-10 p-1 rounded bg-[#ece7dc] shrink-0">
              {[1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1].map((on, i) => (
                <span
                  key={i}
                  className="block rounded-[1px]"
                  style={{ backgroundColor: on ? "#0e1914" : "transparent" }}
                />
              ))}
            </div>
            <div className="min-w-0 space-y-1.5 flex-1">
              <div className="h-1.5 rounded bg-[#2a4f3c] w-full" />
              <div className="h-1.5 rounded bg-[#1d382a] w-4/5" />
              <div className="text-[10px] font-mono text-[#5ec28c]">ML Verified</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "ecosphere") {
    return (
      <div
        className="relative w-full aspect-[16/10] overflow-hidden border-b flex items-center justify-center p-4"
        style={{
          background: "linear-gradient(135deg, #0b191c 0%, #10282b 100%)",
          borderColor: "var(--line)",
        }}
      >
        <div className="w-full max-w-[220px] rounded-lg border border-[#245257] bg-[#071113] p-3 shadow-lg font-mono">
          <div className="flex items-center justify-between text-[10px] mb-2">
            <span className="text-[#5cd6c8]">ECO MAP</span>
            <span className="text-[#e8b64c]">● FIRMS</span>
          </div>
          <div className="grid grid-cols-6 gap-1 mb-2 opacity-80">
            {[
              "#163a3d", "#1c4d52", "#26686e", "#1c4d52", "#163a3d", "#122b2e",
              "#1c4d52", "#d97736", "#26686e", "#5cd6c8", "#1c4d52", "#163a3d",
              "#163a3d", "#1c4d52", "#1c4d52", "#26686e", "#e8b64c", "#163a3d",
            ].map((bg, i) => (
              <span key={i} className="h-2.5 rounded-[2px]" style={{ backgroundColor: bg }} />
            ))}
          </div>
          <div className="flex justify-between text-[10px] text-[#7ea6aa]">
            <span>Climate TRACE</span>
            <span className="text-[#5cd6c8]">Copernicus</span>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "mini-soc") {
    return (
      <div
        className="relative w-full aspect-[16/10] overflow-hidden border-b flex items-center justify-center p-4"
        style={{
          background: "linear-gradient(135deg, #161124 0%, #201836 100%)",
          borderColor: "var(--line)",
        }}
      >
        <div className="w-full max-w-[220px] rounded-lg border border-[#443466] bg-[#0f0b1a] p-3 shadow-lg font-mono">
          <div className="flex items-center justify-between text-[10px] mb-2">
            <span className="text-[#b392f0]">ALERT STREAM</span>
            <span className="px-1.5 rounded bg-[#3a1d24] text-[#e58c7c]">HIGH</span>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px]">
              <span className="text-[#a39cb8]">185.220.101.*</span>
              <span className="text-[#e58c7c]">0.94</span>
            </div>
            <div className="w-full h-1.5 rounded bg-[#241b38] overflow-hidden">
              <div className="h-full w-[92%] bg-[#b392f0]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative w-full aspect-[16/10] overflow-hidden border-b flex items-center justify-center p-4"
      style={{
        background: "linear-gradient(135deg, #0e1824 0%, #152538 100%)",
        borderColor: "var(--line)",
      }}
    >
      <div className="w-full max-w-[220px] rounded-lg border border-[#284666] bg-[#0a121c] p-3 shadow-lg font-mono">
        <div className="flex items-center justify-between text-[10px] mb-2">
          <span className="text-[#6cb6ff]">#crisis-ops</span>
          <span className="text-[#5ec28c]">● LangGraph</span>
        </div>
        <div className="space-y-1.5 text-[10px]">
          <div className="rounded bg-[#132233] border border-[#223c59] px-2 py-1 text-[#d5e4f5]">
            News · Weather · Inventory
          </div>
          <div className="flex items-center justify-between text-[#88a8c9] px-0.5">
            <span>Slack Bolt</span>
            <span className="text-[#6cb6ff]">12 tables</span>
          </div>
        </div>
      </div>
    </div>
  );
}
