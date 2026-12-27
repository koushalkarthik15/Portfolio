"use client";

import React, { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number;
  speed: number;
  alpha: number;
  phase: number;
  warm: boolean;
  size: number;
}

/**
 * Dual-mode Star Wars–inspired starfield:
 * - JUMP mode: rich, fast hyperspace burst (180 stars, warp 4.6, long streaks,
 *   soft bloom) on arrival (~2.8s) and on theme toggle (~1.5s).
 * - TRAVELLING mode: calm, sparse slow-motion drift (45 stars, warp 0.14,
 *   delicate 6px tails) that the jump naturally eases down into.
 * Extra stars (index >= 45) smoothly fade out as the jump settles so there is
 * never a sudden pop.
 */
export default function StarfieldBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // --- TRAVELLING MODE (locked to approved feel) ---
    const TRAVEL_STARS = 45;
    const TRAVEL_WARP = 0.14;
    const TRAVEL_TAIL = 6;

    // --- JUMP MODE (dramatic burst that eases naturally into travelling) ---
    const JUMP_STARS = 180;
    const JUMP_WARP = 4.6;
    const JUMP_TAIL_BONUS = 120;
    const INTRO_DURATION = 4.8; // seconds
    const PULSE_DURATION = 3.5; // seconds

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let rafId = 0;
    let isDark = document.documentElement.classList.contains("dark");

    const spawnStar = (randomDepth = true): Star => {
      let x = (Math.random() - 0.5) * 2.0;
      const y = (Math.random() - 0.5) * 2.0;
      if (Math.abs(x) < 0.08 && Math.abs(y) < 0.08) {
        x += x >= 0 ? 0.14 : -0.14;
      }
      return {
        x,
        y,
        z: randomDepth ? Math.random() * 0.92 + 0.08 : 0.9 + Math.random() * 0.1,
        speed: 0.0009 + Math.random() * 0.0014,
        alpha: 0.68 + Math.random() * 0.32,
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() < 0.35,
        size: 1.3 + Math.random() * 1.1,
      };
    };

    const stars: Star[] = Array.from({ length: JUMP_STARS }, () => spawnStar(true));

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const color = (warm: boolean, alpha: number) => {
      const a = Math.max(0, Math.min(1, alpha)).toFixed(3);
      if (isDark) {
        return `rgba(255, 255, 255, ${a})`;
      }
      // Light mode: bamboo forest jade green + warm sunlit pollen gold
      return warm
        ? `rgba(201, 144, 24, ${a})` // sunlit gold (#c99018)
        : `rgba(30, 107, 63, ${a})`; // deep bamboo jade (#1e6b3f)
    };

    /**
     * Smooth hyperspace profile: quick ramp up (0..18%),
     * then graceful ease-out deceleration (18%..100%) down to 0.
     */
    const jumpCurve = (t: number): number => {
      if (t <= 0 || t >= 1) return 0;
      if (t < 0.18) {
        const up = t / 0.18;
        return up * up * (3 - 2 * up); // smoothstep ramp into hyperspace
      }
      const down = (t - 0.18) / 0.82;
      return Math.pow(1 - down, 2.5); // natural silky drop-out into cruise
    };

    const startTime = performance.now();
    let lastNow = startTime;
    let pulseStart: number | null = null;

    const draw = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      const frameScale = dt * 60;

      // Normalized jump intensity [0 = pure travelling, 1 = peak hyperspace jump]
      const introBurst = jumpCurve((now - startTime) / 1000 / INTRO_DURATION);
      let pulseBurst = 0;
      if (pulseStart !== null) {
        const p = (now - pulseStart) / 1000 / PULSE_DURATION;
        if (p < 1) {
          pulseBurst = jumpCurve(p) * 0.92;
        } else {
          pulseStart = null;
        }
      }
      const burst = Math.max(introBurst, pulseBurst);
      const warp = TRAVEL_WARP + burst * (JUMP_WARP - TRAVEL_WARP);

      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const fov = Math.max(w, h) * 0.52;
      const maxDim = Math.max(w, h);

      // Soft center warp bloom only during hyperspace jump
      if (burst > 0.03) {
        const bloom = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxDim * 0.42);
        const bloomAlpha = isDark ? burst * 0.16 : burst * 0.11;
        bloom.addColorStop(0, color(false, bloomAlpha));
        bloom.addColorStop(1, color(false, 0));
        ctx.fillStyle = bloom;
        ctx.fillRect(0, 0, w, h);
      }

      // Fade extra jump stars (45..179) smoothly out as burst -> 0
      const extraFade = Math.min(1, burst * 1.4);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const isExtra = i >= TRAVEL_STARS;
        const densityWeight = isExtra ? extraFade : 1;

        s.z -= s.speed * warp * frameScale;
        if (s.z <= 0.04) {
          Object.assign(s, spawnStar(false));
          continue;
        }

        // Skip drawing fully faded extra stars during calm travel
        if (densityWeight <= 0.01) continue;

        const sx = (s.x / s.z) * fov + cx;
        const sy = (s.y / s.z) * fov + cy;

        if (sx < -200 || sx > w + 200 || sy < -200 || sy > h + 200) {
          Object.assign(s, spawnStar(false));
          continue;
        }

        const depth = 1 - s.z;
        const twinkle = 0.88 + 0.12 * Math.sin(now * 0.0014 + s.phase);

        const dx = sx - cx;
        const dy = sy - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const distRatio = Math.min(1.2, dist / (maxDim * 0.5));

        const tailLen =
          (TRAVEL_TAIL + burst * JUMP_TAIL_BONUS) *
          (0.4 + depth * 0.85) *
          (0.45 + distRatio * 0.8);
        const px = sx - (dx / dist) * tailLen;
        const py = sy - (dy / dist) * tailLen;

        const peakAlpha = isDark ? 0.82 + burst * 0.18 : 0.58 + burst * 0.32;
        const minAlpha = isDark ? 0.42 : 0.26;
        const baseAlpha = Math.max(
          minAlpha,
          s.alpha * (0.45 + depth * 0.55) * twinkle * peakAlpha
        );
        const alpha = baseAlpha * densityWeight;

        const lineW = Math.min(
          3.4,
          s.size * (0.65 + depth * 0.65 + burst * 0.75)
        );

        const grad = ctx.createLinearGradient(px, py, sx, sy);
        grad.addColorStop(0, color(s.warm, 0));
        grad.addColorStop(0.55, color(s.warm, alpha * 0.6));
        grad.addColorStop(1, color(s.warm, alpha));

        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = grad;
        ctx.lineWidth = lineW;
        ctx.lineCap = "round";
        ctx.stroke();

        if (isDark) {
          // Dark mode: crisp pinpoint star head (unchanged)
          ctx.beginPath();
          ctx.arc(sx, sy, Math.max(1.0, Math.min(2.6, lineW * 0.72)), 0, Math.PI * 2);
          ctx.fillStyle = color(s.warm, alpha);
          ctx.fill();
        } else {
          // Light mode: delicate bamboo-leaf / 4-point forest star head
          const angle = Math.atan2(dy, dx);
          const leafLen = Math.max(3.2, Math.min(7.5, lineW * 2.5));
          const leafWid = leafLen * 0.36;
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(angle);
          ctx.fillStyle = color(s.warm, alpha);
          ctx.beginPath();
          if (s.warm) {
            // Sunlit 4-point forest sparkle star
            const outer = leafLen * 0.68;
            const inner = outer * 0.32;
            for (let k = 0; k < 8; k++) {
              const r = k % 2 === 0 ? outer : inner;
              const theta = (k * Math.PI) / 4;
              if (k === 0) ctx.moveTo(Math.cos(theta) * r, Math.sin(theta) * r);
              else ctx.lineTo(Math.cos(theta) * r, Math.sin(theta) * r);
            }
            ctx.closePath();
          } else {
            // Sleek miniature bamboo leaf blade
            ctx.moveTo(leafLen * 0.7, 0);
            ctx.quadraticCurveTo(0, -leafWid, -leafLen * 0.6, 0);
            ctx.quadraticCurveTo(0, leafWid, leafLen * 0.7, 0);
          }
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    const onThemeChange = () => {
      isDark = document.documentElement.classList.contains("dark");
      pulseStart = performance.now();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("portfolio-theme-change", onThemeChange);
    rafId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("portfolio-theme-change", onThemeChange);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen pointer-events-none z-0"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      {/* Anchoring radial matte keeps the center column calm while stars drift in margins */}
      <div
        className="absolute inset-0 pointer-events-none transition-colors duration-300"
        style={{
          background:
            "radial-gradient(ellipse 360px 80% at 50% 48%, color-mix(in srgb, var(--paper) 90%, transparent) 0%, color-mix(in srgb, var(--paper) 55%, transparent) 55%, transparent 100%)",
        }}
      />
    </div>
  );
}
