# SafeIkaw — Company Profile

Sharp-edged, Swiss-editorial company profile website for **SafeIkaw: Disaster Telemetry & Rescue Command System**, built with **Vite + React + TypeScript + Tailwind CSS + GSAP + Lenis**.

## Tech Stack
- **React + TypeScript** (Vite)
- **Tailwind CSS** (strict `0px` border-radius, matte `#0A0A0A` / `#F4F4F0` / `#D91E18` palette)
- **GSAP + ScrollTrigger** (curtain preloader, pinned split-screen problem section, staggered reveals)
- **Lenis** (smooth inertia scrolling)

## Run Locally

```bash
npm install
npm run dev
```

## Build for XAMPP Production

```bash
npm run build
```

Then open `http://localhost/company-profile/dist/` in your browser (with XAMPP Apache running).

## Customizing Team Members
Update the `TEAM_MEMBERS` array in `src/components/TeamInquiry.tsx` with actual member names and roles.
