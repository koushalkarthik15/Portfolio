"use client";

import React, { useEffect, useState } from "react";
import { PROFILE } from "@/lib/data";

type DayPhase = "dawn" | "daylight" | "dusk" | "night";

function getPhase(hour: number): DayPhase {
  if (hour >= 5 && hour < 8) return "dawn";
  if (hour >= 8 && hour < 17) return "daylight";
  if (hour >= 17 && hour < 20) return "dusk";
  return "night";
}

interface SkyTheme {
  sky1: string;
  sky2: string;
  sky3: string;
  sky4: string;
  orb: string;
  isNight: boolean;
  cityFar: string;
  cityMid: string;
  cityLit: string;
  stoneMain: string;
  stoneLight: string;
  stoneDark: string;
  rockMid: string;
  rockDark: string;
  rockLight: string;
  grass: string;
  leafDark: string;
  leafLight: string;
}

const THEMES: Record<DayPhase, SkyTheme> = {
  dawn: {
    sky1: "#252946",
    sky2: "#54476e",
    sky3: "#9e6b7c",
    sky4: "#e09f74",
    orb: "#ffe2a6",
    isNight: true,
    cityFar: "#7c677d",
    cityMid: "#5b4f69",
    cityLit: "#f7d494",
    stoneMain: "#c9ab99",
    stoneLight: "#e3cbb9",
    stoneDark: "#6d5852",
    rockMid: "#876351",
    rockDark: "#4a332b",
    rockLight: "#b58b6f",
    grass: "#cfa25f",
    leafDark: "#243b2c",
    leafLight: "#46694a",
  },
  daylight: {
    sky1: "#5895de",
    sky2: "#79b0eb",
    sky3: "#a4caf2",
    sky4: "#d5e7fa",
    orb: "#fff09c",
    isNight: false,
    cityFar: "#9ab2cc",
    cityMid: "#788fa8",
    cityLit: "#e4eef7",
    stoneMain: "#d8c4b4",
    stoneLight: "#ede0d4",
    stoneDark: "#705d52",
    rockMid: "#946f55",
    rockDark: "#543b2c",
    rockLight: "#bf9775",
    grass: "#c99f4f",
    leafDark: "#2d4c2f",
    leafLight: "#58804a",
  },
  dusk: {
    sky1: "#181c36",
    sky2: "#3b3257",
    sky3: "#7c4966",
    sky4: "#c97d5b",
    orb: "#ffd596",
    isNight: true,
    cityFar: "#5e4c66",
    cityMid: "#3e344a",
    cityLit: "#f5c47a",
    stoneMain: "#b59684",
    stoneLight: "#d4b7a3",
    stoneDark: "#4d3c37",
    rockMid: "#734e3e",
    rockDark: "#3a251f",
    rockLight: "#a1755a",
    grass: "#bf8f4f",
    leafDark: "#1c2c24",
    leafLight: "#364f3b",
  },
  night: {
    sky1: "#0c1020",
    sky2: "#161d33",
    sky3: "#282c47",
    sky4: "#463a52",
    orb: "#ece7dc",
    isNight: true,
    cityFar: "#2d324a",
    cityMid: "#1e2236",
    cityLit: "#e8b64c",
    stoneMain: "#8f7d72",
    stoneLight: "#ad9b8e",
    stoneDark: "#302826",
    rockMid: "#523d33",
    rockDark: "#261b17",
    rockLight: "#785c4c",
    grass: "#8f6f42",
    leafDark: "#121c18",
    leafLight: "#25362c",
  },
};

/**
 * True chunky 16-bit SVG pixel-art banner of Golconda Fort overlooking Hyderabad:
 * - Foreground left: iconic twin-minaret stone mosque with lattice arches
 * - Top-left: overhanging pixel tree branch
 * - Center/right: weathered granite fort ramparts + golden grass
 * - Background: sprawling hazy pixel Hyderabad city skyline
 * - Dynamic IST sky bands + live ticking clock
 */
export default function HyderabadSkyline() {
  const [timeText, setTimeText] = useState("--:--:-- IST");
  const [phase, setPhase] = useState<DayPhase>("night");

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

  const t = THEMES[phase];

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border mb-7 select-none"
      style={{ borderColor: "var(--line)" }}
    >
      <svg
        viewBox="0 0 160 52"
        className="w-full h-auto block pixelated"
        shapeRendering="crispEdges"
        aria-label={`Pixel art Golconda Fort overlooking Hyderabad during ${phase}`}
      >
        {/* === Dithered horizontal pixel sky bands === */}
        <rect x="0" y="0" width="160" height="10" fill={t.sky1} />
        <rect x="0" y="10" width="160" height="8" fill={t.sky2} />
        <rect x="0" y="18" width="160" height="6" fill={t.sky3} />
        <rect x="0" y="24" width="160" height="6" fill={t.sky4} />

        {/* Subtle pixel dither rows between sky bands */}
        {Array.from({ length: 40 }).map((_, i) => (
          <React.Fragment key={`d${i}`}>
            <rect x={i * 4} y="9" width="2" height="1" fill={t.sky2} />
            <rect x={i * 4 + 2} y="17" width="2" height="1" fill={t.sky3} />
            <rect x={i * 4} y="23" width="2" height="1" fill={t.sky4} />
          </React.Fragment>
        ))}

        {/* === Stars / Crescent Moon (or Sun + clouds in daylight) === */}
        {t.isNight ? (
          <>
            <rect x="130" y="6" width="5" height="6" fill={t.orb} />
            <rect x="129" y="7" width="7" height="4" fill={t.orb} />
            <rect x="129" y="6" width="4" height="5" fill={t.sky1} />
            <rect x="128" y="7" width="3" height="3" fill={t.sky1} />

            <rect x="52" y="4" width="1" height="1" fill="#ece7dc" opacity="0.8" />
            <rect x="68" y="8" width="1" height="1" fill="#e8b64c" opacity="0.85" />
            <rect x="82" y="3" width="1" height="1" fill="#ece7dc" opacity="0.7" />
            <rect x="97" y="6" width="1" height="1" fill="#ece7dc" opacity="0.75" />
            <rect x="112" y="4" width="1" height="1" fill="#e8b64c" opacity="0.8" />
            <rect x="148" y="5" width="1" height="1" fill="#ece7dc" opacity="0.7" />
            <rect x="142" y="13" width="1" height="1" fill="#ece7dc" opacity="0.6" />
          </>
        ) : (
          <>
            <rect x="128" y="5" width="6" height="8" fill={t.orb} />
            <rect x="127" y="6" width="8" height="6" fill={t.orb} />
            <rect x="64" y="7" width="16" height="2" fill="#ffffff" opacity="0.7" />
            <rect x="68" y="6" width="9" height="1" fill="#ffffff" opacity="0.7" />
            <rect x="102" y="11" width="14" height="2" fill="#ffffff" opacity="0.65" />
          </>
        )}

        {/* === Distant sprawling Hyderabad skyline (flat pixel rectangles) === */}
        <rect x="0" y="28" width="160" height="18" fill={t.cityFar} />
        {[
          [0, 25, 10], [10, 23, 8], [19, 26, 9], [48, 25, 7], [55, 22, 9],
          [64, 24, 6], [70, 26, 8], [78, 23, 10], [88, 25, 7], [95, 22, 11],
          [106, 24, 8], [114, 21, 9], [123, 25, 7], [130, 23, 10], [140, 22, 8],
          [148, 25, 12],
        ].map(([x, y, w], i) => (
          <rect key={`cf${i}`} x={x} y={y} width={w} height={46 - y} fill={t.cityFar} />
        ))}

        {/* Midground city layer */}
        {[
          [4, 28, 7], [50, 29, 8], [60, 27, 9], [72, 29, 7], [82, 28, 10],
          [94, 27, 8], [105, 29, 9], [117, 26, 10], [132, 28, 8], [144, 27, 9],
        ].map(([x, y, w], i) => (
          <rect key={`cm${i}`} x={x} y={y} width={w} height={46 - y} fill={t.cityMid} />
        ))}

        {/* Tiny city lit windows */}
        {[
          [57, 26], [62, 30], [74, 31], [84, 30], [97, 28], [107, 31],
          [119, 28], [121, 32], [134, 30], [146, 29], [150, 31], [91, 29],
          [67, 28], [102, 26], [127, 27],
        ].map(([x, y], i) => (
          <rect key={`cw${i}`} x={x} y={y} width="1" height="1" fill={t.cityLit} opacity="0.78" />
        ))}

        {/* === Iconic Golconda Fort Mosque (foreground left) === */}
        {/* Left Minaret */}
        <rect x="24" y="21" width="4" height="11" fill={t.stoneMain} />
        <rect x="24" y="21" width="1" height="11" fill={t.stoneLight} />
        <rect x="27" y="21" width="1" height="11" fill={t.stoneDark} />
        {/* Balcony ring */}
        <rect x="22" y="19" width="8" height="3" fill={t.stoneDark} />
        <rect x="23" y="18" width="6" height="1" fill={t.stoneLight} />
        {/* Dome */}
        <rect x="23" y="14" width="6" height="4" fill={t.stoneDark} />
        <rect x="24" y="13" width="4" height="5" fill={t.stoneMain} />
        <rect x="24" y="14" width="1" height="3" fill={t.stoneLight} />
        {/* Finial spire */}
        <rect x="25" y="10" width="2" height="3" fill={t.stoneDark} />
        <rect x="26" y="9" width="1" height="1" fill={t.stoneLight} />

        {/* Right Minaret */}
        <rect x="38" y="19" width="4" height="13" fill={t.stoneMain} />
        <rect x="38" y="19" width="1" height="13" fill={t.stoneLight} />
        <rect x="41" y="19" width="1" height="13" fill={t.stoneDark} />
        {/* Balcony ring */}
        <rect x="36" y="17" width="8" height="3" fill={t.stoneDark} />
        <rect x="37" y="16" width="6" height="1" fill={t.stoneLight} />
        {/* Dome */}
        <rect x="37" y="12" width="6" height="4" fill={t.stoneDark} />
        <rect x="38" y="11" width="4" height="5" fill={t.stoneMain} />
        <rect x="38" y="12" width="1" height="3" fill={t.stoneLight} />
        {/* Finial spire */}
        <rect x="39" y="8" width="2" height="3" fill={t.stoneDark} />
        <rect x="40" y="7" width="1" height="1" fill={t.stoneLight} />

        {/* Mosque Main Structure */}
        <rect x="13" y="30" width="33" height="22" fill={t.stoneMain} />
        {/* Side shaded wall */}
        <rect x="13" y="30" width="6" height="22" fill={t.stoneDark} />
        <rect x="40" y="31" width="6" height="21" fill={t.stoneDark} />
        {/* Ornate parapet crenellations */}
        <rect x="13" y="29" width="33" height="2" fill={t.stoneDark} />
        {[14, 18, 22, 26, 30, 34, 38, 42].map((x) => (
          <rect key={`p${x}`} x={x} y="28" width="2" height="1" fill={t.stoneLight} />
        ))}
        {/* Lattice window band */}
        <rect x="19" y="32" width="20" height="3" fill={t.stoneDark} />
        {[20, 23, 26, 29, 32, 35].map((x) => (
          <rect key={`lat${x}`} x={x} y="33" width="2" height="1" fill={t.stoneLight} />
        ))}
        {/* Highlighted central stone wall + tall recessed shadow arch */}
        <rect x="20" y="36" width="19" height="15" fill={t.stoneLight} />
        <rect x="27" y="38" width="5" height="11" fill={t.stoneDark} />
        <rect x="28" y="37" width="3" height="1" fill={t.stoneDark} />
        {/* Tiny warm lantern inside mosque */}
        <rect x="29" y="40" width="1" height="2" fill={t.cityLit} opacity="0.8" />

        {/* === Weathered Granite Fort Ramparts (center & right) === */}
        {/* Center fort tower block */}
        <rect x="78" y="34" width="36" height="18" fill={t.rockMid} />
        <rect x="78" y="34" width="36" height="2" fill={t.rockLight} />
        <rect x="82" y="33" width="10" height="2" fill={t.rockDark} />
        <rect x="98" y="32" width="8" height="3" fill={t.rockDark} />
        {/* Tiny fort pole */}
        <rect x="111" y="27" width="1" height="7" fill={t.stoneDark} />

        {/* Foreground stepped granite boulder blocks */}
        <rect x="46" y="40" width="22" height="12" fill={t.rockDark} />
        <rect x="48" y="36" width="14" height="6" fill={t.rockMid} />
        <rect x="50" y="35" width="8" height="2" fill={t.rockLight} />
        <rect x="60" y="42" width="30" height="10" fill={t.rockMid} />
        <rect x="68" y="40" width="18" height="4" fill={t.rockLight} />
        <rect x="84" y="42" width="26" height="10" fill={t.rockDark} />
        <rect x="96" y="39" width="20" height="6" fill={t.rockMid} />
        <rect x="112" y="41" width="28" height="11" fill={t.rockDark} />
        <rect x="124" y="37" width="24" height="6" fill={t.rockMid} />
        <rect x="136" y="34" width="24" height="18" fill={t.rockDark} />
        <rect x="140" y="35" width="14" height="3" fill={t.rockLight} />
        <rect x="0" y="45" width="160" height="7" fill={t.rockDark} />

        {/* Clusters of dry golden grass pixels */}
        {[
          [56, 43], [57, 42], [58, 44], [61, 43], [63, 41], [65, 43],
          [116, 42], [118, 41], [120, 43], [128, 40], [131, 42],
        ].map(([x, y], i) => (
          <rect key={`gr${i}`} x={x} y={y} width="1" height="4" fill={t.grass} />
        ))}

        {/* === Overhanging pixel tree branch (top-left) === */}
        <rect x="0" y="0" width="22" height="5" fill={t.leafDark} />
        <rect x="0" y="5" width="14" height="4" fill={t.leafDark} />
        <rect x="0" y="9" width="9" height="5" fill={t.leafDark} />
        <rect x="2" y="1" width="8" height="3" fill={t.leafLight} />
        <rect x="12" y="2" width="7" height="2" fill={t.leafLight} />
        <rect x="3" y="6" width="6" height="2" fill={t.leafLight} />
        <rect x="1" y="11" width="4" height="2" fill={t.leafLight} />
        {/* Branch twigs */}
        <rect x="14" y="4" width="9" height="1" fill={t.rockDark} />
        <rect x="22" y="3" width="5" height="1" fill={t.leafDark} />
        <rect x="9" y="8" width="6" height="1" fill={t.rockDark} />
        <rect x="14" y="7" width="4" height="2" fill={t.leafLight} />
        <rect x="4" y="14" width="5" height="2" fill={t.leafDark} />
        <rect x="0" y="16" width="4" height="5" fill={t.leafDark} />
      </svg>

      {/* Bottom overlay labels matching reference */}
      <div
        className="absolute inset-x-0 bottom-0 px-3 py-1.5 flex items-center justify-between text-[11px] font-mono"
        style={{
          color: "#ece7dc",
          background:
            "linear-gradient(to top, rgba(10,12,18,0.72), rgba(10,12,18,0))",
        }}
      >
        <span>
          {PROFILE.location.split(",")[0]} · {phase}
        </span>
        <span className="tabular-nums">{timeText}</span>
      </div>
    </div>
  );
}
