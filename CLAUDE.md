# Context Engineering Presentation

React presentation for demonstrating context engineering patterns using Project Haven as a case study.

## Development

- **Dev server**: `pnpm dev` runs on **port 5678** (hot-reloading)
- **Build**: `pnpm build`
- **Package manager**: pnpm

## Tech Stack

- React + TypeScript + Vite
- Motion (framer-motion) for animations
- Tailwind CSS
- Iconoir icons (use `strokeWidth={2.5}` for chonkier icons)

## Design System

Theme colors defined in `src/lib/theme.ts`:
- `electricPurple` - Primary accent
- `neonCyan` - Secondary accent
- `coral` - Tertiary accent
- `successGreen` - Success states
- `errorRed` - Error states
- `electricYellow` - Warnings/highlights

## Slide Structure

Each slide in `src/slides/` follows a consistent pattern:
- Header with phase badge (number) + title
- `slide-content` class for proper padding
- `mb-4` bottom margin to avoid slider overlap
- Use Iconoir icons instead of emojis (except in CLI output displays)

## URL Navigation

Slides support hash-based navigation: `#1`, `#2`, etc. (1-indexed)
