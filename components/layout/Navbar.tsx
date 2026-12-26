"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Search, Menu, X } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { PROFILE } from "@/lib/data";

export default function Navbar() {
  const { theme, toggleTheme, setPaletteOpen } = useTheme();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = pathname === "/";

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors"
      style={{
        backgroundColor: "var(--navbg)",
        borderColor: "var(--line)",
      }}
    >
      <div className="max-w-[680px] mx-auto px-6 h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-4 min-w-0">
          <Link
            href="/"
            className="text-sm font-medium tracking-tight truncate transition-opacity hover:opacity-80"
            style={{ color: "var(--ink)" }}
          >
            {isHome ? PROFILE.shortName : `← ${PROFILE.shortName}`}
          </Link>
          <nav className="hidden sm:flex items-center gap-4 text-xs font-mono" style={{ color: "var(--faint)" }}>
            <Link href="/#projects" className="hover:text-[var(--ink)] transition-colors">
              Projects
            </Link>
            <Link href="/skills" className="hover:text-[var(--ink)] transition-colors">
              Skills
            </Link>
            <Link href="/#contact" className="hover:text-[var(--ink)] transition-colors">
              Contact
            </Link>
          </nav>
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

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="p-1.5 rounded-md border transition-colors cursor-pointer hover:border-[var(--accent)]"
            style={{
              backgroundColor: "var(--panel)",
              borderColor: "var(--line)",
              color: "var(--soft)",
            }}
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="sm:hidden p-1.5 rounded-md border transition-colors cursor-pointer"
            style={{
              backgroundColor: "var(--panel)",
              borderColor: "var(--line)",
              color: "var(--soft)",
            }}
          >
            {mobileOpen ? <X size={14} /> : <Menu size={14} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          className="sm:hidden border-t px-6 py-3 flex flex-col gap-2.5 text-sm"
          style={{ borderColor: "var(--line)", backgroundColor: "var(--panel)" }}
        >
          {[
            { href: "/#projects", label: "Projects" },
            { href: "/#achievements", label: "Achievements" },
            { href: "/skills", label: "Skills" },
            { href: "/#contact", label: "Contact" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-1 transition-colors"
              style={{ color: "var(--soft)" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
