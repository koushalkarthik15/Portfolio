"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  ArrowRight,
  Copy,
  Check,
  FileText,
  Github,
  Linkedin,
  Code,
  Mail,
} from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { PROFILE, PROJECTS } from "@/lib/data";

interface CommandItem {
  id: string;
  label: string;
  group: string;
  keywords?: string;
  icon: React.ReactNode;
  action: () => void;
}

function CommandPaletteDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const items = useMemo<CommandItem[]>(() => {
    const go = (path: string) => {
      onClose();
      router.push(path);
    };
    const openExternal = (url: string) => {
      onClose();
      window.open(url, "_blank", "noopener,noreferrer");
    };

    return [
      {
        id: "nav-home",
        label: "Home",
        group: "Navigate",
        keywords: "top start bio",
        icon: <ArrowRight size={14} />,
        action: () => go("/"),
      },
      {
        id: "nav-experience",
        label: "Experience (Peaklyy)",
        group: "Navigate",
        keywords: "internship work peaklyy",
        icon: <ArrowRight size={14} />,
        action: () => go("/#experience"),
      },
      {
        id: "nav-projects",
        label: "Projects",
        group: "Navigate",
        keywords: "work featured",
        icon: <ArrowRight size={14} />,
        action: () => go("/#projects"),
      },
      {
        id: "nav-achievements",
        label: "Achievements & Education",
        group: "Navigate",
        keywords: "hackathon avn cgpa amd",
        icon: <ArrowRight size={14} />,
        action: () => go("/#achievements"),
      },
      {
        id: "nav-skills",
        label: "Technical Skills",
        group: "Navigate",
        keywords: "stack languages tools",
        icon: <ArrowRight size={14} />,
        action: () => go("/skills"),
      },
      {
        id: "nav-contact",
        label: "Contact",
        group: "Navigate",
        keywords: "message email reach",
        icon: <Mail size={14} />,
        action: () => go("/#contact"),
      },
      ...PROJECTS.map((project) => ({
        id: `proj-${project.slug}`,
        label: `Case Study: ${project.title}`,
        group: "Projects",
        keywords: project.tags.join(" "),
        icon: <ArrowRight size={14} />,
        action: () => go(project.detailUrl),
      })),
      {
        id: "action-copy-email",
        label: copied ? "Copied Email!" : `Copy Email (${PROFILE.email})`,
        group: "Actions",
        keywords: "mail address clipboard",
        icon: copied ? <Check size={14} /> : <Copy size={14} />,
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopied(true);
          setTimeout(() => {
            onClose();
          }, 600);
        },
      },
      {
        id: "link-resume",
        label: "Open Resume (Google Drive)",
        group: "Links",
        keywords: "cv pdf",
        icon: <FileText size={14} />,
        action: () => openExternal(PROFILE.resumeUrl),
      },
      {
        id: "link-github",
        label: "GitHub",
        group: "Links",
        icon: <Github size={14} />,
        action: () => openExternal(PROFILE.socials.github),
      },
      {
        id: "link-linkedin",
        label: "LinkedIn",
        group: "Links",
        icon: <Linkedin size={14} />,
        action: () => openExternal(PROFILE.socials.linkedin),
      },
      {
        id: "link-leetcode",
        label: `LeetCode (${PROFILE.socials.leetcodeHandle})`,
        group: "Links",
        icon: <Code size={14} />,
        action: () => openExternal(PROFILE.socials.leetcode),
      },
    ];
  }, [copied, onClose, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      `${item.label} ${item.group} ${item.keywords ?? ""}`.toLowerCase().includes(q)
    );
  }, [items, query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].action();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.55)", backdropFilter: "blur(3px)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg rounded-xl border overflow-hidden shadow-2xl"
        style={{ backgroundColor: "var(--panel)", borderColor: "var(--line)" }}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div
          className="flex items-center gap-3 px-4 py-3 border-b"
          style={{ borderColor: "var(--line)" }}
        >
          <Search size={16} style={{ color: "var(--faint)" }} />
          <input
            ref={inputRef}
            aria-label="Search sections, projects and actions"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to a section, project, or action..."
            className="w-full bg-transparent text-sm focus:outline-none"
            style={{ color: "var(--ink)" }}
          />
          <kbd
            className="text-[11px] font-mono px-1.5 py-0.5 rounded border shrink-0"
            style={{ borderColor: "var(--line)", color: "var(--faint)" }}
          >
            Esc
          </kbd>
        </div>

        <div className="max-h-72 overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm" style={{ color: "var(--faint)" }}>
              No matching commands found.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.action}
                  className="w-full flex items-center justify-between px-4 py-2.5 text-left text-sm transition-colors cursor-pointer"
                  style={{
                    backgroundColor: isSelected ? "var(--accent-soft)" : "transparent",
                    color: isSelected ? "var(--ink)" : "var(--soft)",
                  }}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span style={{ color: isSelected ? "var(--accent)" : "var(--faint)" }}>
                      {item.icon}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span
                    className="text-[11px] font-mono uppercase tracking-wider shrink-0 ml-3"
                    style={{ color: "var(--faint)" }}
                  >
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default function CommandPalette() {
  const { isPaletteOpen, setPaletteOpen } = useTheme();
  if (!isPaletteOpen) return null;
  return <CommandPaletteDialog onClose={() => setPaletteOpen(false)} />;
}
