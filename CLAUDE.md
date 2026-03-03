# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Start dev server (http://localhost:3000)
- `npm run build` — Production build
- `npm run start` — Serve production build
- `npm run lint` — Run ESLint (flat config with Next.js core-web-vitals + TypeScript rules)

## Architecture

This is a Next.js 16 app using the App Router with React 19, TypeScript, and Tailwind CSS v4.

- `src/app/` — App Router pages and layouts
- `src/app/layout.tsx` — Root layout with Geist font configuration
- `src/app/globals.css` — Global styles (Tailwind)
- `public/` — Static assets

Path alias: `@/*` maps to `./src/*`.

Styling uses Tailwind CSS v4 via `@tailwindcss/postcss` plugin (configured in `postcss.config.mjs`).
