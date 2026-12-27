"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronRight,
  Copy,
  Check,
  Send,
  Search,
  Mail,
  FileText,
  Github,
  Linkedin,
  Code,
} from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import HyderabadSkyline from "@/components/ui/HyderabadSkyline";
import ProjectPreview from "@/components/ui/ProjectPreview";
import IndexRail from "@/components/layout/IndexRail";
import { useTheme } from "@/components/providers/ThemeProvider";
import {
  ACHIEVEMENTS,
  EXPERIENCE,
  FEATURED_PROJECTS,
  PROFILE,
  SKILL_CATEGORIES,
  type ProjectAccent,
} from "@/lib/data";

function accentDotColor(accent: ProjectAccent) {
  if (accent === "emerald") return "var(--emerald)";
  if (accent === "violet") return "var(--violet)";
  if (accent === "teal") return "#5cd6c8";
  return "var(--sky)";
}

export default function HomeClient() {
  const { setPaletteOpen } = useTheme();
  const [formData, setFormData] = useState({
    email: "",
    subject: "",
    body: "",
    website: "", // honeypot
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
        success?: boolean;
      };

      if (response.ok && payload.success) {
        setStatus("success");
        setFormData({ email: "", subject: "", body: "", website: "" });
        setTimeout(() => setStatus("idle"), 4500);
      } else {
        setStatus("error");
        setErrorMessage(
          payload.error || "Could not send message. Please email me directly."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again or email me directly.");
    }
  };

  return (
    <div className="relative">
      <IndexRail />

      <div className="max-w-[680px] mx-auto px-6 sm:px-8 pt-10 pb-10">
        {/* Top Pixel-Art Hyderabad Skyline Banner + Live IST Clock */}
        <HyderabadSkyline />

        {/* HERO / IDENTITY (No top navbar — Ctrl K + theme toggle live here) */}
        <section className="pb-14 border-b" style={{ borderColor: "var(--line)" }}>
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3.5 min-w-0">
              <Avatar />
              <div className="min-w-0">
                <h1
                  className="text-[28px] sm:text-[32px] font-medium leading-[1.12] tracking-[-0.03em] text-balance"
                  style={{ color: "var(--ink)" }}
                >
                  {PROFILE.name}
                </h1>
                <p className="text-[14px] mt-0.5" style={{ color: "var(--faint)" }}>
                  {PROFILE.role} &middot; {PROFILE.location}
                </p>
              </div>
            </div>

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

          <p
            className="text-[18px] leading-[1.5] mb-5 font-medium"
            style={{ color: "var(--ink)" }}
          >
            I build software across the stack, from user interfaces and APIs to machine learning models. I have built tools that help people check QR links, coordinate incident response and explore environmental data.
          </p>

          <ul
            className="space-y-2.5 text-[16px] leading-[1.6] list-disc pl-5 marker:text-[var(--faint)]"
            style={{ color: "var(--soft)" }}
          >
            <li>
              Web Development Intern at <span className="hl-mark">Peaklyy</span>{" "}
              working with Next.js, NestJS APIs and Playwright.
            </li>
            <li>
              B.Tech in Computer Science at AVN Institute (
              <span className="hl-mark">8.51 / 10.0</span> CGPA, 2027 expected).
            </li>
            <li>
              Led teams to the <span className="hl-mark">regional top 10</span> at the AMD Ryzen
              Slingshot National Hackathon and{" "}
              <span className="hl-mark">First Place</span> at Mind Marathon (AI &amp;
              Data Science).
            </li>
          </ul>

          {/* Primary CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3 text-[14px]">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border font-medium transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--ink)",
                borderColor: "var(--ink)",
                color: "var(--paper)",
              }}
            >
              <Mail size={14} />
              Contact me
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border font-medium transition-colors hover:border-[var(--accent)]"
              style={{
                backgroundColor: "var(--panel)",
                borderColor: "var(--line)",
                color: "var(--ink)",
              }}
            >
              <FileText size={14} />
              View resume
            </a>
          </div>

          {/* Quiet bordered social pills matching reference */}
          <div className="mt-5">
            <p className="text-xs mb-2.5" style={{ color: "var(--faint)" }}>
              Find me online
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border transition-colors hover:border-[var(--accent)]"
                style={{
                  backgroundColor: "var(--panel)",
                  borderColor: "var(--line)",
                  color: "var(--ink)",
                }}
              >
                <Github size={13} /> GitHub
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border transition-colors hover:border-[var(--accent)]"
                style={{
                  backgroundColor: "var(--panel)",
                  borderColor: "var(--line)",
                  color: "var(--ink)",
                }}
              >
                <Linkedin size={13} /> LinkedIn
              </a>
              <a
                href={PROFILE.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border transition-colors hover:border-[var(--accent)]"
                style={{
                  backgroundColor: "var(--panel)",
                  borderColor: "var(--line)",
                  color: "var(--ink)",
                }}
              >
                <Code size={13} /> LeetCode
              </a>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          id="experience"
          className="scroll-mt-12 py-14 border-b"
          style={{ borderColor: "var(--line)" }}
        >
          <h2
            className="text-[24px] font-medium tracking-[-0.02em] mb-6"
            style={{ color: "var(--ink)" }}
          >
            Experience
          </h2>

          <div
            className="divide-y border-y"
            style={{ borderColor: "var(--line)" }}
          >
            {EXPERIENCE.map((exp) => (
              <details
                key={exp.id}
                open={exp.defaultOpen}
                className="group py-4"
                style={{ borderColor: "var(--line)" }}
              >
                <summary className="flex items-start justify-between gap-4 cursor-pointer list-none">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <ChevronRight
                      size={16}
                      className="mt-1 shrink-0 transition-transform duration-200 group-open:rotate-90"
                      style={{ color: "var(--faint)" }}
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="text-[17px] font-medium"
                          style={{ color: "var(--ink)" }}
                        >
                          {exp.company}
                        </span>
                        <span
                          className="text-[11px] font-mono px-1.5 py-0.5 rounded border"
                          style={{
                            borderColor: "var(--line)",
                            color: "var(--soft)",
                          }}
                        >
                          {exp.location}
                        </span>
                      </div>
                      <p className="text-[14px] mt-0.5" style={{ color: "var(--faint)" }}>
                        {exp.role}
                      </p>
                    </div>
                  </div>
                  <span
                    className="text-xs font-mono tabular-nums shrink-0 pt-1"
                    style={{ color: "var(--faint)" }}
                  >
                    {exp.period}
                  </span>
                </summary>

                <ul
                  className="pl-6 mt-3 space-y-2 text-[15px] leading-[1.6]"
                  style={{ color: "var(--soft)" }}
                >
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span style={{ color: "var(--faint)" }}>–</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </section>

        {/* PROJECTS (2-column preview cards matching screenshot 2) */}
        <section
          id="projects"
          className="scroll-mt-12 py-14 border-b"
          style={{ borderColor: "var(--line)" }}
        >
          <h2
            className="text-[24px] font-medium tracking-[-0.02em] mb-6"
            style={{ color: "var(--ink)" }}
          >
            Projects
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FEATURED_PROJECTS.map((project) => (
              <article
                key={project.slug}
                className="group flex flex-col rounded-xl border overflow-hidden transition-colors hover:border-[var(--accent)]"
                style={{
                  backgroundColor: "var(--panel)",
                  borderColor: "var(--line)",
                }}
              >
                <Link href={project.detailUrl} aria-label={`View ${project.title} case study`} className="block">
                  <ProjectPreview slug={project.slug} />
                </Link>

                <div className="flex flex-col flex-1 p-4">
                  <div className="flex items-center flex-wrap gap-2 mb-2">
                    <h3
                      className="text-[19px] font-medium tracking-[-0.01em]"
                      style={{ color: "var(--ink)" }}
                    >
                      <Link
                        href={project.detailUrl}
                        className="hover:underline underline-offset-4 decoration-[var(--accent)]"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <span
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2 py-0.5 rounded-full border"
                      style={{
                        borderColor: "var(--line)",
                        color: "var(--soft)",
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: accentDotColor(project.accent) }}
                        aria-hidden="true"
                      />
                      {project.status}
                    </span>
                  </div>

                  <p
                    className="text-[14px] leading-[1.55] mb-4"
                    style={{ color: "var(--soft)" }}
                  >
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2 py-0.5 rounded border"
                        style={{
                          borderColor: "var(--line)",
                          color: "var(--faint)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-2">
                    <Link
                      href={project.detailUrl}
                      className="inline-flex items-center gap-1 text-[13px] font-medium transition-colors group-hover:text-[var(--accent)]"
                      style={{ color: "var(--ink)" }}
                    >
                      View project <ArrowUpRight size={13} />
                    </Link>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="transition-colors hover:text-[var(--ink)]"
                      style={{ color: "var(--faint)" }}
                    >
                      <Github size={14} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-4 flex justify-end">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="All work on GitHub"
              className="inline-flex items-center gap-1.5 py-1 text-sm text-[var(--soft)] hover:text-[var(--ink)]"
            >
              <Github size={15} aria-hidden="true" />
              All work
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* ACHIEVEMENTS & EDUCATION */}
        <section
          id="achievements"
          className="scroll-mt-12 py-14 border-b"
          style={{ borderColor: "var(--line)" }}
        >
          <h2
            className="text-[24px] font-medium tracking-[-0.02em] mb-6"
            style={{ color: "var(--ink)" }}
          >
            Education &amp; Honors
          </h2>

          <div
            className="divide-y border-y"
            style={{ borderColor: "var(--line)" }}
          >
            {ACHIEVEMENTS.map((item) => (
              <details
                key={item.id}
                open={item.defaultOpen}
                className="group py-4"
                style={{ borderColor: "var(--line)" }}
              >
                <summary className="flex items-start justify-between gap-4 cursor-pointer list-none">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <ChevronRight
                      size={16}
                      className="mt-1 shrink-0 transition-transform duration-200 group-open:rotate-90"
                      style={{ color: "var(--faint)" }}
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="text-[17px] font-medium"
                          style={{ color: "var(--ink)" }}
                        >
                          {item.role}
                        </span>
                        <span
                          className="text-[11px] font-mono px-1.5 py-0.5 rounded border"
                          style={{
                            borderColor: "var(--line)",
                            color: "var(--accent)",
                            backgroundColor: "var(--accent-soft)",
                          }}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-[14px] mt-0.5" style={{ color: "var(--faint)" }}>
                        {item.org}
                      </p>
                    </div>
                  </div>
                  <span
                    className="text-xs font-mono tabular-nums shrink-0 pt-1"
                    style={{ color: "var(--faint)" }}
                  >
                    {item.period}
                  </span>
                </summary>

                <div
                  className="pl-6 mt-3 space-y-2 text-[15px] leading-[1.6]"
                  style={{ color: "var(--soft)" }}
                >
                  <p>{item.summary}</p>
                  {item.details.length > 0 && (
                    <ul className="space-y-1.5">
                      {item.details.map((detail) => (
                        <li key={detail} className="flex gap-2">
                          <span style={{ color: "var(--faint)" }}>–</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section
          id="skills"
          className="scroll-mt-12 py-14 border-b"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="flex items-baseline justify-between mb-6">
            <h2
              className="text-[24px] font-medium tracking-[-0.02em]"
              style={{ color: "var(--ink)" }}
            >
              Skills
            </h2>
            <Link
              href="/skills"
              className="inline-flex items-center gap-1 text-xs font-mono underline underline-offset-4 decoration-[var(--line)] hover:decoration-[var(--accent)] transition-colors"
              style={{ color: "var(--soft)" }}
            >
              View all skills <ArrowUpRight size={12} />
            </Link>
          </div>

          <dl className="divide-y" style={{ borderColor: "var(--line)" }}>
            {SKILL_CATEGORIES.map((cat) => (
              <div
                key={cat.title}
                className="py-3 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-4"
                style={{ borderColor: "var(--line)" }}
              >
                <dt
                  className="text-xs font-mono uppercase tracking-wider pt-0.5"
                  style={{ color: "var(--faint)" }}
                >
                  {cat.title}
                </dt>
                <dd className="text-[15px]" style={{ color: "var(--soft)" }}>
                  {cat.skills.join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-12 pt-14">
          <h2
            className="text-[24px] font-medium tracking-[-0.02em] mb-3"
            style={{ color: "var(--ink)" }}
          >
            Contact
          </h2>
          <p className="text-[16px] leading-[1.6] mb-5" style={{ color: "var(--soft)" }}>
            I am open to software roles, internships and collaborations. Email me directly or use the form below.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-8 text-xs font-mono">
            <a
              href={`mailto:${PROFILE.email}`}
              className="underline underline-offset-4 decoration-[var(--line)] hover:decoration-[var(--accent)] transition-colors"
              style={{ color: "var(--ink)" }}
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border cursor-pointer transition-colors hover:border-[var(--accent)]"
              style={{
                backgroundColor: "var(--panel)",
                borderColor: "var(--line)",
                color: copiedEmail ? "var(--emerald)" : "var(--soft)",
              }}
            >
              {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
              {copiedEmail ? "Copied" : "Copy"}
            </button>
          </div>

          <form
            onSubmit={handleSend}
            className="rounded-lg border p-5 space-y-4"
            style={{
              backgroundColor: "var(--panel)",
              borderColor: "var(--line)",
            }}
          >
            {/* Honeypot anti-spam field */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-mono uppercase tracking-wider mb-1.5"
                  style={{ color: "var(--faint)" }}
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-md border px-3 py-2 text-sm bg-transparent focus:outline-none focus:border-[var(--accent)] transition-colors"
                  style={{ borderColor: "var(--line)", color: "var(--ink)" }}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] font-mono uppercase tracking-wider mb-1.5"
                  style={{ color: "var(--faint)" }}
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  required
                  type="text"
                  maxLength={140}
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="Role / Collaboration / Hello"
                  className="w-full rounded-md border px-3 py-2 text-sm bg-transparent focus:outline-none focus:border-[var(--accent)] transition-colors"
                  style={{ borderColor: "var(--line)", color: "var(--ink)" }}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-body"
                className="block text-[11px] font-mono uppercase tracking-wider mb-1.5"
                style={{ color: "var(--faint)" }}
              >
                Message
              </label>
              <textarea
                id="contact-body"
                required
                rows={4}
                maxLength={3000}
                value={formData.body}
                onChange={(e) =>
                  setFormData({ ...formData, body: e.target.value })
                }
                placeholder="Write your message here..."
                className="w-full rounded-md border px-3 py-2 text-sm bg-transparent focus:outline-none focus:border-[var(--accent)] transition-colors resize-y"
                style={{ borderColor: "var(--line)", color: "var(--ink)" }}
              />
            </div>

            {status === "error" && (
              <div
                role="alert"
                className="rounded-md border px-3 py-2 text-xs font-mono"
                style={{
                  backgroundColor: "var(--danger-bg)",
                  borderColor: "var(--danger-line)",
                  color: "var(--danger)",
                }}
              >
                {errorMessage}
              </div>
            )}

            {status === "success" && (
              <div
                role="status"
                className="rounded-md border px-3 py-2 text-xs font-mono"
                style={{
                  backgroundColor: "var(--emerald-bg)",
                  borderColor: "var(--emerald-line)",
                  color: "var(--emerald)",
                }}
              >
                Thank you for getting in touch.
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-md border text-sm font-medium transition-opacity cursor-pointer disabled:opacity-60 hover:opacity-90"
              style={{
                backgroundColor: "var(--ink)",
                borderColor: "var(--ink)",
                color: "var(--paper)",
              }}
            >
              <Send size={14} />
              {status === "sending" ? "Sending..." : "Send message"}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
