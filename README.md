# Husam Ali — Portfolio

Personal portfolio website for **Husam Ali**, an AI Software Engineer and M.Sc. Computer Science student based in Passau, Germany. Built with Next.js App Router, React 19, TypeScript, and Tailwind CSS v4.

**Live Site:** [https://husam-portfolio-beryl.vercel.app](https://husam-portfolio-beryl.vercel.app)

## Overview

- **Hero & System Diagram** — Introduces Husam Ali's focus on tool-using AI agents, resilient backends, and Android/full-stack engineering.
- **Selected Work** — Highlights projects including **Agent Harness**, **Coding Agent**, **sortd**, **AlloyScope**, **WaveControl**, and **Audio Editor**.
- **About, Experience & Field Notes** — Editorial layout with `IntersectionObserver` scroll-reveal transitions (respecting `prefers-reduced-motion`).
- **Interactive Footer Canvas** — Dual-layer HTML5 `<canvas>` walking-crowd animation with play/pause control and reduced-motion support.
- **Zero External Runtime Dependencies** — Static/SSR Next.js build with no backend database or contact-form server required (`mailto:` contact link).

## Tech Stack

- **Framework:** Next.js 16.4.6 (App Router)
- **UI Library:** React 19.3.0
- **Language:** TypeScript 5.8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`) + bespoke CSS in `src/app/globals.css`
- **Linting:** ESLint 9 (`eslint-config-next`)
- **Hosting:** Vercel (`main` branch continuous deployment)

## Project Structure

```text
├── public/
│   └── husam-portrait.jpg      # Portrait image asset
├── src/
│   ├── app/
│   │   ├── globals.css         # Editorial styling and Tailwind v4 entry
│   │   ├── layout.tsx          # Root layout and OpenGraph metadata
│   │   └── page.tsx            # Home route rendering the portfolio
│   └── components/
│       └── Portfolio.tsx       # Portfolio sections, scroll reveal, and canvas scene
├── next.config.ts              # Next.js configuration
├── package.json                # Dependencies and scripts
└── tsconfig.json               # TypeScript configuration
```

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build and serve for production:**

   ```bash
   npm run build
   npm run start
   ```

4. **Run linting:**

   ```bash
   npm run lint
   ```

## Deployment

Deployed on Vercel from the `main` branch:

- **Production URL:** [https://husam-portfolio-beryl.vercel.app](https://husam-portfolio-beryl.vercel.app)
- **Project Alias:** [https://husam-portfolio-ihusamalis-projects.vercel.app](https://husam-portfolio-ihusamalis-projects.vercel.app)
