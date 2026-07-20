# NMRSK AI — Marketing Website

Pixel-faithful implementation of a Claude Design mockup (`NMRSK AI.dc.html`) for a boutique
computer vision consultancy: object detection, tracking, OCR, and Sentinel-1/2 satellite
analytics, positioned toward logistics/agriculture/retail/manufacturing clients.

## Tech Stack
- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 (CSS-based `@theme` tokens in `src/app/globals.css` — no `tailwind.config.js`)
- **Animation:** Framer Motion (scroll reveals, hover states, count-up stats) + plain CSS keyframes for the hero's scanline/bbox-pulse/dot-ping overlays
- **Smooth scroll:** Lenis (`src/components/layout/SmoothScrollProvider.tsx`), skipped entirely under `prefers-reduced-motion`
- **Icons:** lucide-react
- **Data:** all page copy lives in `src/data/site-content.ts` — components are data-driven, not hardcoded

## Project Structure
- `src/app/page.tsx` — assembles all sections in mockup order
- `src/app/layout.tsx` — fonts (Outfit + DM Sans via next/font), SEO metadata/OpenGraph/JSON-LD, Navbar/Footer/SmoothScrollProvider wrapper
- `src/components/sections/` — one component per mockup section (Hero, Solutions, Sentinel, SentinelCases, Industries, CaseStudies, TechStack, About, Process, TrustBar, Testimonials, WhyUs, Blog, FAQ, Contact)
- `src/components/layout/` — Navbar (scroll-driven bg/text transition), Footer, SmoothScrollProvider
- `src/components/ui/` — `CapabilityCard` (generic image/title/tags card reused across Solutions/Sentinel/Industries), `Reveal` (fade+translateY on scroll into view), `Counter` (count-up on scroll into view)
- `src/data/site-content.ts` — typed content arrays, transcribed 1:1 from the mockup
- `public/images/` — see **Assets** below

## Development
```bash
npm run dev     # Dev server (falls back to :3001 if :3000 is taken)
npm run build   # Production build
npm run start   # Serve the production build
npm run lint    # ESLint
```

## Assets
Images in `public/images/` are cropped from two ChatGPT-generated reference collages the user
supplied (originally from the Claude Design project's `uploads/`, which exceeded the design
MCP tool's 256 KiB fetch cap and came back corrupted when pulled directly):
- `hero-collage.png` — used whole as the hero visual
- `sol-*.png` (inventory, traffic, manufacturing, ocr, retail, tracking) — cropped from the same collage's sub-panels
- `sentinel-*.png` (object-detection, aircraft-detection, change-detection, building-damage, road-extraction, land-cover) — cropped from a second Sentinel-themed collage; object-detection and aircraft-detection intentionally reuse the same source panel (it depicts aircraft detection)
- `sentinel-realtime-insights-bonus.png` — an unused extra panel from the second collage (world-map "Real-Time Insights" dashboard), kept in case a future card wants it

Crop coordinates were derived by scanning the source images for the grid's background-gap
bands (see chat history if these ever need re-deriving from a re-exported collage).

## Key Conventions
- Colors are almost entirely Tailwind's built-in palette (`cyan-500`/`cyan-600` accent, `slate-50/400/500`, `gray-900`) — only the dark navy (`#0b1120`/`#162033`) is a custom token, defined in `globals.css` as `--navy`/`--navy-2` and mapped into Tailwind via `@theme inline` as `bg-navy`/`from-navy`/etc. Do not rename these to `--color-navy` directly in `:root` — it creates a circular reference with the `@theme` block and silently breaks every navy utility class (hit this once already).
- All scroll-reveal animation goes through the shared `<Reveal>` wrapper, not ad-hoc `whileInView` props.
- Reduced motion is respected globally: Lenis is skipped, and `globals.css` forces near-zero animation/transition durations under `prefers-reduced-motion: reduce`.
