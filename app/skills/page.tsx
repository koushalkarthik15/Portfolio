import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  PROFILE,
  SKILL_CATEGORIES,
  SPOKEN_LANGUAGES,
} from "@/lib/data";

export const metadata = {
  title: "Technical skills",
  description: "Languages, frameworks and tools I use across software development, machine learning and testing.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <div className="max-w-[680px] mx-auto px-6 sm:px-8 pt-12 pb-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-mono mb-8 transition-colors hover:text-[var(--ink)]"
        style={{ color: "var(--faint)" }}
      >
        <ArrowLeft size={13} />
        Back home
      </Link>

      <header className="pb-8 border-b" style={{ borderColor: "var(--line)" }}>
        <div
          className="text-[11px] font-mono uppercase tracking-[0.16em] mb-2"
          style={{ color: "var(--accent)" }}
        >
          Skill Taxonomy
        </div>
        <h1
          className="text-[32px] font-medium leading-[1.15] tracking-[-0.03em] mb-3"
          style={{ color: "var(--ink)" }}
        >
          Technical Skills
        </h1>
        <p className="text-[16px] leading-[1.6]" style={{ color: "var(--soft)" }}>
          Languages and tools I use to build APIs, train classifiers and test web applications.
        </p>
      </header>

      <div className="divide-y" style={{ borderColor: "var(--line)" }}>
        {SKILL_CATEGORIES.map((category) => (
          <section
            key={category.title}
            className="py-6"
            style={{ borderColor: "var(--line)" }}
          >
            <h2
              className="text-[17px] font-medium mb-3"
              style={{ color: "var(--ink)" }}
            >
              {category.title}
            </h2>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs font-mono px-2.5 py-1 rounded border"
                  style={{
                    backgroundColor: "var(--panel)",
                    borderColor: "var(--line)",
                    color: "var(--soft)",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section
        className="mt-6 pt-8 border-t grid grid-cols-1 sm:grid-cols-2 gap-6"
        style={{ borderColor: "var(--line)" }}
      >
        <div>
          <h3 className="text-[16px] font-medium mb-2" style={{ color: "var(--ink)" }}>
            Languages Spoken
          </h3>
          <p className="text-[14px]" style={{ color: "var(--soft)" }}>
            {SPOKEN_LANGUAGES.join(" · ")}
          </p>
        </div>

        <div>
          <h3 className="text-[16px] font-medium mb-2" style={{ color: "var(--ink)" }}>
            Competitive Programming
          </h3>
          <a
            href={PROFILE.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-mono underline underline-offset-4 decoration-[var(--line)] hover:decoration-[var(--accent)]"
            style={{ color: "var(--accent)" }}
          >
            LeetCode ({PROFILE.socials.leetcodeHandle}) <ArrowUpRight size={12} />
          </a>
        </div>
      </section>
    </div>
  );
}
