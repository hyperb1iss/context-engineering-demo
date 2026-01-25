# Context Engineering Presentation Design

**Date**: 2025-01-24
**Status**: Approved
**Aesthetic**: Orchestration Terminal (Mission Control meets Cyberpunk)

---

## Overview

A 19-slide React presentation showcasing context engineering principles through the Haven case study. Two hero moments: the Research Swarm (buildup) and Implementation Payoff (climax).

## Aesthetic Direction

**Concept**: Mission Control meets Cyberpunk
- Command center feeling — orchestrating 20+ agents
- Deep blacks with neon accents punching through
- Data visualization energy — grids, flowing particles, scan lines
- Terminal vibes elevated to cinematic

**Visual Layers** (back to front):
1. Deep black base — `#050508`
2. Subtle grid pattern — thin `#1a1a2e` lines
3. Horizontal scan lines — animated, barely visible
4. Content — slides with glow effects
5. Particle layer — for swarm animations (canvas overlay)

## Color System (SilkCircuit + Orchestration Terminal)

```typescript
const theme = {
  colors: {
    // SilkCircuit Core
    electricPurple: '#e135ff',
    neonCyan: '#80ffea',
    coral: '#ff6ac1',
    electricYellow: '#f1fa8c',
    successGreen: '#50fa7b',
    errorRed: '#ff6363',

    // Orchestration Terminal
    deepBlack: '#050508',
    terminalBlack: '#0a0a0f',
    gridLine: '#1a1a2e',
    scanLine: 'rgba(128, 255, 234, 0.03)',

    // Semantic
    background: '#050508',
    surface: '#0d0d14',
    surfaceElevated: '#121220',
    textPrimary: '#f0f0f5',
    textMuted: '#6b6b80',
  },

  glow: {
    cyan: '0 0 20px rgba(128, 255, 234, 0.4), 0 0 40px rgba(128, 255, 234, 0.2)',
    purple: '0 0 20px rgba(225, 53, 255, 0.4), 0 0 40px rgba(225, 53, 255, 0.2)',
    coral: '0 0 15px rgba(255, 106, 193, 0.3)',
  },
};
```

## Typography

| Role | Font | Fallback |
|------|------|----------|
| Display | Clash Display | sans-serif |
| Body | Satoshi | sans-serif |
| Code | Geist Mono | Berkeley Mono, monospace |

## Animation System

**Spring Presets** (physics-based):
- `snappy`: stiffness 400, damping 30
- `smooth`: stiffness 200, damping 25
- `bouncy`: stiffness 300, damping 20
- `gentle`: stiffness 100, damping 20

**Key Animations**:
- Slide transitions: blur + slide with spring physics
- Staggered reveals: 80ms delay between items
- Counter animations: count-up with bouncy spring
- Glow pulse: 2s infinite loop for emphasis

## Project Structure

```
context-eng-demo/
├── src/
│   ├── components/
│   │   ├── SlideContainer.tsx
│   │   ├── Navigation.tsx
│   │   ├── CodeBlock.tsx
│   │   ├── PromptBlock.tsx
│   │   ├── DiagramBox.tsx
│   │   ├── RevealList.tsx
│   │   ├── StatCounter.tsx
│   │   ├── FlowDiagram.tsx
│   │   ├── AgentSwarm.tsx      # Canvas particle system
│   │   └── ImplementationDash.tsx
│   │
│   ├── slides/
│   │   ├── 00-Title.tsx
│   │   ├── 01-Problem.tsx
│   │   ├── ... (18 total)
│   │   └── index.ts
│   │
│   ├── lib/
│   │   ├── animations.ts
│   │   ├── theme.ts
│   │   └── shiki.ts
│   │
│   ├── hooks/
│   │   ├── useSlideNavigation.ts
│   │   ├── useKeyboardShortcuts.ts
│   │   └── useFullscreen.ts
│   │
│   ├── styles/
│   │   └── index.css
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── prompts/                  # Image generation prompts
│   ├── _style-guide.md
│   └── [slide-specific].md
│
├── docs/
│   └── plans/
│       └── 2025-01-24-presentation-design.md
│
├── biome.json
├── tsconfig.json
├── vite.config.ts
└── package.json
```

## Slide Breakdown

### Narrative Arc

```
                                            ┌─────────────────┐
                                            │  SLIDE 11       │
                                            │  IMPLEMENTATION │
                                            │  ★ THE PEAK ★   │
                                            └────────┬────────┘
                                                     │
                              ┌───────────┐          │
                              │ SLIDE 07  │          │
                              │ SWARM     │          │
                              │ (buildup) │          │
                              └─────┬─────┘          │
                                    │                │
    ┌────────┐                      │                │          ┌──────────┐
    │ PROBLEM│                      │                │          │ TAKEAWAY │
    │ (hook) │                      │                │          │ (land)   │
    └───┬────┘                      │                │          └────┬─────┘
        │                           │                │               │
────────┴───────────────────────────┴────────────────┴───────────────┴────────▶
   01  02  03  04  05  06  07  08  09  10  11  12  13  14  15  16  17
         ╰─────── SETUP ──────╯     ╰── BUILD ──╯     ╰─ RESOLVE ─╯
```

### Individual Slides

| # | Title | Type | Key Visual |
|---|-------|------|------------|
| 00 | Title | Hero | Glowing title, particle background |
| 01 | The Problem | Pain | Red-tinted pain points |
| 02 | The Solution | Reveal | "Context Engineering" types in |
| 03 | Why Haven | Story | Status quo vs Haven vision |
| 04 | The Workflow | Overview | 8-phase flow diagram |
| 05 | Phase 1: Brainstorm | Content | Claude.ai, extended thinking |
| 06 | Phase 2: Handoff | Code | Full prompt + callouts |
| 07 | Phase 3: Questions | Interactive | Q&A cards flipping |
| 08 | Phase 4: Swarm | **WOW** | AgentSwarm canvas — 20+ agents |
| 09 | Phase 5: Deep Dives | Content | Decision example + topics |
| 10 | Phase 6: Decisions | Table | 5 key decisions |
| 11 | Phase 7: Sibyl | Diagram | Knowledge graph visualization |
| 12 | Phase 8: Payoff | **WOW** | Implementation dashboard |
| 13 | Techniques (1/2) | List | Core techniques |
| 14 | Techniques (2/2) | List | Advanced techniques |
| 15 | Visual Validation | Workflow | agent-browser loop |
| 16 | Codex Cross-Check | Diagram | Hybrid review flow |
| 17 | Meta Layer | Recursive | Mind-bend moment |
| 18 | Q&A | End | Questions + summary stats |

## Key Components

### AgentSwarm (Slide 07)
Canvas-based particle system:
- 20+ "agents" as glowing dots
- Organic, flowing movement
- Lines connecting to output files
- Spawn animation when entering slide

### ImplementationDash (Slide 11)
Dashboard layout:
- 3 stat counters (4,860 lines / 55+ tests / ZERO rework)
- Progress bars for each component
- Git commit timeline with animated connections
- Checkmarks appearing with pop animation

### CodeBlock
Shiki-powered syntax highlighting:
- Custom SilkCircuit theme
- CRT glow effect container
- Optional typing animation
- Line highlighting
- Scan line overlay

### PromptBlock
For showing prompts:
- Distinct organic feel
- Annotation callouts
- Gradient border

## Tech Stack

- **Framework**: Vite + React 19
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS v4
- **Animation**: Motion v12 (spring physics)
- **Syntax**: Shiki (build-time)
- **Linting**: Biome
- **Package Manager**: pnpm

## Image Prompts

Create `prompts/_style-guide.md` with design system for image generation.
Create slide-specific prompt files for any slides needing generated images.

---

*Design approved 2025-01-24*
