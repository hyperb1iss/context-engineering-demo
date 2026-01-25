# Slide Content Structure

> Presentation outline based on the case study: "Maximizing Agent Context for Project Planning"

---

## Slide Deck Overview

| # | Slide | Type | Key Visual |
|---|-------|------|------------|
| 0 | Title | Hero | Glowing title, animated accent |
| 1 | The Problem | Statement | Pain points list |
| 2 | The Solution | Big Idea | "Context Engineering" reveal |
| 3 | The Workflow | Diagram | 8-phase flowchart |
| 4 | Phase 1: Brainstorm | Content | Claude.ai screenshot/mockup |
| 5 | Phase 2: Handoff | Code | The actual prompt used |
| 6 | Phase 3: Questions | Interactive | Q&A flow diagram |
| 7 | Phase 4: Research Swarm | Animation | Agents spawning visual |
| 8 | Phase 5: Deep Dives | Content | Prompt examples |
| 9 | Phase 6: Decisions | Table | 5 key decisions |
| 10 | Phase 7: Sibyl | Diagram | Knowledge graph flow |
| 11 | Phase 8: Implementation | Stats | Code metrics |
| 12 | The Zero-Rework Effect | Comparison | Before/after diagram |
| 13 | ROI Summary | Stats | Investment vs return |
| 14 | Key Techniques | List | 9 techniques |
| 15 | Meta Layer | Reveal | This presentation! |
| 16 | Takeaways | List | Action items |
| 17 | Q&A | End | Contact/links |

---

## Detailed Slide Content

### Slide 0: Title

**Type:** Hero

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                                                             │
│           CONTEXT ENGINEERING                               │
│           ─────────────────────                             │
│                                                             │
│           How to 10x Agent Productivity                     │
│           with Structured Planning                          │
│                                                             │
│                                                             │
│           A Case Study from Project Haven                   │
│                                                             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Animation:**
- Title fades in with glow
- Subtitle slides up
- Accent line animates across

---

### Slide 1: The Problem

**Type:** Pain Points

**Headline:** "The Naive Approach Fails"

**Content:**
- "Just start coding" → constant context switching
- Research during implementation → debugging cycles
- No shared understanding → rework
- Agents guess at patterns → inconsistent code

**Visual:** Red X marks appearing next to each point

---

### Slide 2: The Solution

**Type:** Big Reveal

**Headline:** "Context Engineering"

**Definition:**
> The systematic practice of building comprehensive context
> BEFORE implementation, enabling agents to write correct
> code on the first attempt.

**Key stat (counter animation):**
```
ZERO rework commits
```

---

### Slide 3: The Workflow

**Type:** Animated Diagram

```
┌────────────────────────────────────────────────────────────────────┐
│                                                                    │
│   claude.ai      Claude Code      Claude Code      Sibyl          │
│   (brainstorm)   (research)       (deep dives)    (tasks)         │
│                                                                    │
│   ┌─────────┐    ┌─────────┐     ┌─────────┐     ┌─────────┐     │
│   │ Vision  │ ─▶ │ 68 docs │ ─▶  │ 12 docs │ ─▶  │ 57 tasks│ ─▶  │
│   │ & arch  │    │(breadth)│     │ (depth) │     │organized│     │
│   └─────────┘    └─────────┘     └─────────┘     └─────────┘     │
│                                                                    │
│   ~1 hour        ~1 hour         ~2 hours        ~30 min          │
│                                                                    │
└────────────────────────────────────────────────────────────────────┘
```

**Animation:** Each phase lights up sequentially with arrows flowing

---

### Slide 4: Phase 1 — Brainstorming

**Type:** Content + Visual

**Headline:** "Start with Extended Thinking"

**Why Claude.ai first:**
- Unlimited conversation for exploration
- Extended thinking for architecture
- No tools = pure ideation
- Easy iteration

**Output shown:**
- `project-haven-plan.md` (1,460 lines)
- Architecture diagram preview

---

### Slide 5: Phase 2 — The Handoff Prompt

**Type:** Code Block

**Headline:** "The Prompt That Started It All"

```
hey we're kicking off a new project!
checkout @docs/plans/project-haven-plan.md !!
read the whole thing!!

then let's spin up a bunch of subagents to:
1. plan out both the android app and server
2. plan out the ui with next.js
3. review my conventions in ~/dev/conventions
4. research the sota for all elements

your task is mass data gathering.
use many many agents.
research LATEST versions.
ask me questions to fill gaps.
```

**Annotations appearing:**
- "File reference (not paste)"
- "Explicit parallelization"
- "Current versions"
- "Invites Q&A"

---

### Slide 6: Phase 3 — Clarifying Questions

**Type:** Interactive Flow

**Headline:** "30 Seconds That Saved Hours"

**Q1:** "Target Android API level?"
- API 28+ (Android 9)
- API 30+ (Android 11)
- **API 33+ (Android 13)** ← Selected

**Q2:** "Monorepo tooling?"
- Nx
- Turborepo
- **Moonrepo** ← User's choice

**Impact:** These answers influenced 20+ research documents

---

### Slide 7: Phase 4 — Research Swarm

**Type:** Animated Visualization

**Headline:** "20+ Agents, 68 Documents, 1 Hour"

**Visual:** Agents spawning from center, each creating a document

**Wave breakdown:**
- Wave 1: Foundation (6 agents)
- Wave 2: Voice Pipeline (8 agents)
- Wave 3: Platform-Specific (6 agents)
- Wave 4: Infrastructure (10+ agents)

**Stat:** `174,163 lines of research`

---

### Slide 8: Phase 5 — Deep Dives

**Type:** Code Examples

**Headline:** "Breadth First, Then Depth"

**Example prompt structure:**
```
Create docs/research/haven-auth.md covering:

1. Overview - JWT with httponly cookies
2. Local email/password - Argon2 hashing
3. OAuth providers - GitHub flow
4. Device authorization - RFC 8628
5. API keys - For MCP servers
...
10. Recommendation - Clear choice

Include code examples.
Reference ~/dev/sibyl as pattern.
```

**Key:** Numbered sections ensure completeness

---

### Slide 9: Phase 6 — Decisions

**Type:** Table

**Headline:** "Research → Recommendations → Decisions"

| Decision | Choice | Why |
|----------|--------|-----|
| Android Framework | **Native Kotlin** | 10-20ms audio latency vs 50-100ms |
| Device Management | **Custom MDM** | Device owner via ADB, no 3rd party |
| Area Registry | **HASS is truth** | Users already have it configured |
| Dashboard UI | **WebView + Overlay** | Reuse HASS dashboards |
| Voice Routing | **Hybrid Claude/HASS** | Fast for simple, smart for complex |

---

### Slide 10: Phase 7 — Sibyl

**Type:** Diagram + Flow

**Headline:** "From Research to Execution"

**What is Sibyl:**
- Knowledge graph for persistent memory
- Task management with dependencies
- Learnings captured as searchable episodes

**Workflow:**
```
link project → check context → list tasks →
start task → do work → complete with learnings
```

**Stat:** `57 tasks organized across 8 phases`

---

### Slide 11: Phase 8 — Implementation

**Type:** Stats Grid

**Headline:** "The Payoff"

| Metric | Value |
|--------|-------|
| Lines of Code | **4,860** |
| Tests Passing | **55+** |
| Components Built | **9** |
| Time to Ship | **1.5 hours** |
| Rework Commits | **0** |

**Visual:** Counter animations for each number

---

### Slide 12: Zero-Rework Effect

**Type:** Before/After Comparison

**Headline:** "The Difference"

**Traditional:**
```
Write → Test → Fail → Debug → Rewrite → Test → Pass
       (multiple iterations)
```

**Context-First:**
```
Research → Specify → Write → Test → Pass
          (one iteration)
```

**Evidence:**
- No "fix" commits in git history
- All tests passed immediately
- No architecture rework

---

### Slide 13: ROI Summary

**Type:** Investment Table

**Headline:** "The Math"

| Investment | Time | Return |
|------------|------|--------|
| Brainstorming | 1 hour | Clear vision |
| Research swarm | 1 hour | Current info |
| Deep dives | 2 hours | Detailed specs |
| Task organization | 30 min | Parallel execution |
| **Total upfront** | **4.5 hours** | |
| Implementation | 1.5 hours | 4,860 lines, 55 tests |
| **Total** | **6 hours** | Production-ready |

**Callout:** "Without context engineering: 3-4x longer"

---

### Slide 14: Key Techniques

**Type:** Numbered List (staggered reveal)

1. **File references over pasting** — `@docs/plan.md` not paste
2. **Explicit parallelization** — "use many many agents"
3. **Version currency** — "research LATEST versions"
4. **Convention references** — point to existing patterns
5. **Open questions invitation** — "ask me any questions"
6. **Deferred synthesis** — research first, summarize later
7. **Numbered sections** — ensures comprehensive coverage
8. **Reference implementations** — `~/dev/sibyl` as pattern
9. **Force recommendations** — "10. Recommendation - clear choice"

---

### Slide 15: The Meta Layer

**Type:** Recursive Reveal

**Headline:** "This Presentation Was Built the Same Way"

**The prompt that created the case study:**
```
go and re-read our entire planning history
and write up a comprehensive markdown document
```

**Iterative deepening:**
- "dig into more of the conversation"
- "there's been new conversation about Sibyl"
- "keep digging... how context engineering influenced it"
- "get really meta and add a section about THIS"

**The lesson:** Agents don't add meta layers spontaneously. Ask for them.

---

### Slide 16: Takeaways

**Type:** Action List

**Headline:** "Try This Monday"

1. **Brainstorm in Claude.ai first** — Extended thinking for architecture
2. **Create a comprehensive plan doc** — 1000+ lines is fine
3. **Use file references** — `@path/to/doc.md`
4. **Request parallel agents** — "use many agents"
5. **Let agents ask questions** — "fill in any gaps"
6. **Force numbered sections** — "Cover: 1. X, 2. Y, 3. Z"
7. **Require recommendations** — "10. Clear choice with justification"
8. **Track tasks persistently** — Sibyl or similar
9. **Capture learnings** — Feed back into the knowledge graph

---

### Slide 17: Q&A / End

**Type:** Closing

**Headline:** "Questions?"

**Links:**
- Case study: `github.com/bliss/haven/docs/case-study-agent-context-planning.md`
- Sibyl: `github.com/bliss/sibyl`

**Contact:** (your info)

**Closing thought:**
> "The magic isn't in any single prompt.
> It's in the progression."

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
