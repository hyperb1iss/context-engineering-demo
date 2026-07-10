# Context Engineering Demo

Interactive presentation on orchestrating AI agents for maximum impact.

## Project Overview

A 20-slide browser-based presentation built with React 19 demonstrating context engineering methodology through interactive widgets, real conversation simulations, and animated transitions.

**Stack:** React 19 · Motion · Tailwind 4 · Prezzer · Bun · TypeScript strict · Shiki

## Project Structure

```
src/
├── slides/           # 20 presentation slides (00-17, with 15b/15c branches)
├── components/       # Reusable UI components
│   └── _archive/     # Unused design system components (kept for reference)
├── data/conversations/  # Conversation mock data by workflow type
├── hooks/            # Navigation, keyboard, fullscreen, widget registration
├── contexts/         # SlideWidgetContext for widget lifecycle
├── lib/              # Theme (SilkCircuit), animations, syntax highlighting
└── styles/           # Global CSS + Tailwind config
```

## Key Patterns

### Slides
- Each slide is a self-contained component in `src/slides/`
- Numbered sequentially (00-17) with branch variants (15b, 15c)
- Registered in `src/slides/index.ts` — order matters
- Use `SlideContainer` wrapper for consistent transitions

### Components
- `ConversationPlayer` — Main widget rendering Claude Code UI with conversation playback
- `AgentSwarm` — Animated visualization of parallel agents
- `PhaseHeader` — Consistent phase/section headers
- `StatCounter` — Animated number counters
- Physics-based animations via Motion

### Conversations
- Defined in `src/data/conversations/` by workflow type
- Types: `User`, `Assistant`, `ToolUse`, `ToolResult`, `AgentSpawn`
- Central export in `data/conversations/index.ts`

### Theme (SilkCircuit)
- Colors defined in `src/lib/theme.ts`
- Electric Purple `#e135ff`, Neon Cyan `#80ffea`, Coral `#ff6ac1`
- Use theme tokens, not raw hex values

## Development

```bash
bun install       # Install the locked dependency graph
bun run dev       # Dev server on :3000
bun run build     # One self-contained dist/index.html
bun run check     # Format, lint, and typecheck
bun run format    # Format the project
```

## Conventions

### Data Widgets
- Always reference real data sources for widgets (metrics, logs, conversations)
- Never use mock data or placeholders

### Animations
- Use presets from `src/lib/animations.ts` where possible
- Slide transitions configured per-slide in `slideTransitions` array
- Stagger reveals at 80ms intervals

### Navigation
- Arrow keys: prev/next slide
- Space: start/pause widget playback
- F: toggle fullscreen
