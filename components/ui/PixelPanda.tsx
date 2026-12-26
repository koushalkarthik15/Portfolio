"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Interactive pixel-art giant panda companion styled after a bold-outlined
 * retro sprite (dark ink outline #14191e, warm cream fur #f5f2e8, slate-charcoal
 * markings #252e36).
 *
 * - Idle: sits adorably with rounded belly and classic T-nose.
 * - Scrolling: switches to a 4-legged side-profile panda walk with its head held
 *   higher than its body and alternating 2-frame leg stride.
 * - Moves left → right on scroll down, flips and moves right → left on scroll up.
 */
export default function PixelPanda() {
  const [pets, setPets] = useState(0);
  const [blinking, setBlinking] = useState(false);
  const [hopping, setHopping] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [progress, setProgress] = useState(0);
  const [facing, setFacing] = useState<1 | -1>(1);
  const [isScrolling, setIsScrolling] = useState(false);
  const [walkFrame, setWalkFrame] = useState<0 | 1>(0);
  const [maxTravel, setMaxTravel] = useState(240);

  const lastYRef = useRef(0);
  const scrollStopTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const stepAccumRef = useRef(0);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const updateBounds = () => {
      // Sprite width = 76px, keep 16px breathing room on both edges
      setMaxTravel(Math.max(0, window.innerWidth - 108));
    };

    const handleScroll = () => {
      const y = window.scrollY;
      const delta = Math.abs(y - lastYRef.current);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress =
        docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

      if (y > lastYRef.current + 1) {
        setFacing(1); // scroll down → walk right
      } else if (y < lastYRef.current - 1) {
        setFacing(-1); // scroll up → walk left
      }

      // Advance 2-frame leg cycle based on scroll distance
      if (!prefersReduced) {
        stepAccumRef.current += delta;
        if (stepAccumRef.current >= 22) {
          setWalkFrame((prev) => (prev === 0 ? 1 : 0));
          stepAccumRef.current = 0;
        }
        setIsScrolling(true);
        if (scrollStopTimer.current) clearTimeout(scrollStopTimer.current);
        scrollStopTimer.current = setTimeout(() => setIsScrolling(false), 260);
      }

      lastYRef.current = y;
      setProgress(nextProgress);
    };

    updateBounds();
    handleScroll();

    window.addEventListener("resize", updateBounds);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", updateBounds);
      window.removeEventListener("scroll", handleScroll);
      if (scrollStopTimer.current) clearTimeout(scrollStopTimer.current);
    };
  }, []);

  useEffect(() => {
    let closeTimer: ReturnType<typeof setTimeout> | undefined;
    const id = setInterval(() => {
      setBlinking(true);
      closeTimer = setTimeout(() => setBlinking(false), 140);
    }, 4300);
    return () => {
      clearInterval(id);
      if (closeTimer) clearTimeout(closeTimer);
    };
  }, []);

  const handlePet = () => {
    setPets((prev) => prev + 1);
    setBurstKey((prev) => prev + 1);
    setHopping(false);
    requestAnimationFrame(() => {
      setHopping(true);
      setTimeout(() => setHopping(false), 480);
    });
  };

  const translateX = Math.round(progress * maxTravel);

  return (
    <div
      className="fixed left-4 bottom-0 z-30 pointer-events-none select-none"
      aria-live="polite"
    >
      <div
        className="relative pointer-events-auto transition-transform duration-150 ease-out"
        style={{ transform: `translateX(${translateX}px)` }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Floating reaction icon on pet */}
        {burstKey > 0 && (
          <span
            key={burstKey}
            aria-hidden="true"
            className="panda-float absolute -top-2 left-1/2 text-xs pointer-events-none"
          >
            {pets % 3 === 0 ? "🎋" : pets % 2 === 0 ? "✨" : "💚"}
          </span>
        )}

        {/* Hover tooltip */}
        {hovered && (
          <span
            className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded text-[11px] font-mono border shadow-sm pointer-events-none"
            style={{
              backgroundColor: "var(--panel)",
              borderColor: "var(--line)",
              color: "var(--soft)",
            }}
          >
            {pets === 0 ? "pet panda" : `pets: ${pets}`}
          </span>
        )}

        <button
          type="button"
          onClick={handlePet}
          aria-label={
            pets === 0
              ? "Pet the pixel panda"
              : `Pet the pixel panda (petted ${pets} times)`
          }
          className={`block bg-transparent border-0 p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded ${
            hopping ? "panda-hop" : ""
          }`}
          title="Say hi to the panda"
        >
          {isScrolling ? (
            /* 3/4-ANGLE CHUNKY WALKING PANDA (faithful to user's reference template!) */
            <svg
              width="78"
              height="65"
              viewBox="0 0 36 30"
              className="pixelated drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)] transition-transform duration-100"
              style={{ transform: `scaleX(${facing})` }}
              shapeRendering="crispEdges"
              aria-hidden="true"
            >
              {/* Soft ground shadow */}
              <rect x="4" y="27" width="27" height="1" fill="rgba(0,0,0,0.2)" />
              <rect x="6" y="26" width="23" height="1" fill="rgba(0,0,0,0.12)" />

              {/* === ARCHED BLACK HINDQUARTER (left side, curving heavily downward) === */}
              <rect x="5" y="10" width="5" height="1" fill="#14191e" />
              <rect x="3" y="11" width="3" height="2" fill="#14191e" />
              <rect x="2" y="13" width="2" height="9" fill="#14191e" />
              <rect x="3" y="22" width="1" height="3" fill="#14191e" />
              <rect x="3" y="12" width="6" height="12" fill="#252e36" />
              <rect x="4" y="13" width="4" height="9" fill="#1b2229" />

              {/* Hind legs (2-frame bear waddle!) */}
              {walkFrame === 0 ? (
                <>
                  {/* Far-left planted hind leg */}
                  <rect x="4" y="22" width="5" height="4" fill="#14191e" />
                  <rect x="5" y="22" width="3" height="3" fill="#252e36" />
                  <rect x="5" y="25" width="1" height="1" fill="#8b949e" />
                  <rect x="7" y="25" width="1" height="1" fill="#8b949e" />
                  {/* Inner hind leg stepping forward */}
                  <rect x="11" y="20" width="5" height="5" fill="#14191e" />
                  <rect x="12" y="20" width="3" height="4" fill="#1b2229" />
                </>
              ) : (
                <>
                  {/* Far-left hind leg lifted slightly */}
                  <rect x="3" y="21" width="5" height="4" fill="#14191e" />
                  <rect x="4" y="21" width="3" height="3" fill="#252e36" />
                  {/* Inner hind leg planted */}
                  <rect x="10" y="21" width="5" height="5" fill="#14191e" />
                  <rect x="11" y="21" width="3" height="4" fill="#252e36" />
                  <rect x="11" y="25" width="1" height="1" fill="#8b949e" />
                  <rect x="13" y="25" width="1" height="1" fill="#8b949e" />
                </>
              )}

              {/* === ROUNDED WHITE MID-BODY / SADDLE === */}
              <rect x="9" y="8" width="8" height="1" fill="#14191e" />
              <rect x="7" y="9" width="3" height="1" fill="#14191e" />
              <rect x="6" y="10" width="10" height="11" fill="#f5f2e8" />
              <rect x="9" y="9" width="7" height="2" fill="#f5f2e8" />
              <rect x="6" y="17" width="8" height="4" fill="#d6d1c6" />
              <rect x="6" y="21" width="6" height="1" fill="#14191e" />
              {/* Soft shadow curve between hindquarter and white belly */}
              <rect x="5" y="13" width="2" height="7" fill="#252e36" />

              {/* === WHITE CHEST PEEK (between the two massive front arms!) === */}
              <rect x="18" y="16" width="6" height="6" fill="#f5f2e8" />
              <rect x="19" y="20" width="4" height="2" fill="#d6d1c6" />
              <rect x="19" y="22" width="4" height="1" fill="#14191e" />

              {/* === MASSIVE BLACK SHOULDERS & THICK FRONT ARMS (70% bear mass!) === */}
              {/* Near shoulder + thick left-front arm curving forward */}
              <rect x="13" y="10" width="6" height="11" fill="#252e36" />
              <rect x="12" y="12" width="2" height="9" fill="#14191e" />
              <rect x="14" y="11" width="4" height="10" fill="#1b2229" />
              {/* Far right-front shoulder & arm */}
              <rect x="24" y="13" width="5" height="9" fill="#252e36" />
              <rect x="28" y="14" width="2" height="8" fill="#14191e" />

              {/* Front arms 2-frame bear waddle */}
              {walkFrame === 0 ? (
                <>
                  {/* Near front leg planted strongly forward-center */}
                  <rect x="14" y="19" width="6" height="7" fill="#14191e" />
                  <rect x="15" y="19" width="4" height="6" fill="#252e36" />
                  <rect x="15" y="25" width="1" height="1" fill="#8b949e" />
                  <rect x="17" y="25" width="1" height="1" fill="#8b949e" />
                  {/* Far front leg stepping ahead on right */}
                  <rect x="25" y="20" width="5" height="6" fill="#14191e" />
                  <rect x="26" y="20" width="3" height="5" fill="#252e36" />
                  <rect x="26" y="25" width="1" height="1" fill="#8b949e" />
                  <rect x="28" y="25" width="1" height="1" fill="#8b949e" />
                </>
              ) : (
                <>
                  {/* Near front leg lifted 1px back slightly */}
                  <rect x="13" y="19" width="6" height="6" fill="#14191e" />
                  <rect x="14" y="19" width="4" height="5" fill="#252e36" />
                  {/* Far front leg planted forward */}
                  <rect x="24" y="19" width="6" height="7" fill="#14191e" />
                  <rect x="25" y="19" width="4" height="6" fill="#252e36" />
                  <rect x="25" y="25" width="1" height="1" fill="#8b949e" />
                  <rect x="27" y="25" width="1" height="1" fill="#8b949e" />
                </>
              )}

              {/* === BIG 3/4 ROUND PANDA HEAD (held high above body!) === */}
              {/* Left & right rounded bear ears */}
              <rect x="17" y="3" width="4" height="1" fill="#14191e" />
              <rect x="16" y="4" width="1" height="4" fill="#14191e" />
              <rect x="17" y="4" width="4" height="4" fill="#252e36" />

              <rect x="26" y="2" width="4" height="1" fill="#14191e" />
              <rect x="30" y="3" width="1" height="4" fill="#14191e" />
              <rect x="26" y="3" width="4" height="4" fill="#252e36" />

              {/* Head outline */}
              <rect x="20" y="4" width="7" height="1" fill="#14191e" />
              <rect x="18" y="5" width="2" height="1" fill="#14191e" />
              <rect x="27" y="5" width="2" height="1" fill="#14191e" />
              <rect x="17" y="6" width="1" height="7" fill="#14191e" />
              <rect x="29" y="6" width="1" height="7" fill="#14191e" />
              <rect x="18" y="13" width="2" height="2" fill="#14191e" />
              <rect x="27" y="13" width="2" height="2" fill="#14191e" />
              <rect x="20" y="15" width="7" height="1" fill="#14191e" />

              {/* Cream round face fill */}
              <rect x="20" y="5" width="7" height="10" fill="#f5f2e8" />
              <rect x="18" y="6" width="11" height="7" fill="#f5f2e8" />
              <rect x="19" y="13" width="9" height="2" fill="#d6d1c6" />
              <rect x="21" y="11" width="5" height="3" fill="#f5f2e8" />

              {/* Iconic teardrop slanted panda eye patches */}
              <rect x="19" y="8" width="4" height="3" fill="#252e36" />
              <rect x="20" y="7" width="2" height="1" fill="#252e36" />
              <rect x="25" y="8" width="3" height="3" fill="#252e36" />
              <rect x="25" y="7" width="2" height="1" fill="#252e36" />

              {/* Glinting dark eyes (or blinking) */}
              {!blinking ? (
                <>
                  <rect x="21" y="9" width="1" height="1" fill="#14191e" />
                  <rect x="20" y="8" width="1" height="1" fill="#f5f2e8" opacity="0.85" />
                  <rect x="26" y="9" width="1" height="1" fill="#14191e" />
                  <rect x="26" y="8" width="1" height="1" fill="#f5f2e8" opacity="0.85" />
                </>
              ) : (
                <>
                  <rect x="20" y="9" width="2" height="1" fill="#f5f2e8" opacity="0.55" />
                  <rect x="25" y="9" width="2" height="1" fill="#f5f2e8" opacity="0.55" />
                </>
              )}

              {/* Cute broad nose + gentle bear smile */}
              <rect x="22" y="11" width="3" height="1" fill="#14191e" />
              <rect x="23" y="12" width="1" height="1" fill="#14191e" />
              <rect x="21" y="13" width="1" height="1" fill="#14191e" />
              <rect x="22" y="14" width="3" height="1" fill="#14191e" />
              <rect x="25" y="13" width="1" height="1" fill="#14191e" />
            </svg>
          ) : (
            /* SITTING PANDA (idle — faithful to your reference pixel panda!) */
            <svg
              width="62"
              height="62"
              viewBox="0 0 28 28"
              className="pixelated drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
              shapeRendering="crispEdges"
              aria-hidden="true"
            >
              {/* Ground shadow */}
              <rect x="6" y="25" width="16" height="1" fill="rgba(0,0,0,0.22)" />

              {/* Left & Right Rounded Ears */}
              <rect x="7" y="4" width="3" height="1" fill="#14191e" />
              <rect x="6" y="5" width="1" height="3" fill="#14191e" />
              <rect x="10" y="5" width="1" height="1" fill="#14191e" />
              <rect x="7" y="5" width="3" height="3" fill="#252e36" />

              <rect x="18" y="4" width="3" height="1" fill="#14191e" />
              <rect x="21" y="5" width="1" height="3" fill="#14191e" />
              <rect x="17" y="5" width="1" height="1" fill="#14191e" />
              <rect x="18" y="5" width="3" height="3" fill="#252e36" />

              {/* Head Outline */}
              <rect x="10" y="5" width="8" height="1" fill="#14191e" />
              <rect x="7" y="6" width="3" height="1" fill="#14191e" />
              <rect x="18" y="6" width="3" height="1" fill="#14191e" />
              <rect x="6" y="7" width="1" height="7" fill="#14191e" />
              <rect x="21" y="7" width="1" height="7" fill="#14191e" />
              <rect x="7" y="14" width="1" height="1" fill="#14191e" />
              <rect x="20" y="14" width="1" height="1" fill="#14191e" />

              {/* Cream Head Fur */}
              <rect x="10" y="6" width="8" height="9" fill="#f5f2e8" />
              <rect x="7" y="7" width="14" height="7" fill="#f5f2e8" />
              <rect x="8" y="14" width="12" height="1" fill="#d6d1c6" />

              {/* Oval Eye Patches */}
              <rect x="8" y="9" width="4" height="3" fill="#252e36" />
              <rect x="9" y="8" width="2" height="1" fill="#252e36" />
              <rect x="16" y="9" width="4" height="3" fill="#252e36" />
              <rect x="17" y="8" width="2" height="1" fill="#252e36" />

              {/* Eyes */}
              {!blinking ? (
                <>
                  <rect x="9" y="9" width="1" height="2" fill="#14191e" />
                  <rect x="17" y="9" width="1" height="2" fill="#14191e" />
                </>
              ) : (
                <>
                  <rect x="9" y="10" width="2" height="1" fill="#f5f2e8" opacity="0.45" />
                  <rect x="17" y="10" width="2" height="1" fill="#f5f2e8" opacity="0.45" />
                </>
              )}

              {/* Classic T-shaped Nose & Mouth */}
              <rect x="12" y="11" width="3" height="1" fill="#14191e" />
              <rect x="13" y="12" width="1" height="1" fill="#14191e" />
              <rect x="11" y="13" width="5" height="1" fill="#14191e" />

              {/* Black Shoulder Band */}
              <rect x="7" y="15" width="14" height="2" fill="#252e36" />
              <rect x="6" y="15" width="1" height="6" fill="#14191e" />
              <rect x="21" y="15" width="1" height="6" fill="#14191e" />

              {/* Plump Cream Belly */}
              <rect x="8" y="17" width="11" height="7" fill="#f5f2e8" />
              <rect x="9" y="23" width="9" height="1" fill="#d6d1c6" />

              {/* Arms & Legs framed in dark charcoal */}
              <rect x="5" y="17" width="3" height="5" fill="#252e36" />
              <rect x="4" y="18" width="1" height="5" fill="#14191e" />
              <rect x="17" y="16" width="4" height="6" fill="#252e36" />
              <rect x="21" y="17" width="2" height="6" fill="#14191e" />
              {/* Cream haunch highlight on right */}
              <rect x="19" y="18" width="2" height="4" fill="#d6d1c6" />

              {/* Sitting Front/Side Paws */}
              <rect x="5" y="21" width="4" height="4" fill="#252e36" />
              <rect x="4" y="22" width="1" height="2" fill="#14191e" />
              <rect x="5" y="24" width="18" height="1" fill="#14191e" />

              <rect x="15" y="21" width="5" height="4" fill="#252e36" />
              <rect x="14" y="21" width="1" height="3" fill="#14191e" />
              <rect x="20" y="20" width="1" height="4" fill="#14191e" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
