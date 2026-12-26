"use client";

import React, { useEffect, useState } from "react";
import { PROFILE } from "@/lib/data";

function getPhase(hour: number): string {
  if (hour >= 5 && hour < 8) return "dawn";
  if (hour >= 8 && hour < 17) return "daylight";
  if (hour >= 17 && hour < 20) return "dusk";
  return "night";
}

export default function LiveClock() {
  const [timeText, setTimeText] = useState<string>("--:--:-- IST");
  const [phase, setPhase] = useState<string>("night");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: PROFILE.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      const hourStr = new Intl.DateTimeFormat("en-GB", {
        timeZone: PROFILE.timezone,
        hour: "2-digit",
        hour12: false,
      }).format(now);
      setTimeText(`${formatted} IST`);
      setPhase(getPhase(Number.parseInt(hourStr, 10)));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="flex items-center justify-between gap-4 pb-3 mb-6 border-b text-xs font-mono tracking-wide"
      style={{ borderColor: "var(--line)", color: "var(--faint)" }}
    >
      <div className="flex items-center gap-2 min-w-0">
        <span
          className="inline-block w-1.5 h-1.5 rounded-full shrink-0"
          style={{ backgroundColor: "var(--emerald)" }}
          aria-hidden="true"
        />
        <span className="truncate">
          {PROFILE.location.split(",")[0]} · {phase}
        </span>
      </div>
      <span className="tabular-nums shrink-0">{timeText}</span>
    </div>
  );
}
