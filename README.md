# D Koushal Karthik Rao — Portfolio

A Star Wars–inspired dark editorial developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Resend**.

## Highlights

- **Editorial dark design:** Pure black (`#000000`) monochrome aesthetic using `Newsreader` serif typography, warm crawl-gold highlight underlines, hairline dividers, and a centered `680px` reading column.
- **Dual-mode hyperspace starfield:** Subtle Star Wars–inspired canvas (`components/3d/StarfieldBg.tsx`) featuring a `4.8s` arrival hyperspace jump that smoothly eases into a calm 45-star slow-motion drift.
- **Pixel-art Golconda Fort skyline:** Chunky 16-bit SVG banner (`components/ui/HyderabadSkyline.tsx`) inspired by Golconda Fort overlooking Hyderabad, with dynamic IST sky palettes (`dawn`, `daylight`, `dusk`, `night`) and a live `tabular-nums` clock.
- **Interactive pixel panda companion:** Bold-outlined retro panda (`components/ui/PixelPanda.tsx`) that sits idle and walks on all fours in a 3/4-angle bear stride across the bottom edge as you scroll (click/tap to pet!).
- **Navigation without clutter:** Fixed desktop right-side `INDEX` rail with scroll-spy highlighting plus a keyboard-driven **`Ctrl K` / `⌘ K`** command palette.
- **2-column project cards & deep case studies:** Mini UI previews on `/` linking to rich monograph case studies (`/projects/qrshield`, `/projects/mini-soc`, `/projects/crisispilot`) with metrics, pipeline diagrams, architecture components, engineering details, and code snippets.
- **Hardened contact API (`POST /api/send`):** Unified Next.js API route using Resend with strict validation, honeypot spam protection, per-IP rate limiting (`5` requests / `10` min), fail-fast env check, and HTML-escaped email templates.

## Tech Stack

- **Framework:** Next.js `16.1.6` (App Router) & React `19`
- **Language:** TypeScript `5`
- **Styling:** Tailwind CSS `4` + CSS custom properties
- **Icons:** `lucide-react`
- **Email:** Resend (`resend`)
- **Deployment:** Vercel

## Project Structure

```text
my-portfolio/
├── app/
│   ├── api/send/route.ts         # Hardened Resend contact endpoint
│   ├── projects/
│   │   ├── qrshield/page.tsx     # QRShield++ case study
│   │   ├── mini-soc/page.tsx     # Mini-SOC case study
│   │   └── crisispilot/page.tsx  # CrisisPilot case study
│   ├── skills/page.tsx           # Full technical arsenal
│   ├── globals.css               # Theme tokens & pixel animations
│   ├── layout.tsx                # Newsreader font, dark shell & global UI
│   └── page.tsx                  # Home route
├── components/
│   ├── 3d/StarfieldBg.tsx        # Jump -> slow-motion starfield canvas
│   ├── layout/
│   │   ├── CommandPalette.tsx    # Ctrl K / ⌘ K quick navigator
│   │   ├── Footer.tsx            # Minimal shared footer
│   │   └── IndexRail.tsx         # Desktop scroll-spy index rail
│   ├── page/HomeClient.tsx       # Main editorial homepage
│   ├── providers/ThemeProvider.tsx
│   └── ui/
│       ├── Avatar.tsx
│       ├── HyderabadSkyline.tsx  # Dynamic IST Golconda pixel-art banner
│       ├── PixelPanda.tsx        # Scroll-driven 4-legged pixel panda
│       ├── ProjectCaseStudy.tsx  # Reusable case study monograph template
│       └── ProjectPreview.tsx    # Card preview artwork
├── lib/
│   ├── data.ts                   # Single source of truth for profile/projects/skills
│   └── validation.ts             # Contact form validation & HTML escaping
└── public/                       # Static assets (e.g., my-photo.jpg)
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create `.env.local` in `my-portfolio/`:

```env
RESEND_API_KEY=re_your_api_key_here

# Optional overrides (defaults to koushalkarthik5@gmail.com)
CONTACT_TO_EMAIL=koushalkarthik5@gmail.com
CONTACT_FROM_EMAIL=Portfolio <onboarding@resend.dev>
```

> **Note:** When using Resend's sandbox sender (`onboarding@resend.dev`), emails can only be delivered to the email address registered with your Resend account. Verify a custom domain in Resend to send from your own address.

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Lint & build

```bash
npm run lint
npm run build
npm run start
```

### 5. Test the contact endpoint

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/send" -Method Post -ContentType "application/json" -Body '{"email":"test@example.com","subject":"Portfolio Test","body":"Testing Resend delivery."}'
```

## Customizing Content

All profile details, links, achievements, projects, case-study placeholders (`[TBD]`), and skill categories live in one file: **`lib/data.ts`**.

## Deployment (Vercel)

1. Push this repository to GitHub (ensure `.env.local` and `node_modules/` are ignored).
2. Connect the repository in Vercel (leave **Root Directory** as default / root).
3. Add `RESEND_API_KEY` under **Project Settings → Environment Variables** and deploy.
