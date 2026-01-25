# Context Engineering Demo

> A beautiful, animated React presentation showcasing context engineering principles for AI agent workflows.

## What Is This?

This is an interactive presentation built with React, Motion (Framer), and Tailwind CSS. It demonstrates how to maximize AI agent productivity through structured planning and comprehensive context building.

**Based on:** The [Project Haven case study](./case-study-agent-context-planning.md) — a real-world example of using Claude Code's parallel agent system to bootstrap a complex multi-platform voice assistant.

---

## The Irony

This presentation about context engineering was itself created using context engineering:

1. **Brainstormed** the case study structure
2. **Researched** best frameworks (Motion, Vite, fonts)
3. **Created specifications** (BUILD.md, DESIGN.md, SLIDES.md)
4. **Now implementing** the presentation

It's context engineering all the way down.

---

## Quick Start

```bash
# Create the project
npm create vite@latest . -- --template react-ts

# Install dependencies
npm install motion tailwindcss @tailwindcss/vite lucide-react

# Start development
npm run dev
```

---

## Documentation

| File | Purpose |
|------|---------|
| [BUILD.md](./BUILD.md) | Technical setup, configuration, code patterns |
| [DESIGN.md](./DESIGN.md) | SilkCircuit theme, colors, typography, effects |
| [SLIDES.md](./SLIDES.md) | Slide content structure, animations, presenter notes |
| [case-study-agent-context-planning.md](./case-study-agent-context-planning.md) | The full case study (source content) |

---

## Tech Stack

- **Vite** — Sub-second HMR, zero-config builds
- **React 19** — Latest features including ViewTransition
- **TypeScript** — Strict mode for type safety
- **Tailwind CSS v4** — CSS-first configuration
- **Motion (Framer Motion)** — Spring physics animations
- **Clash Display + Satoshi + Geist Mono** — Bold display + clean body + crisp code

---

## SilkCircuit Theme

A neon-infused dark theme:

| Color | Hex | Usage |
|-------|-----|-------|
| Electric Purple | `#e135ff` | Primary accent |
| Neon Cyan | `#80ffea` | Headlines, links |
| Coral | `#ff6ac1` | Code syntax |
| Electric Yellow | `#f1fa8c` | Warnings |
| Deep Black | `#050508` | Background |

---

## Keyboard Navigation

| Key | Action |
|-----|--------|
| `→` `↓` `Space` | Next slide |
| `←` `↑` | Previous slide |
| `Home` | First slide |
| `End` | Last slide |
| `f` | Toggle fullscreen |
| `n` | Toggle presenter notes |

---

## Project Structure

```
src/
├── components/       # SlideContainer, Navigation, CodeBlock, etc.
├── slides/           # Individual slide components (00-title, 01-problem, etc.)
├── hooks/            # useKeyboardShortcuts, useSlideNavigation
├── lib/              # animations.ts, theme.ts
└── styles/           # Tailwind + custom CSS
```

---

## Deployment

```bash
# Build for production
npm run build

# Deploy to Vercel
npx vercel

# Or GitHub Pages (add base to vite.config.ts)
```

---

## The Core Message

> "The magic isn't in any single prompt. It's in the progression:
> Brainstorm → Research → Deep Dive → Decide → Organize → Ship"

---

## License

MIT

---

*Built with context engineering principles, naturally.*
