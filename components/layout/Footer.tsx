import React from "react";
import { PROFILE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-20 pb-14 pt-6 px-6">
      <div
        className="max-w-[680px] mx-auto border-t pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono"
        style={{ borderColor: "var(--line)", color: "var(--faint)" }}
      >
        <span>
          © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
        </span>
        <span>Built with Next.js &amp; Resend</span>
      </div>
    </footer>
  );
}
