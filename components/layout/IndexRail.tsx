"use client";

import React, { useEffect, useState } from "react";
import { INDEX_SECTIONS } from "@/lib/data";

export default function IndexRail() {
  const [activeId, setActiveId] = useState<string>(INDEX_SECTIONS[0].id);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    INDEX_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          }
        },
        {
          rootMargin: "-25% 0px -55% 0px",
          threshold: 0,
        }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  return (
    <aside
      aria-label="Page index"
      className="hidden xl:block fixed top-28 z-20"
      style={{ left: "calc(50% + 380px)" }}
    >
      <div
        className="text-[11px] font-mono uppercase tracking-[0.16em] mb-3"
        style={{ color: "var(--faint)" }}
      >
        Index
      </div>
      <nav className="flex flex-col space-y-2 border-l pl-4" style={{ borderColor: "var(--line)" }}>
        {INDEX_SECTIONS.map((section) => {
          const isActive = activeId === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="text-[15px] leading-snug transition-colors"
              style={{
                color: isActive ? "var(--ink)" : "var(--faint)",
                fontWeight: isActive ? 500 : 400,
              }}
            >
              {isActive && (
                <span
                  className="inline-block w-1 h-1 rounded-full mr-2 align-middle"
                  style={{ backgroundColor: "var(--accent)" }}
                  aria-hidden="true"
                />
              )}
              {section.label}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
