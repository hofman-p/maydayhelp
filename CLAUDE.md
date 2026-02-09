# CLAUDE.md

## Project

MaydayMap — a website showing emergency phone numbers for every country via an interactive 3D globe.

## Stack

- Next.js 14+ (App Router)
- react-globe.gl (Three.js/WebGL)
- Tailwind CSS
- TypeScript
- Static JSON data — no backend, no database

## Directory Structure

```
app/           → Pages, layouts, and route handlers (App Router)
components/    → Reusable React components
data/          → Static data files
public/        → Static assets (globe textures, images, favicon)
```

## Key Files

- `data/emergencyNumbers.json` — all emergency numbers by country (ISO 3166-1 alpha-2 codes as keys)
- `app/layout.tsx` — root layout
- `app/page.tsx` — home page with globe

## Architecture Decisions

- **No backend**: all data is static JSON bundled at build time
- **No auth**: the site is fully public, read-only
- **WebGL globe**: uses react-globe.gl; should include a fallback for devices without WebGL support
- **Static export friendly**: the site can be exported as static HTML if needed

## Commands

```bash
npm run dev       # Start dev server (localhost:3000)
npm run build     # Production build
npm run lint      # Run ESLint
```

## Code Style

- TypeScript strict mode
- Functional components with hooks
- Tailwind for all styling (no CSS modules)
- Named exports for components
- File naming: kebab-case for files, PascalCase for components

## Data Format

`data/emergencyNumbers.json` structure:

```json
{
  "US": {
    "country": "United States",
    "police": "911",
    "fire": "911",
    "medical": "911"
  },
  "CR": {
    "country": "Costa Rica",
    "police": "911",
    "fire": "911",
    "medical": "911"
  }
}
```

## Notes

- License: GPL v3
- Keep the UI minimal and fast — this is an emergency tool
- Accessibility matters: ensure keyboard navigation and screen reader support
