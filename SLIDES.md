# Slide Content Structure

> Presentation outline based on the case study: "Maximizing Agent Context for Project Planning"

---

## Slide Deck Overview

| # | Slide | Type | Key Visual |
|---|-------|------|------------|
| 0 | Title | Hero | Glowing title, animated accents |
| 1 | The Problem | Statement | Pain points + noob convo mock |
| 2 | The Solution | Reveal | "Context Engineering" + pillars |
| 3 | Why Haven | Story | Status quo vs Haven vision |
| 4 | The Workflow | Diagram | 8-phase flow with examples |
| 5 | Phase 1: Brainstorm | Content | Claude.ai + plan doc scope |
| 6 | Phase 2: Handoff | Prompt | Full handoff prompt + callouts |
| 7 | Phase 3: Questions | Interactive | Q&A cards + conversation |
| 8 | Phase 4: Swarm | Animation | Agent swarm + 80 docs |
| 9 | Phase 5: Deep Dives | Content | Example decision + topics |
| 10 | Phase 6: Decisions | Table | 5 key architectural decisions |
| 11 | Phase 7: Sibyl | Diagram | CLI workflow + value props |
| 12 | Phase 8: Payoff | Stats | Built components + 4,860 LOC |
| 13 | Techniques (1/2) | List | Core prompting patterns |
| 14 | Techniques (2/2) | List | Advanced prompting patterns |
| 15 | Visual Validation | Workflow | agent-browser loop |
| 16 | Codex Cross-Check | Diagram | Hybrid Claude + Codex review |
| 17 | Meta Layer | Reveal | Recursive case study loop |
| 18 | Q&A | End | Summary stats + closing |

---

## Slide-by-Slide Content (Summary)

### Slide 0: Title
- Headline: Context Engineering
- Subhead: Orchestrating AI Agents for Maximum Impact
- Tagline: Project Haven built in ~6 hours with Claude Code

### Slide 1: The Problem
- Naive prompt habits cause context loss and rework
- Visual: noob conversation mock + pain points

### Slide 2: The Solution
- Reveal: Context Engineering
- Pillars: Brainstorm, Structure, Iterate, Execute

### Slide 3: Why Haven
- Status quo: cloud assistants control data and UX
- Vision: privacy-first, local-first, Home Assistant integration

### Slide 4: The Workflow
- 8 phases from idea to implementation
- Examples drawn from the Haven case study

### Slide 5: Phase 1 — Brainstorming
- Claude.ai extended thinking (no tools)
- Output: `project-haven-plan.md` (1,459 lines)
- Plan scope: architecture, roadmap, open questions

### Slide 6: Phase 2 — Handoff Prompt
- Full prompt from case study
- Techniques: file refs, explicit parallelism, version currency, Q&A
- Result: 20+ agents → 80 docs → 174,163 lines

### Slide 7: Phase 3 — Clarifying Questions
- Two fast decisions (API 33+, Moonrepo)
- Impact: prevented downstream refactors

### Slide 8: Phase 4 — Research Swarm
- 20+ agents running in parallel
- Output: 80 research docs (~175K lines) in ~1 hour

### Slide 9: Phase 5 — Deep Dives
- Example: Kotlin vs React Native (latency)
- 12+ focused deep dives to close gaps

### Slide 10: Phase 6 — Decisions
- Native Kotlin (not RN)
- Custom device-owner MDM
- HASS as source of truth
- WebView + voice overlay
- Hybrid Claude + HASS Assist

### Slide 11: Phase 7 — Sibyl
- Persistent memory and task graph
- 57 tasks organized across 8 phases

### Slide 12: Phase 8 — The Payoff
- Components shipped: server, voice pipeline, MCP stack
- 4,860 lines of production code
- 55+ passing tests
- Zero rework commits

### Slide 13: Techniques (1/2)
- File references over pasting
- Explicit parallelization
- Version currency
- Ask questions early

### Slide 14: Techniques (2/2)
- Convention references
- Deferred synthesis
- Numbered sections
- Reference implementations
- Force recommendations

### Slide 15: Visual Validation
- agent-browser loop: screenshot → analyze → iterate → verify

### Slide 16: Codex Cross-Check
- Hybrid Claude + Codex background review
- Fresh perspective + parallel verification

### Slide 17: Meta Layer
- This case study was built with the same process
- Prompting for meta layers is intentional

### Slide 18: Q&A
- Summary: ~6 hours investment, ~175K research lines, zero rework

---

## Animation Notes

### Global Transitions
- Slides: Spring physics (`stiffness: 300, damping: 30`)
- Direction-aware (left/right based on navigation)

### Element Animations
- Headlines: Fade in + slight y-translate
- Bullets: Staggered reveal (0.1s delay)
- Code blocks: Type-in effect or instant with highlight
- Stats: Counter animation from 0

### Special Effects
- Neon glow on key terms
- Animated accent lines
- Particle effects for "swarm" visualization (optional)

---

## Presenter Notes

Each slide component should support:
```tsx
interface SlideProps {
  notes?: string  // Presenter notes (hidden from audience)
}
```

Use keyboard shortcut `n` to toggle notes view.
