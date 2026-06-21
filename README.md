# React Portfolio Site

An interactive, high-fidelity portfolio-style website built with React, TypeScript, and Vite. Originally created as a UI/UX redesign and design-audit exercise, it showcases case studies, an "about" section, an essays/writing section, and a playground area, styled with a tactile light-cream and terracotta aesthetic.

This is a template/demo build — the project copy, case studies, and "about" content are illustrative/sample content, not a real person's brand or biography.

## Features

- Animated hero and navigation built with [Motion](https://motion.dev/) (Framer Motion successor)
- Case-study cards with an expandable detail drawer
- "UI audit" panel component for design-critique style call-outs
- Essays/writing section and contact form
- Tailwind CSS v4 styling via `@tailwindcss/vite`
- Fully typed with TypeScript

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4
- Motion (animation)
- lucide-react (icons)
- Express (optional local server for production preview)

## Project Structure

```
src/
  App.tsx                 # Main app composition and sample project data
  components/
    Hero.tsx               # Landing/hero section
    Navigation.tsx          # Site navigation
    WorkCard.tsx             # Project preview cards
    CaseStudyDrawer.tsx       # Expandable case-study detail view
    Playground.tsx            # Interactive playground section
    AboutSection.tsx           # About/bio section
    Essays.tsx                  # Writing/essays section
    UIAuditPanel.tsx              # Design-audit callout component
    ContactForm.tsx                # Contact form
  types.ts                # Shared TypeScript types
  index.css               # Global styles / Tailwind entry
index.html
vite.config.ts
tsconfig.json
```

## Setup & Run

**Prerequisites:** Node.js 18+

```bash
npm install
npm run dev       # starts Vite dev server on http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build to dist/
npm run preview     # preview the production build
npm run lint          # type-check with tsc --noEmit
```

## Environment Variables

Copy `.env.example` to `.env` and fill in values as needed:

```bash
cp .env.example .env
```

| Variable   | Description                          |
|------------|---------------------------------------|
| `APP_URL`  | The URL where this app is hosted       |

## License

MIT
