"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  Search,
} from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import { useTheme } from "@/components/providers/ThemeProvider";
import {
  getNextProject,
  PROFILE,
  type ProjectAccent,
  type ProjectItem,
} from "@/lib/data";

function accentColor(accent: ProjectAccent) {
  if (accent === "emerald") return "var(--emerald)";
  if (accent === "violet") return "var(--violet)";
  if (accent === "teal") return "#5cd6c8";
  return "var(--sky)";
}

export default function ProjectCaseStudy({ project }: { project: ProjectItem }) {
  const { setPaletteOpen } = useTheme();
  const nextProject = getNextProject(project.slug);
  const color = accentColor(project.accent);

  return (
    <article className="max-w-[680px] mx-auto px-6 sm:px-8 pt-8 pb-10">
      {/* Quiet top identity utility strip (matches case-study screenshot) */}
      <div
        className="flex items-center justify-between gap-4 pb-5 mb-10 border-b"
        style={{ borderColor: "var(--line)" }}
      >
        <Link href="/" className="flex items-center gap-2.5 min-w-0">
          <Avatar className="!w-7 !h-7" />
          <span
            className="text-sm font-medium truncate"
            style={{ color: "var(--ink)" }}
          >
            {PROFILE.shortName}
          </span>
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label="Open command palette"
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-mono transition-colors cursor-pointer hover:border-[var(--accent)]"
            style={{
              backgroundColor: "var(--panel)",
              borderColor: "var(--line)",
              color: "var(--soft)",
            }}
          >
            <Search size={12} />
            <span className="hidden sm:inline">Ctrl K</span>
          </button>
        </div>
      </div>

      {/* Back link + Title Header */}
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 text-xs font-mono mb-4 transition-colors hover:text-[var(--ink)]"
        style={{ color: "var(--faint)" }}
      >
        <ArrowLeft size={13} />
        Work
      </Link>

      <header className="mb-12">
        <h1
          className="text-[36px] sm:text-[42px] font-medium leading-[1.08] tracking-[-0.03em] mb-2"
          style={{ color: "var(--ink)" }}
        >
          {project.title}
        </h1>
        <p className="text-[17px] italic mb-5" style={{ color: "var(--faint)" }}>
          {project.tagline}
        </p>
        <p
          className="text-[16px] leading-[1.65] mb-6"
          style={{ color: "var(--soft)" }}
        >
          {project.detailIntro}
        </p>

        <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border font-medium transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "var(--ink)",
              borderColor: "var(--ink)",
              color: "var(--paper)",
            }}
          >
            <Github size={13} />
            repository
            <ArrowUpRight size={12} />
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border font-medium transition-colors hover:border-[var(--accent)]"
              style={{
                backgroundColor: "var(--panel)",
                borderColor: "var(--line)",
                color: "var(--ink)",
              }}
            >
              live demo
              <ArrowUpRight size={12} />
            </a>
          )}
        </div>
      </header>

      {/* NUMBERS (2-column metric cards matching screenshot 1) */}
      <section className="mb-14">
        <h2
          className="text-[22px] font-medium tracking-[-0.02em] mb-1"
          style={{ color: "var(--ink)" }}
        >
          Numbers
        </h2>
        <p className="text-[13px] italic mb-5" style={{ color: "var(--faint)" }}>
          Measured, not imagined — placeholders until you fill in your real stats
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border p-4"
              style={{
                backgroundColor: "var(--panel)",
                borderColor: "var(--line)",
              }}
            >
              <div
                className="text-[28px] font-medium leading-tight tracking-[-0.02em] tabular-nums mb-1"
                style={{ color: "var(--ink)" }}
              >
                {metric.value}
              </div>
              <div className="text-[13px]" style={{ color: "var(--soft)" }}>
                {metric.label}
              </div>
              <div className="text-[12px] mt-0.5" style={{ color: "var(--faint)" }}>
                {metric.note}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* THE PIPELINE (framed placeholder diagram matching screenshot 2) */}
      <section className="mb-14">
        <h2
          className="text-[22px] font-medium tracking-[-0.02em] mb-1"
          style={{ color: "var(--ink)" }}
        >
          The pipeline
        </h2>
        <p className="text-[13px] italic mb-5" style={{ color: "var(--faint)" }}>
          Replace this placeholder flow with an architecture diagram image later
        </p>

        <figure
          className="rounded-xl border p-5"
          style={{
            backgroundColor: "var(--panel)",
            borderColor: "var(--line)",
          }}
        >
          <div className="flex flex-wrap items-center justify-center gap-2 py-8 px-2 rounded-lg border border-dashed" style={{ borderColor: "var(--line)", backgroundColor: "var(--paper)" }}>
            {project.pipelineSteps.map((step, i) => (
              <React.Fragment key={step}>
                <div
                  className="px-3 py-2 rounded-md border text-xs font-mono"
                  style={{
                    backgroundColor: "var(--panel)",
                    borderColor: i === 1 || i === 3 ? color : "var(--line)",
                    color: "var(--ink)",
                  }}
                >
                  {step}
                </div>
                {i < project.pipelineSteps.length - 1 && (
                  <span className="text-xs font-mono" style={{ color: "var(--faint)" }}>
                    →
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
          <figcaption className="mt-4 space-y-0.5 text-[12px] font-mono">
            <div style={{ color: "var(--soft)" }}>{project.pipelineCaption}</div>
            <div style={{ color: "var(--faint)" }}>{project.pipelineSubcaption}</div>
          </figcaption>
        </figure>
      </section>

      {/* MODULES / SUBSYSTEMS (2-column grid matching screenshot 2) */}
      <section className="mb-14">
        <h2
          className="text-[22px] font-medium tracking-[-0.02em] mb-1"
          style={{ color: "var(--ink)" }}
        >
          Architecture components
        </h2>
        <p className="text-[13px] italic mb-5" style={{ color: "var(--faint)" }}>
          Each subsystem cleanly separated by responsibility
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {project.modules.map((mod) => (
            <div
              key={mod.name}
              className="rounded-xl border p-4 flex flex-col"
              style={{
                backgroundColor: "var(--panel)",
                borderColor: "var(--line)",
              }}
            >
              <div className="mb-2">
                {mod.href ? (
                  <a
                    href={mod.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[14px] font-medium underline underline-offset-4 decoration-[var(--line)] hover:decoration-[var(--accent)]"
                    style={{ color: "var(--ink)" }}
                  >
                    {mod.name} <ArrowUpRight size={12} />
                  </a>
                ) : (
                  <span
                    className="text-[14px] font-medium"
                    style={{ color: "var(--ink)" }}
                  >
                    {mod.name}
                  </span>
                )}
              </div>
              <p className="text-[13px] leading-[1.6]" style={{ color: "var(--soft)" }}>
                {mod.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* DETAILS (hairline-divided list card matching screenshot 3) */}
      <section className="mb-14">
        <h2
          className="text-[22px] font-medium tracking-[-0.02em] mb-1"
          style={{ color: "var(--ink)" }}
        >
          Details
        </h2>
        <p className="text-[13px] italic mb-5" style={{ color: "var(--faint)" }}>
          The engineering decisions that don&apos;t show up in a demo
        </p>

        <div
          className="rounded-xl border divide-y overflow-hidden"
          style={{
            backgroundColor: "var(--panel)",
            borderColor: "var(--line)",
          }}
        >
          {project.details.map((detail) => (
            <div
              key={detail.title}
              className="p-4 text-[14px] leading-[1.6]"
              style={{ borderColor: "var(--line)", color: "var(--soft)" }}
            >
              <strong className="font-medium" style={{ color: "var(--ink)" }}>
                {detail.title}
              </strong>{" "}
              — {detail.description}
            </div>
          ))}
        </div>
      </section>

      {/* FROM THE CODE (terminal code block matching screenshot 4) */}
      <section className="mb-14">
        <h2
          className="text-[22px] font-medium tracking-[-0.02em] mb-1"
          style={{ color: "var(--ink)" }}
        >
          From the code
        </h2>
        <p className="text-[13px] italic mb-5" style={{ color: "var(--faint)" }}>
          {project.codeCaption}
        </p>

        <pre
          className="rounded-xl border p-5 overflow-x-auto text-[12px] leading-[1.65] font-mono"
          style={{
            backgroundColor: "#0a0b0e",
            borderColor: "var(--line)",
            color: "#e7e1d6",
          }}
        >
          <code>{project.codeSnippet}</code>
        </pre>
      </section>

      {/* Bottom next-project navigation (matching screenshot 4) */}
      <div
        className="pt-8 border-t flex flex-wrap items-center gap-3 text-xs font-mono"
        style={{ borderColor: "var(--line)" }}
      >
        <Link
          href={nextProject.detailUrl}
          className="px-4 py-2 rounded-md border font-medium transition-opacity hover:opacity-90"
          style={{
            backgroundColor: "var(--ink)",
            borderColor: "var(--ink)",
            color: "var(--paper)",
          }}
        >
          {nextProject.title}
        </Link>
        <Link
          href="/#projects"
          className="px-4 py-2 rounded-md border font-medium transition-colors hover:border-[var(--accent)]"
          style={{
            backgroundColor: "var(--panel)",
            borderColor: "var(--line)",
            color: "var(--ink)",
          }}
        >
          All work
        </Link>
      </div>
    </article>
  );
}
