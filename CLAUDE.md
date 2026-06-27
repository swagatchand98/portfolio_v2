# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio for Swagat Saswat Chand — a minimal, single-page, text-first site (dark, monochrome black-and-white theme). Next.js 16 App Router + React 19 + TypeScript + Tailwind CSS v4.

## Commands

- `npm run dev` — dev server (Turbopack). Note: if port 3000 is taken it auto-bumps to 3001.
- `npm run build` — production build (statically prerenders `/`).
- `npm run start` — serve the production build.
- `npm run lint` — ESLint (uses the new `react-hooks` rules, incl. the immutability rule — avoid reassigning component-scope `let`s inside render/callbacks).

## Architecture

- `src/app/page.tsx` composes the whole page from section components in order: Header → Contributions → Experience → Projects → Skills → Education → Quote → Footer. Centered single column, `max-w-2xl`.
- `src/app/layout.tsx` — fonts (Inter body, Fraunces serif for the quote) and SEO metadata; pulls identity from `@/data/profile`.
- `src/app/globals.css` — Tailwind v4 `@theme` tokens. All colors are CSS variables (`--background`, `--accent`, `--heat-0..4`, etc.); change the theme here.
- **Content is data-driven** — edit `src/data/*.ts` (`profile.ts`, `experience.ts`, `projects.ts`, `skills.ts`, `education.ts`) to update copy; components are presentational.
- `src/components/Section.tsx` is the shared section shell (uppercase label + `Reveal`). `Reveal.tsx` is the only animation primitive (framer-motion fade/slide-up, respects reduced motion). Most components are Server Components; only `Reveal` is a client component.
- **Contributions heatmap** — `src/lib/contributions.ts` fetches the real GitHub graph from the public no-auth `github-contributions-api.jogruber.de` (revalidates hourly) and never throws (returns empty → graceful fallback). `Contributions.tsx` is an async Server Component rendering the 53×7 grid.

## Conventions

- Skill/social icons come from `react-icons` (`si` + `fa6`). Simple Icons dropped some brands (AWS, LinkedIn, DynamoDB, React Native) — those use `fa6`/fallbacks. Verify an export exists in `node_modules/react-icons/*/index.d.ts` before importing, or the build breaks.
- The avatar is resolved from disk: drop `public/avatar.{jpg,jpeg,png,webp}` and `Header.tsx` uses it; otherwise it renders the "SC" monogram.
- Resume lives at `public/resume.pdf`.
