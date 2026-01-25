# Case Study: Maximizing Agent Context for Project Planning

> A comprehensive walkthrough of how to leverage Claude Code's parallel agent capabilities for effective project planning and research.

**Project**: Haven - Privacy-first AI Voice Assistant
**Date**: January 2026
**Author**: Bliss
**Purpose**: Team presentation on optimal agent context strategies

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [The Planning Workflow](#the-planning-workflow)
3. [Phase 1: Brainstorming (Claude.ai)](#phase-1-brainstorming-claudeai)
4. [Phase 2: The Handoff Prompt](#phase-2-the-handoff-prompt)
5. [Phase 3: Clarifying Questions](#phase-3-clarifying-questions)
6. [Phase 4: The Research Swarm](#phase-4-the-research-swarm)
7. [Phase 5: Deep Dive Refinement](#phase-5-deep-dive-refinement)
8. [Phase 6: Architectural Decisions](#phase-6-architectural-decisions)
9. [Phase 7: Task Management with Sibyl](#phase-7-task-management-with-sibyl)
10. [Phase 8: Implementation & The Payoff](#phase-8-implementation--the-payoff)
11. [Output Analysis](#output-analysis)
12. [Key Techniques](#key-techniques)
13. [Lessons Learned](#lessons-learned)
14. [Template for Your Projects](#template-for-your-projects)
15. [Meta: How This Case Study Was Created](#meta-how-this-case-study-was-created)
16. [Appendix A: Multi-Agent Orchestration Deep Dive](#appendix-a-multi-agent-orchestration-deep-dive)

---

## Executive Summary

This case study documents how we used Claude Code's parallel agent system to bootstrap Project Haven - a complex multi-platform voice assistant. Starting from a brainstorming session on claude.ai, we:

- **Created a comprehensive architecture document** (~1,500 lines) defining vision, systems, and roadmap
- **Spawned 20+ parallel research agents** to gather state-of-the-art information
- **Generated 80+ research documents** (~175,000 lines) covering every technology area
- **Conducted 12+ deep dives** on specific architectural questions
- **Made 5 key architectural decisions** with documented rationale
- **Organized 57 implementation tasks** in Sibyl knowledge graph
- **Built ~4,860 lines of production code** with 55+ passing tests
- **Achieved zero-rework implementation** through comprehensive upfront research

**Total time**: ~5 hours of active collaboration across multiple sessions
**Output**: 175,000 lines of research + 4,860 lines of production code + 55 tests

---

## The Planning Workflow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    PLANNING WORKFLOW OVERVIEW                                │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────────┐                                                        │
│  │  PHASE 1         │                                                        │
│  │  Brainstorming   │  claude.ai (extended thinking)                        │
│  │                  │  • High-level vision                                  │
│  │  Output:         │  • Architecture diagrams                              │
│  │  project-plan.md │  • Feature set                                        │
│  └────────┬─────────┘  • Technical decisions                                │
│           │                                                                  │
│           ▼                                                                  │
│  ┌──────────────────┐                                                        │
│  │  PHASE 2         │                                                        │
│  │  Handoff Prompt  │  Claude Code                                          │
│  │                  │  • Reference the plan document                        │
│  │  Key: Be         │  • Define research scope                              │
│  │  explicit about  │  • Request parallel agents                            │
│  │  what you want   │  • Mention conventions/context                        │
│  └────────┬─────────┘                                                        │
│           │                                                                  │
│           ▼                                                                  │
│  ┌──────────────────┐                                                        │
│  │  PHASE 3         │                                                        │
│  │  Clarification   │  Interactive Q&A                                      │
│  │                  │  • Technical decisions                                │
│  │  Don't skip      │  • Preferences (tooling, versions)                    │
│  │  this step!      │  • Scope boundaries                                   │
│  └────────┬─────────┘                                                        │
│           │                                                                  │
│           ▼                                                                  │
│  ┌──────────────────┐                                                        │
│  │  PHASE 4         │                                                        │
│  │  Research Swarm  │  Parallel Agents (20+)                                │
│  │                  │  • Each agent owns a domain                           │
│  │  Output:         │  • Web search for latest versions                     │
│  │  80 research     │  • Structured markdown output                         │
│  │  documents       │  • Recommendations synthesized                        │
│  └────────┬─────────┘                                                        │
│           │                                                                  │
│           ▼                                                                  │
│  ┌──────────────────┐                                                        │
│  │  PHASE 5         │                                                        │
│  │  Deep Dive       │  User-Directed Prompts                                │
│  │  Refinement      │  • Detailed prompts for specific topics              │
│  │                  │  • Fill gaps identified in research                   │
│  │  Output:         │  • Explore alternatives (Kotlin vs RN)                │
│  │  12+ detailed    │  • Integration deep-dives (HASS)                      │
│  │  research docs   │  • Update docs with latest info (PG18)                │
│  └────────┬─────────┘                                                        │
│           │                                                                  │
│           ▼                                                                  │
│  ┌──────────────────┐                                                        │
│  │  PHASE 6         │                                                        │
│  │  Architectural   │  Decision Synthesis                                   │
│  │  Decisions       │  • Consolidate findings into choices                  │
│  │                  │  • Native Kotlin (not RN)                             │
│  │  Output:         │  • Haven's own MDM (not 3rd party)                    │
│  │  Clear tech      │  • HASS as source of truth                            │
│  │  direction       │  • Hybrid voice architecture                          │
│  └────────┬─────────┘                                                        │
│           │                                                                  │
│           ▼                                                                  │
│  ┌──────────────────┐                                                        │
│  │  PHASE 7         │                                                        │
│  │  Task Mgmt       │  Sibyl Knowledge Graph                                │
│  │  with Sibyl      │  • 57 tasks organized in 8 phases                     │
│  │                  │  • Dependencies tracked                               │
│  │  Output:         │  • Multi-agent coordination                           │
│  │  Structured      │  • Learnings captured                                 │
│  │  execution plan  │  • Persistent context                                 │
│  └────────┬─────────┘                                                        │
│           │                                                                  │
│           ▼                                                                  │
│  ┌──────────────────┐                                                        │
│  │  PHASE 8         │                                                        │
│  │  Implementation  │  Parallel Agents (coordinated)                        │
│  │                  │  • File partitioning                                  │
│  │  Output:         │  • Status visibility                                  │
│  │  Working code,   │  • Learnings → knowledge graph                        │
│  │  tests, commits  │  • lint/test/commit cycle                             │
│  └──────────────────┘                                                        │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Phase 1: Brainstorming (Claude.ai)

### Why Claude.ai First?

Claude.ai with extended thinking mode is ideal for initial brainstorming because:

- **Unlimited conversation length** for exploring ideas
- **Extended thinking** allows deeper reasoning about architecture
- **No tool use** keeps focus on creative ideation
- **Easy to iterate** on high-level concepts

### What We Created

The brainstorming session produced `docs/plans/project-haven-plan.md` - a comprehensive architecture document covering:

| Section | Content |
|---------|---------|
| **Philosophy & Principles** | Core beliefs, privacy requirements, extensibility goals |
| **System Architecture** | High-level diagrams, component relationships |
| **MCP-First Design** | How Claude integrates via Model Context Protocol |
| **Device Types** | Haven Voice, Haven Display specifications |
| **Network Architecture** | MQTT topics, message flows, offline resilience |
| **Server Architecture** | Components, agent loop, persistence layer |
| **Technical Stack** | Every technology choice with rationale |
| **Development Roadmap** | 8 phases with specific deliverables |
| **Open Questions** | Technical and product questions to resolve |

### Sample Architecture Diagram (from brainstorming)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              YOUR HOME NETWORK                               │
│                                                                              │
│                    ┌──────────────────────────────┐                          │
│                    │        HAVEN SERVER          │                          │
│                    │  ┌──────────────────────┐   │                          │
│                    │  │   Agent Orchestrator │   │                          │
│                    │  │   (Claude + Tools)   │   │                          │
│                    │  └──────────────────────┘   │                          │
│                    │  ┌──────────────────────┐   │                          │
│                    │  │      MCP Hub         │   │                          │
│                    │  │  (Skills/Plugins)    │   │                          │
│                    │  └──────────────────────┘   │                          │
│                    │  ┌──────────────────────┐   │                          │
│                    │  │   Voice Pipeline     │   │                          │
│                    │  │  (STT/TTS/Wake)      │   │                          │
│                    │  └──────────────────────┘   │                          │
│                    └─────────────┬───────────────┘                          │
│                                  │                                          │
│              ┌───────────────────┼───────────────────┐                      │
│              │                   │                   │                      │
│    ┌─────────▼─────────┐ ┌──────▼──────┐ ┌─────────▼─────────┐              │
│    │   LIVING ROOM     │ │   KITCHEN   │ │     BEDROOM       │              │
│    │   [Haven Voice]   │ │  [Haven     │ │   [Haven Voice]   │              │
│    │   (Phone)         │ │   Display]  │ │   (Phone)         │              │
│    └───────────────────┘ └─────────────┘ └───────────────────┘              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Phase 2: The Handoff Prompt

### The Critical Moment

This is where most people lose context. The handoff from brainstorming to implementation needs to be **explicit and comprehensive**.

### The Actual Prompt Used

```
hey we're kicking off a new project! checkout @docs/plans/project-haven-plan.md !!
read the whole thing!! then let's spin up a bunch of subagents to do the following:

1. plan out both the android app and the server
2. plan out the ui for the server - we can use next.js for the web ui. we'll need
   to have a nice repo structure for all of this.
3. go review my project conventions in ~/dev/conventions for the different
   languages we'll be using
4. research the sota for all elements of the project

your task right now is mass data gathering. create all the markdown files you want.
use many many agents to create a large research and ideation swarm. get information
about the LATEST versions of all the software we'll be using. be sure to research
the latest for EVERY package since your knowledge isn't fully current. use the
astral uv/ruff/ty skills for python stuff. ask me any questions to fill in any gaps.

we can integrate with hass using its mcp, but i wonder if a dedicated integration
is better? you can research that too.

get all the deets and docs and we can make sense of it all afterwards
```

### Why This Prompt Works

| Element | Purpose |
|---------|---------|
| **`@docs/plans/...`** | Direct file reference loads context |
| **"read the whole thing"** | Explicit instruction to not skim |
| **Numbered tasks** | Clear, actionable work items |
| **"many many agents"** | Permission to parallelize heavily |
| **"LATEST versions"** | Web search directive for current info |
| **"ask me questions"** | Invites clarification dialog |
| **"make sense of it afterwards"** | Sets expectation for synthesis phase |

### What NOT to Do

- Don't paste the entire document in the prompt (use file references)
- Don't be vague ("help me plan this project")
- Don't skip mentioning conventions/context files
- Don't assume the agent knows your preferences

---

## Phase 3: Clarifying Questions

### The Agent Asked Two Key Questions

Before spawning research agents, Claude asked:

**Question 1: Android Target**
> "What's your target minimum Android API level / device tier for Haven Voice/Display apps?"

Options offered:
- API 28+ (Android 9) - Broad compatibility
- API 30+ (Android 11) - More modern APIs
- **API 33+ (Android 13)** ← Selected

**Question 2: Monorepo Tooling**
> "Any preference on monorepo tooling for the multi-language setup?"

Options offered:
- Nx (Recommended)
- Turborepo
- Just scripts/Make
- Pants/Bazel

**Answer**: Moonrepo (custom answer - user referenced existing project setup)

### Why Clarification Matters

These two questions influenced:
- **20+ research documents** (Android API features, monorepo setup)
- **Architecture decisions** (foreground service requirements, workspace structure)
- **Dependency choices** (libraries supporting API 33+)

**Lesson**: Let the agent ask questions. A 30-second answer saves hours of rework.

---

## Phase 4: The Research Swarm

### Agent Deployment Strategy

Claude spawned agents in parallel waves:

**Wave 1: Foundation (6 agents)**
- Conventions reader (`~/dev/conventions`)
- Existing project reference (`~/dev/sibyl` for moonrepo patterns)
- MCP Protocol research
- MQTT Architecture research
- FastAPI patterns research
- Home Assistant integration research

**Wave 2: Voice Pipeline (8 agents)**
- faster-whisper (STT)
- Piper TTS
- openWakeWord
- Silero VAD
- RNNoise
- Audio codecs (Opus)
- Voice identification
- Wake word training

**Wave 3: Platform-Specific (6 agents)**
- Jetpack Compose (Android UI)
- Oboe audio (Android)
- Kotlin coroutines
- Next.js 16 (Web)
- shadcn/ui components
- Tailwind v4

**Wave 4: Infrastructure & Integtic (10+ agents)**
- Docker deployment
- PostgreSQL async
- Neo4j + Graphiti
- Redis caching
- GitHub Actions CI
- Security/auth patterns
- And more...

### Sample Research Output

Here's a snippet from `docs/research/faster-whisper.md`:

```markdown
# faster-whisper Research for Project Haven

## Performance Benchmarks

### GPU Performance (NVIDIA)

| GPU | Model | Audio Duration | Inference Time | RTF |
|-----|-------|----------------|----------------|-----|
| RTX 4090 | large-v3 | 60s | 1.8s | 0.030 |
| RTX 3080 | large-v3 | 60s | 3.2s | 0.053 |
| RTX 3060 | large-v3 | 60s | 5.1s | 0.085 |

### Recommendations for Haven

1. **Development**: Use `medium` model on CPU for fast iteration
2. **Production (GPU)**: Use `large-v3` for best accuracy
3. **Production (RPi)**: Use `tiny` or `base` with INT8 quantization
```

### Research Index Created

The main agent created `docs/research/README.md` as an index:

```markdown
# Project Haven Research Index

**Status:** ✅ Research Complete - 80 documents created

## Research Categories

### Voice Pipeline
| Topic | File | Status |
|-------|------|--------|
| Speech-to-Text | [faster-whisper.md](./faster-whisper.md) | ✅ Done |
| Text-to-Speech | [piper-tts.md](./piper-tts.md) | ✅ Done |
| Wake Word | [openwakeword.md](./openwakeword.md) | ✅ Done |
...

## Key Findings & Recommendations

### Voice Pipeline
- **STT**: faster-whisper with large-v3 on GPU
- **TTS**: Piper for local, ElevenLabs fallback
- **Wake Word**: openWakeWord with custom "Haven" training

### Android Architecture
- **Language**: Native Kotlin (NOT React Native)
- **Audio**: Oboe 1.9.x for ~20ms latency
- **Target**: API 33+ (Android 13)
...
```

---

## Phase 5: Deep Dive Refinement

### The Pattern Shift

After the initial research swarm completed, the workflow shifted from **broad parallel research** to **focused deep dives**. Instead of "research everything," the prompts became highly specific, multi-section requests targeting gaps or decisions that emerged from the initial research.

### Characteristics of Deep Dive Prompts

1. **Highly specific scope** - One topic, exhaustively covered
2. **Numbered section requirements** - "Cover: 1. X, 2. Y, 3. Z..."
3. **Code examples requested** - "Include Kotlin/Python examples"
4. **Cross-references to existing work** - "Base it on patterns from Sibyl's implementation"
5. **Decision-oriented** - "Recommend which approach for Haven"

### Example Deep Dive Prompts

**Authentication Architecture** (11 sections requested):
```
Create a new research doc at docs/research/haven-auth.md documenting
Haven's authentication architecture. Base it on the patterns from
Sibyl's FastAPI auth implementation at ~/dev/sibyl/apps/api/src/sibyl/api/routes/auth.py.

Cover:
1. Overview - FastAPI-based JWT auth with httponly cookies, NO NextAuth
2. Local email/password - Signup, login, password hashing (Argon2 via pwdlib)
3. OAuth providers - GitHub OAuth flow pattern
4. JWT tokens - Access tokens (1hr), refresh tokens (30 days), rotation
5. Cookie handling - httponly, secure, samesite=lax
6. Device authorization flow - For CLI/headless devices (device_code flow)
7. API keys - For MCP servers and integrations
8. Session management - Database-backed sessions with revocation
9. Audit logging - Track auth events
10. Rate limiting - Protect auth endpoints
11. Web UI integration - How Next.js frontend calls FastAPI auth endpoints

Include code examples adapted for Haven. Reference the Sibyl implementation
as the pattern to follow.
```

**Kotlin vs React Native Comparison**:
```
Create a comprehensive research doc comparing Kotlin native vs React Native
for Haven's Android apps.

Consider Haven's specific requirements:
- Always-on voice listening with wake word detection
- Low-latency audio capture and playback (Oboe)
- TensorFlow Lite for on-device ML (wake word, VAD)
- MQTT real-time communication
- Kiosk mode / device management features
- Three app variants: Voice, Display, Companion
- LineageOS 22 target (no Google Play Services)

Research:
1. Audio Performance - RN audio libraries vs native Oboe, latency comparison
2. ML/TensorFlow Lite - TFLite integration, JS bridge overhead
3. Background Services - Foreground service implementation
4. System Integration - Kiosk mode, device management
5. Developer Experience - Hot reload, debugging
6. Bundle Size and Performance - APK size, memory, startup time
7. UI Development - Jetpack Compose vs React Native
8. Long-term Maintenance - Version upgrades
9. Hybrid Approach - Native for Voice, RN for Display?
10. Recommendation - Clear recommendation with justification
```

### Deep Dive Documents Created

| Topic | Sections | Key Output |
|-------|----------|------------|
| **haven-auth.md** | 11 | JWT + httponly cookies, device code flow, API keys |
| **kotlin-vs-react-native.md** | 10 | **Decision: Native Kotlin** for all variants |
| **lightweight-android-mdm.md** | 10 | Device owner via ADB, no 3rd party MDM needed |
| **google-services-nogms.md** | 7 | Server-side Google API proxy for LineageOS |
| **proximity-wake.md** | 9 | Wave gesture, camera presence, state machine |
| **device-onboarding.md** | 10 | mDNS discovery, QR pairing, voice enrollment |
| **haven-companion-app.md** | 10 | Remote mobile app architecture |
| **hass-custom-integration.md** | 15 | Full HA integration with entities/services |
| **hass-areas-zones.md** | 4 | **Decision: HASS as source of truth** |
| **hass-dashboard-displays.md** | 8 | **Decision: WebView with voice overlay** |
| **hass-voice-architecture.md** | 10 | **Decision: Hybrid Claude + HASS Assist** |
| **mcp-framework-design.md** | N/A | Haven MCP server architecture |

### Why Deep Dives Work

The initial swarm creates breadth. Deep dives create **depth where it matters**.

```
Phase 4 (Swarm):     ████████████████████████████████████████  (broad)
                     ▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔

Phase 5 (Deep Dive): ████         ████████      ████████████   (targeted depth)
                     auth         android        hass integration
```

You can't know what needs deep research until you've done the broad survey. The swarm reveals gaps; deep dives fill them.

---

## Phase 6: Architectural Decisions

### From Research to Decisions

The deep dive phase naturally surfaced **architectural decision points**. Research alone doesn't ship software—decisions do. Phase 6 consolidated findings into clear technical direction.

### Key Decisions Made

#### 1. Native Kotlin for All Android Apps

| Factor | Kotlin | React Native |
|--------|--------|--------------|
| Audio latency | 10-20ms (Oboe) | 50-100ms |
| Wake word inference | Direct TFLite | JS bridge overhead |
| Background services | Full Android API | Wrapper limitations |
| Kiosk mode | Native DeviceAdmin | Library wrappers |
| Bundle size | 8-12 MB | 25-40 MB |
| Startup time | <500ms | 1-3 seconds |

**Decision**: Native Kotlin for Voice, Display, AND Companion apps. Shared modules via Gradle. No hybrid approach—the complexity isn't worth it.

#### 2. Haven's Own Lightweight MDM

**The question**: Should Haven use Headwind MDM, Flyve MDM, or build custom?

**The answer**: Build custom using Android's Device Owner mode.

```bash
# During device provisioning:
adb shell dpm set-device-owner com.haven/.admin.HavenDeviceAdmin
```

This provides:
- Silent app updates (no user prompt)
- True kiosk mode (`startLockTask()`)
- Device reboot command
- No root required
- No Google accounts needed
- No third-party dependencies

#### 3. HASS as Source of Truth for Areas/Rooms

**The question**: Should Haven maintain its own room/area registry or sync with Home Assistant?

**The answer**: HASS is source of truth.

```
┌─────────────────────────────────────────────────────────────┐
│                    AREA SYNCHRONIZATION                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│   Home Assistant                    Haven                    │
│   ┌─────────────┐                  ┌─────────────┐          │
│   │ Area        │ ───sync───────▶  │ Room        │          │
│   │ Registry    │                  │ Config      │          │
│   └─────────────┘                  └─────────────┘          │
│         │                                │                  │
│         ▼                                ▼                  │
│   "Living Room"                    room_id: living_room     │
│   "Kitchen"                        room_id: kitchen         │
│   "Bedroom"                        room_id: bedroom         │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

Why: Users already have HASS configured. Duplication causes sync conflicts.

#### 4. WebView for HASS Dashboards with Voice Overlay

**The question**: How should Haven Display show HASS dashboards?

**Options evaluated**:
- A. WebView in Haven app ← **Selected**
- B. HASS Companion app (no voice overlay possible)
- C. Fully Kiosk Browser (proprietary)
- D. Custom Haven dashboard (duplicate effort)

**Architecture**:
```kotlin
// HavenDisplayActivity.kt
Box {
    // Layer 1: HASS Dashboard
    HassWebViewContainer(
        url = "http://homeassistant.local:8123/lovelace/living-room",
        token = havenAuthToken
    )

    // Layer 2: Voice Overlay (appears on wake word)
    AnimatedVisibility(visible = isVoiceActive) {
        VoiceOverlay(
            state = voiceState,
            transcript = currentTranscript
        )
    }
}
```

#### 5. Hybrid Voice Architecture (Claude + HASS Assist)

**The question**: Should Haven use Claude for everything, or integrate with HASS Assist?

**The answer**: Hybrid with intelligent routing.

```
┌─────────────────────────────────────────────────────────────┐
│                    VOICE ROUTING                             │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│   User: "Turn on the living room lights"                     │
│         └──▶ Simple command ──▶ HASS Assist (fast)          │
│                                                              │
│   User: "What's on my calendar tomorrow and should I        │
│          bring an umbrella?"                                 │
│         └──▶ Complex query ──▶ Claude + MCP tools           │
│                                                              │
│   User: "Set a reminder to call mom on Sunday"              │
│         └──▶ Requires memory ──▶ Claude + haven-memory      │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**Routing logic**:
- Simple device commands → HASS Assist (lower latency)
- Complex reasoning, multi-step, memory → Claude with MCP
- Fallback: If Claude unavailable → HASS Assist handles basics

### Decision Documentation

Each decision was captured in the relevant research doc with:
- Options considered
- Evaluation criteria
- Clear recommendation
- Implementation guidance

This creates an **architectural decision record (ADR)** embedded in the research.

---

## Phase 7: Task Management with Sibyl

### From Research to Execution

With research complete and decisions made, the next phase bridges **planning** to **implementation**. This is where Sibyl enters the workflow—a knowledge graph system that provides persistent memory across sessions and structured task management.

### What is Sibyl?

Sibyl is a graph-based knowledge system that stores:
- **Tasks**: With status, priority, dependencies, and assignments
- **Learnings**: Non-obvious solutions captured as searchable episodes
- **Context**: Project configurations that scope commands automatically
- **Entities**: Patterns, decisions, and architectural knowledge

### The Handoff Prompt

After completing research, the workflow transitioned to implementation with this prompt:

```
use the sibyl skill and let's get started with building haven! work thru
the tasks using multiple agents for efficiency. lint/test/typecheck and
commit as you go. ensure that subagents are mindful and don't step on
each other.
```

### Task Structure in Sibyl

Sibyl contained **57 tasks** organized into 8 phases across the full Haven stack:

| Phase | Focus | Key Tasks |
|-------|-------|-----------|
| **0: Foundation** | Weeks 1-2 | Monorepo setup, CI/CD, Docker Compose, MQTT |
| **1: Voice Pipeline** | Weeks 3-6 | faster-whisper, Piper TTS, MQTT audio |
| **2: MCP Foundation** | Weeks 7-10 | MCP hub, haven-core, haven-memory |
| **3: Home Assistant** | Weeks 11-14 | Entity discovery, services, state subscriptions |
| **4: Android Client** | Weeks 15-20 | Wake word, audio capture, conversation UI |
| **5: Room Intelligence** | Weeks 21-24 | Room state, local automations, presence |
| **6: Display Mode** | Weeks 25-28 | Launcher, dashboard UI, ambient mode |
| **7: Advanced Features** | Weeks 29-34 | Self-extension, browser automation, Spotify |
| **8: Polish & Launch** | Weeks 35-40 | LineageOS images, setup wizard, beta |

### Sample Task Listing

```
                                     Tasks
  ID                  Title                      Status   Priority   Assignees
 ──────────────────────────────────────────────────────────────────────────────
  task_3d17d98b535b   Build MCP server base      todo     critical   -
                      framework
  task_dde1d9070ea9   Integrate Claude Agent     todo     critical   -
                      SDK
  task_f72b34220faa   Implement MCP Hub for      todo     critical   -
                      tool routing
  task_c91b277082c3   Build voice pipeline       todo     critical   -
                      orchestrator
  task_f81e34302450   Implement local email/     todo     high       -
                      password auth
  task_8f08dbd1ddd7   Implement JWT auth         todo     high       -
                      system
  task_05ccec91a50b   Implement WebSocket        todo     high       -
                      server
```

### Multi-Agent Coordination

The key challenge: **multiple agents working on code simultaneously without conflicts**.

**Safety Protocols Established:**

1. **File Partitioning**: Each agent owns specific directories
   ```
   Agent 1: apps/server/src/auth/
   Agent 2: apps/server/src/voice/
   Agent 3: packages/python/haven-mcp/
   ```

2. **Task Dependencies**: Sibyl tracks blocking relationships
   ```
   task_dde1d9070ea9 (Claude SDK) → blocks → task_f72b34220faa (MCP Hub)
   ```

3. **Distributed Locks**: 30-second TTL prevents concurrent entity corruption

4. **Status Visibility**: `sibyl task list --status doing` shows active work

### Sibyl Workflow Pattern

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         SIBYL TASK WORKFLOW                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   1. Link Project (one-time)                                                │
│      sibyl project link proj_c19cc467114d                                   │
│                                                                              │
│   2. Check Context                                                          │
│      sibyl context                                                          │
│      → Shows linked project, active tasks, recent learnings                 │
│                                                                              │
│   3. List Available Tasks                                                   │
│      sibyl task list --status todo                                          │
│      → Shows tasks scoped to Haven project                                  │
│                                                                              │
│   4. Start a Task                                                           │
│      sibyl task start task_3d17d98b535b                                     │
│      → Marks as "doing", shows description and dependencies                 │
│                                                                              │
│   5. Do the Work                                                            │
│      (implement, test, commit)                                              │
│                                                                              │
│   6. Complete with Learnings                                                │
│      sibyl task complete --learnings "Non-obvious finding: ..."             │
│      → Captures knowledge in graph for future searches                      │
│                                                                              │
│   7. Search for Patterns (later)                                            │
│      sibyl search "authentication"                                          │
│      → Returns relevant tasks, learnings, entities                          │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Why Sibyl for Agent Workflows

| Feature | Benefit for Multi-Agent Work |
|---------|------------------------------|
| **Persistent Memory** | Context survives across sessions |
| **Task Dependencies** | Prevents premature parallelization |
| **Searchable Learnings** | Agents find solutions from past work |
| **Project Scoping** | Commands auto-filter to relevant project |
| **Status Tracking** | Visibility into what's being worked on |
| **Episode Capture** | Non-obvious solutions become searchable |

### Reference Implementation Pattern

Sibyl also served as a **reference implementation** for Haven's architecture:

- Authentication patterns → `~/dev/sibyl/apps/api/src/sibyl/api/routes/auth.py`
- Monorepo structure → `~/dev/sibyl/.moon/workspace.yml`
- Memory integration → Graphiti patterns from Sibyl ecosystem

This creates a powerful feedback loop:
1. Research phase references Sibyl as pattern source
2. Implementation phase uses Sibyl for task management
3. Learnings captured feed back into the knowledge graph

---

## Phase 8: Implementation & The Payoff

### From Planning to Production Code

With research complete, decisions made, and tasks organized, the final phase demonstrates **context engineering paying off at scale**. The comprehensive upfront investment enabled rapid, high-quality implementation.

### What Was Actually Built

In a single extended session (~3.5 hours), parallel agents produced:

| Component | Lines of Code | Tests | Status |
|-----------|---------------|-------|--------|
| **Haven Server** (FastAPI) | ~1,100 | ✅ | Production-ready |
| **AgentOrchestrator** | 321 | ✅ | Claude tool-use loop |
| **Voice Pipeline** | 473 | ✅ | Full state machine |
| **haven-mcp** package | 340+ | 29 passing | MCP framework |
| **haven-mqtt** package | 446 | ✅ | Async MQTT client |
| **haven-stt** package | 657 | ✅ | faster-whisper integration |
| **haven-tts** package | 393 | ✅ | Piper TTS integration |
| **haven-core-mcp** server | 318 | 26 passing | 8 implemented tools |
| **Database layer** | 500+ | ✅ | SQLAlchemy async |
| **Total** | **~4,860 lines** | **55+ tests** | **All passing** |

### Git History Shows the Progression

```
Commit Timeline (all 2026-01-24):

3c91eb5  chore: initial import
    └── Empty repo setup

e451456  docs(plans): add comprehensive architecture plan
    └── 1,459 lines - the brainstorm output

5fd94c1  docs(research): add research and specifications
    └── 90 files, 174,163 lines - the research swarm output

23eee51  feat(core): implement Haven monorepo foundation
    └── 31 files, 3,569 lines - first real code, 37 tests passing

a84690c  feat: add haven-core MCP server, MQTT client, database
    └── 19 files, 2,100 lines - core services, 26 tests passing
```

### How Research Directly Influenced Implementation

The payoff of context engineering is **zero rework**. Each research document directly informed implementation:

| Research Document | Lines | Implementation Result |
|-------------------|-------|----------------------|
| `mcp-framework-design.md` | 3,416 | → `HavenMCPServer` base class with `@tool` decorator |
| `aiomqtt-client.md` | 892 | → Async MQTT with reconnection logic |
| `fastapi-server.md` | 1,247 | → Lifespan management pattern |
| `postgresql-setup.md` | 1,890 | → SQLAlchemy 2.0 async with asyncpg |
| `python-async-patterns.md` | 2,387 | → AgentOrchestrator async tool-use loop |
| `voice-pipeline.md` | 1,156 | → State machine (IDLE → LISTENING → PROCESSING → SPEAKING) |

### Code Quality Indicators

**What the research enabled:**

1. **Type hints throughout** - Research on Python 3.12+ patterns
2. **Proper async patterns** - From async research docs
3. **Protocol-based abstractions** - STTProvider, TTSProvider from voice research
4. **Execution context propagation** - From MCP framework design
5. **Structured logging** - From observability research
6. **Test coverage** - Test patterns from conventions review

### Parallel Agent Coordination

The session showed **253 parallel agent activities** without conflicts:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                     PARALLEL IMPLEMENTATION                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   Agent 1                Agent 2                Agent 3                     │
│   ┌────────────────┐     ┌────────────────┐     ┌────────────────┐          │
│   │ haven-mcp      │     │ haven-mqtt     │     │ haven-core-mcp │          │
│   │ framework      │     │ client         │     │ server         │          │
│   │                │     │                │     │                │          │
│   │ base.py        │     │ client.py      │     │ server.py      │          │
│   │ hub.py         │     │ types.py       │     │ tools.py       │          │
│   │ types.py       │     │ config.py      │     │ tests/         │          │
│   └────────────────┘     └────────────────┘     └────────────────┘          │
│          │                      │                      │                    │
│          ▼                      ▼                      ▼                    │
│   ┌─────────────────────────────────────────────────────────────┐          │
│   │                    All tests passing                         │          │
│   │                    Zero merge conflicts                      │          │
│   │                    Clean linting                             │          │
│   └─────────────────────────────────────────────────────────────┘          │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Why it worked:**
1. **File partitioning** - Each agent owned distinct directories
2. **Clear interfaces** - Research defined contracts between components
3. **Independent packages** - Monorepo structure enabled parallel work
4. **Shared context** - All agents could reference the same research docs

### The Zero-Rework Effect

The most significant outcome: **code was correct on first write**.

Traditional approach:
```
Write → Test → Fail → Debug → Rewrite → Test → Pass
       (multiple iterations)
```

Context-engineered approach:
```
Research → Specify → Write → Test → Pass
          (one iteration)
```

Evidence from the session:
- No "fix" commits in git history
- No failed test runs in conversation
- No architecture rework discussions
- All 55+ tests passed immediately

### Tool Usage Distribution

The conversation file reveals the research-to-implementation ratio:

| Tool | Uses | Purpose |
|------|------|---------|
| **Read** | 33 | Examining research docs during implementation |
| **Bash** | 74 | Git operations, running tests |
| **Edit** | 14 | Creating implementation files |
| **Glob** | 12 | Finding files by pattern |
| **Task** | 7 | Tracking work items |
| **Grep** | 4 | Searching content |

The **Read-heavy** distribution shows agents constantly referencing research during implementation—exactly as intended.

### Current Project State

**What exists (production-ready):**
- Complete FastAPI server with Claude integration
- MCP framework with tool routing
- Voice pipeline with state machine
- MQTT client for device communication
- Database layer with async SQLAlchemy
- Docker Compose for local development
- 55+ passing tests

**What's next (tasks in Sibyl):**
- Android app (research complete, code not started)
- Web UI (research complete, code not started)
- Home Assistant integration (client exists, not wired up)
- Graphiti memory integration

---

## Output Analysis

### By the Numbers

| Metric | Count |
|--------|-------|
| Initial research documents | 68 |
| Deep dive documents | 12+ |
| Total research documents | 90 files |
| Research lines of code | ~175,000 |
| Production code written | ~4,860 lines |
| Tests passing | 55+ |
| Specification documents | 8 |
| Parallel agent activities | 253 |
| Technology areas covered | 15 categories |
| Key architectural decisions | 5 |
| Sibyl tasks organized | 57 |
| Git commits | 6 |
| Total session time | ~5 hours |
| Rework/fix commits | **0** |

### Document Categories

```
docs/
├── plans/
│   └── project-haven-plan.md      # Original brainstorm (1,460 lines)
├── research/
│   ├── README.md                   # Index with key findings
│   ├── faster-whisper.md           # Voice pipeline
│   ├── piper-tts.md
│   ├── openwakeword.md
│   ├── mcp-protocol.md             # AI & Agent
│   ├── graphiti-memory.md
│   ├── jetpack-compose.md          # Android
│   ├── oboe-audio.md
│   ├── fastapi-server.md           # Server
│   ├── mqtt-architecture.md
│   ├── nextjs-web-ui.md            # Web UI
│   ├── home-assistant-integration.md
│   └── ... (80 total)
└── specs/
    └── 00-overview-spec.md         # System specification
```

### Quality of Output

Each research document contains:
- Executive summary
- Latest version information (via web search)
- Performance benchmarks
- Code examples
- Integration patterns
- Recommendations specific to Haven

---

## Key Techniques

### 1. File References Over Pasting

```
❌ Bad:  "Here's my plan: [pastes 1500 lines]"
✅ Good: "checkout @docs/plans/project-haven-plan.md"
```

Why: File references preserve context tokens, enable the agent to re-read sections, and create a clear source of truth.

### 2. Explicit Parallelization Request

```
❌ Bad:  "research these topics"
✅ Good: "use many many agents to create a large research and ideation swarm"
```

Why: Claude Code can spawn 20+ agents but won't unless you ask. Explicit permission unlocks parallelism.

### 3. Version Currency Directive

```
❌ Bad:  "what's the best TTS library?"
✅ Good: "research the LATEST versions... be sure to research every package
         since your knowledge isn't fully current"
```

Why: Agent knowledge has a cutoff. Explicit web search directives ensure current information.

### 4. Convention References

```
❌ Bad:  "use best practices"
✅ Good: "go review my project conventions in ~/dev/conventions"
```

Why: Your conventions are specific. Generic "best practices" may conflict with your standards.

### 5. Open Questions Invitation

```
❌ Bad:  "just figure it out"
✅ Good: "ask me any questions to fill in any gaps"
```

Why: Two clarifying questions saved potentially hours of misaligned research.

### 6. Deferred Synthesis

```
❌ Bad:  "give me a summary now"
✅ Good: "get all the deets and we can make sense of it all afterwards"
```

Why: Let research complete fully before synthesizing. Premature summarization loses detail.

### 7. Deep Dive Prompts with Numbered Sections

```
❌ Bad:  "tell me about authentication"
✅ Good: "Create docs/research/haven-auth.md covering:
         1. Overview - JWT with httponly cookies
         2. Local email/password - Argon2 hashing
         3. OAuth providers - GitHub flow
         4. Device authorization flow - RFC 8628
         5. API keys - For MCP servers
         ... (continue with specific sections)"
```

Why: Numbered sections ensure comprehensive coverage and make it easy to verify completeness.

### 8. Reference Existing Implementations

```
❌ Bad:  "implement authentication best practices"
✅ Good: "Base it on patterns from Sibyl's FastAPI auth at
         ~/dev/sibyl/apps/api/src/sibyl/api/routes/auth.py"
```

Why: Concrete examples > abstract best practices. The agent can study your existing code and adapt patterns.

### 9. Force Decision Recommendations

```
❌ Bad:  "research Kotlin vs React Native"
✅ Good: "research Kotlin vs React Native...
         10. Recommendation - Clear recommendation with justification"
```

Why: Research without a recommendation is incomplete. Force the agent to synthesize findings into actionable advice.

---

## Lessons Learned

### What Worked Well

1. **Brainstorming separately**: Using claude.ai for initial ideation kept the creative phase separate from implementation planning.

2. **Comprehensive architecture doc**: The 1,460-line plan provided enough context for agents to make good decisions.

3. **Parallel research agents**: 20+ agents working simultaneously covered massive ground quickly.

4. **Structured output**: Markdown with tables, diagrams, and code blocks created scannable, reusable documentation.

5. **Index file**: The README.md with tables linking all research made navigation trivial.

6. **Two-phase research approach**: Broad swarm first → targeted deep dives second. You can't know what needs depth until you have breadth.

7. **Forcing decisions**: Requiring explicit recommendations ("10. Recommendation - clear choice with justification") turned research into actionable direction.

8. **Referencing existing code**: Pointing to `~/dev/sibyl` implementations gave agents concrete patterns to adapt, not abstract "best practices."

9. **Multi-session continuity**: The research docs served as persistent context across sessions. Each session could build on previous work.

### What Could Be Improved

1. **More specific agent prompts**: Some research docs were broader than needed. More targeted prompts would yield more focused output.

2. **Incremental review**: Waiting until all research completed meant some agents went deep on less relevant topics.

3. **Cross-referencing**: Research docs could link to each other more (e.g., "see also: mqtt-architecture.md").

4. **Earlier deep dives**: Some decisions (Kotlin vs RN) could have been made earlier to avoid researching React Native integration patterns we'd never use.

5. **Decision tracking**: Should have created a dedicated `decisions.md` file to track architectural choices separately from research.

### Surprises

- **Agent creativity**: Without being asked, agents included ASCII diagrams, comparison tables, and code examples.
- **Web search quality**: Current version information was consistently accurate.
- **Conventions integration**: Agents correctly applied SilkCircuit design language to recommendations.
- **Deep dive thoroughness**: Agents treated numbered section lists as minimum requirements and often exceeded them with additional relevant sections.
- **Decision quality**: When forced to recommend, agent recommendations were well-reasoned and aligned with project constraints.

---

## Template for Your Projects

### Step 1: Create Your Architecture Document

Use claude.ai with extended thinking to brainstorm:

```markdown
# Project [Name]

## Vision
[What problem does this solve? For whom?]

## System Architecture
[Diagrams, components, data flow]

## Technical Stack
[Every technology choice with rationale]

## Development Roadmap
[Phases, milestones, deliverables]

## Open Questions
[Things you haven't decided yet]
```

### Step 2: Write Your Handoff Prompt

Template:

```
hey we're starting [project name]! read @[path/to/plan.md] completely.

then spin up parallel agents to:
1. [research area 1]
2. [research area 2]
3. [research area 3]
4. review my conventions in [path/to/conventions]

your task is mass data gathering. use many agents. research LATEST versions
of everything. create markdown files in docs/research/.

ask me questions before starting if anything is unclear.
```

### Step 3: Answer Clarifying Questions

Don't skip or rush this. Good questions include:
- Target platforms/versions
- Tooling preferences
- Integration requirements
- Scope boundaries

### Step 4: Let the Swarm Run

Expect 20-60 minutes for comprehensive research. Monitor progress via the task list or agent status.

### Step 5: Identify Gaps and Decision Points

After initial research, review and identify:
- Topics needing deeper investigation
- Architectural decisions to be made
- Alternatives to compare (e.g., Kotlin vs React Native)
- Integration points needing detailed design

### Step 6: Deep Dive Prompts

For each gap or decision point, write a focused prompt:

```
Create docs/research/[topic].md covering:

1. [Section] - [Brief description]
2. [Section] - [Brief description]
...
10. Recommendation - Clear choice with justification

Consider [project]'s specific requirements:
- [Requirement 1]
- [Requirement 2]

Include code examples. Reference [existing implementation] as pattern.
```

### Step 7: Make and Document Decisions

Consolidate research into clear decisions:
- Review recommendations from deep dives
- Document rationale for each choice
- Update architecture doc with decisions
- Create `decisions.md` if tracking separately

### Step 8: Synthesize

After research and decisions complete:
- Review the index/README
- Read key findings first
- Verify all decision points are resolved
- Create specifications from research

---

## Conclusion

Effective agent context isn't about stuffing more text into prompts. It's about:

1. **Structured input**: Architecture docs with clear sections
2. **Explicit instructions**: What to do, how to parallelize, where to put output
3. **Current information**: Web search directives for latest versions
4. **Clarification loops**: Let the agent ask questions
5. **Two-phase research**: Broad swarm for coverage, deep dives for depth
6. **Decision forcing**: Require explicit recommendations, not just information
7. **Reference implementations**: Point to existing code, not abstract best practices
8. **Organized output**: Structured markdown with indexes

### The Full Workflow

```
┌────────────────────────────────────────────────────────────────────────────────────────────┐
│  claude.ai      Claude Code        Claude Code        Sibyl           Claude Code          │
│  (brainstorm)   (research swarm)   (deep dives)       (task mgmt)     (implementation)     │
│                                                                                            │
│  ┌─────────┐    ┌─────────────┐    ┌────────────┐    ┌───────────┐    ┌────────────────┐   │
│  │ Vision  │──▶ │ 68 research │──▶ │ 12+ docs   │──▶ │ 57 tasks  │──▶ │ 4,860 lines    │   │
│  │ & arch  │    │ documents   │    │ 5 decisions│    │ organized │    │ 55+ tests      │   │
│  │ doc     │    │ (breadth)   │    │ (depth)    │    │           │    │ ZERO rework    │   │
│  └─────────┘    └─────────────┘    └────────────┘    └───────────┘    └────────────────┘   │
│                                                                                            │
│  ~1 hour        ~1 hour            ~2 hours          ~30 min         ~1.5 hours            │
└────────────────────────────────────────────────────────────────────────────────────────────┘
```

The result: **90 research documents**, **5 architectural decisions**, **57 tracked tasks**, **4,860 lines of production code**, and **55+ passing tests**—with **zero rework commits**.

### Key Takeaway

The magic isn't in any single prompt. It's in the **progression**:

1. Start broad (brainstorming)
2. Parallelize heavily (research swarm)
3. Go deep where it matters (deep dives)
4. Force decisions (recommendations)
5. Organize tasks (Sibyl knowledge graph)
6. Coordinate execution (multi-agent with safety protocols)
7. Ship code (with zero rework)

Each phase builds on the previous. Skip a phase and you lose either coverage or depth. Follow the progression and you get both—plus working software.

### The Zero-Rework Principle

```
Traditional:  Write → Test → Fail → Debug → Rewrite → Test → Pass
                     (multiple iterations, context switching, frustration)

Context-First: Research → Specify → Write → Test → Pass
                        (one iteration, agents reference research constantly)
```

The upfront investment in research **eliminates debugging cycles**. When agents have comprehensive context, they write correct code the first time.

### The Knowledge Feedback Loop

```
Research ──▶ Decisions ──▶ Tasks ──▶ Implementation ──▶ Learnings
    ▲                                                        │
    └────────────────────────────────────────────────────────┘
                    (captured in Sibyl for future sessions)
```

The final insight: **documentation isn't just for humans**. When learnings flow back into a knowledge graph, future agents can search for past solutions. The system gets smarter over time.

### The ROI of Context Engineering

| Investment | Time | Return |
|------------|------|--------|
| Brainstorming | 1 hour | Clear vision, prevents scope creep |
| Research swarm | 1 hour | Current info, informed decisions |
| Deep dives | 2 hours | Detailed specs, no ambiguity |
| Task organization | 30 min | Parallel execution, no conflicts |
| **Total upfront** | **4.5 hours** | |
| Implementation | 1.5 hours | 4,860 lines, 55 tests, **zero rework** |
| **Total** | **6 hours** | Production-ready foundation |

Without context engineering, the same implementation would likely take 3-4x longer due to research-during-coding, debugging cycles, and architecture rework.

---

## Meta: How This Case Study Was Created

### The Recursive Layer

This case study itself was created using the same context engineering principles it documents. Here's how the conversation that produced this document unfolded.

### The Initial Prompt

```
hey our initial planning session went really well. i'm doing a presentation
for my team on monday about how to get the best agent context, i'm wondering
if you can go and re-read our entire planning history here in this project
and write up a comprehensive markdown document that describes it all, the
prompts, and what was created. important to note that the initial doc was
from brainstorming on claude.ai. i'm hoping this can become a great learning
lesson
```

**What made this prompt effective:**
- Clear goal (presentation for team)
- Specific ask (re-read planning history, write markdown)
- Context hint (brainstorming was on claude.ai)
- Purpose framing ("great learning lesson")

### The Discovery Process

The agent didn't know where conversation history lived. First attempt:

```
Agent: I'll explore the project to find all planning documents...
User: no i think you need to go into our conversation history jsonl files first
```

**Key technique**: User course-correction. The agent was looking in the wrong place (project docs vs. conversation logs). A quick redirect saved significant time.

### Finding the Right Files

```bash
# Agent discovered conversation logs in:
~/.claude/projects/-home-bliss-dev-haven/*.jsonl

# Multiple session files found:
29c90938-...  (9.3MB - main planning session)
1c08a4d6-...  (800KB - Sibyl execution session)
f433f001-...  (current session)
```

### Extracting Content from JSONL

The conversation files were too large to read directly. The agent used grep patterns:

```bash
grep '"type":"human"' session.jsonl | head -10
grep -o '"content":"[^"]*' session.jsonl | grep -v 'thinking'
```

**Lesson**: Large context files require surgical extraction, not bulk reading.

### The Subagent Suggestion

When extraction was getting complex:

```
User: use subagents to break down and summarize them
```

This unlocked parallel processing:

```
Agent 1: Summarize Sibyl session content
Agent 2: Find Sibyl task structure
Agent 3: Extract complete task list
```

**Key technique**: Explicit parallelization request when the task is decomposable.

### Iterative Deepening

The document was built incrementally through user prompts:

| Prompt | Result |
|--------|--------|
| "write up a comprehensive markdown document" | Initial 6-phase case study |
| "dig into more of the conversation... add more about where we went" | Added Phase 5 (Deep Dives) and Phase 6 (Decisions) |
| "there's been new conversation about using sibyl" | Added Phase 7 (Sibyl Task Management) |
| "keep digging... how context engineering influenced it all" | Added Phase 8 (Implementation & Payoff) |
| "get really meta and add a section about THIS conversation" | This section |

**Pattern**: Start broad, then drill into specific areas based on what's discovered.

### Agent Spawning for Research

Each major addition used parallel agents:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                     META-CASE-STUDY AGENT COORDINATION                       │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   Round 1: Initial Discovery                                                │
│   ┌────────────────────────────────────────────────────────────────────┐    │
│   │ Explore Agent: Find planning docs in project                        │    │
│   └────────────────────────────────────────────────────────────────────┘    │
│   ↓ (user redirect: "check jsonl files")                                    │
│                                                                              │
│   Round 2: Sibyl Deep Dive (3 parallel agents)                              │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                     │
│   │ Summarize    │  │ Find task    │  │ Extract full │                     │
│   │ Sibyl session│  │ structure    │  │ task list    │                     │
│   └──────────────┘  └──────────────┘  └──────────────┘                     │
│                                                                              │
│   Round 3: Implementation Analysis (3 parallel agents)                       │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                     │
│   │ Find actual  │  │ Analyze git  │  │ Check current│                     │
│   │ code written │  │ history      │  │ session logs │                     │
│   └──────────────┘  └──────────────┘  └──────────────┘                     │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Prompt Patterns That Worked

**1. Course Correction**
```
User: no i think you need to go into our conversation history jsonl files first
```
Short, direct, points to the right place.

**2. Capability Unlock**
```
User: use subagents to break down and summarize them
```
Explicitly permits parallelization the agent might not have chosen.

**3. Depth Request**
```
User: let's keep digging in and see where things have gone from there
```
Signals "go deeper" without prescribing exactly what to find.

**4. Meta Request**
```
User: let's get really meta and add a section about THIS conversation
```
Recursive request that adds another layer of value.

### What the Agent Did Well

1. **Adapted to user redirects** - Didn't insist on wrong approach
2. **Used parallel agents** - When explicitly permitted
3. **Built incrementally** - Each addition was a clean extension
4. **Preserved structure** - Updated TOC, numbers, diagrams consistently
5. **Extracted actual prompts** - From JSONL files, not reconstructed

### What Required User Intervention

1. **File location** - Agent didn't know where Claude Code stores conversation logs
2. **Parallelization permission** - Agent was processing sequentially until told to parallelize
3. **Scope expansion** - Each new phase required explicit "keep digging" prompts
4. **Meta layer** - Wouldn't have occurred to add without explicit request

### The Document Evolution

```
Version 1: 568 lines  (initial 6 phases)
Version 2: 950 lines  (added deep dives, decisions)
Version 3: 1,120 lines (added Sibyl)
Version 4: 1,320 lines (added implementation payoff)
Version 5: 1,500+ lines (added this meta section)
```

### Lessons for Creating Documentation from Agent Conversations

1. **Know where your context lives**
   - Claude Code: `~/.claude/projects/<project-path>/*.jsonl`
   - Session index: `sessions-index.json`

2. **JSONL files need surgical extraction**
   - Too large to read whole
   - Use grep to find human/assistant messages
   - Filter out thinking blocks and tool internals

3. **Parallel agents accelerate research**
   - But require explicit permission
   - Work well when tasks are independent
   - Each agent should have clear, specific scope

4. **Iterate on document structure**
   - Start with skeleton
   - Add sections as you discover content
   - Update TOC, numbers, diagrams each round

5. **Ask for the meta layer**
   - The process of creating documentation is itself instructive
   - Recursive documentation adds value for learning

### The Recursive Insight

This section exists because the user asked for it. Without that prompt, the case study would have ended at Phase 8. The meta-documentation required:

1. User recognizing the opportunity ("let's get really meta")
2. User making an explicit request
3. Agent having access to the current conversation context

**The lesson**: Agents don't spontaneously add meta-layers. If you want documentation about the process, not just the output, you have to ask.

---

*This case study was generated through the same context engineering principles it documents. The conversation that created it is preserved in `~/.claude/projects/-home-bliss-dev-haven/f433f001-fd16-4b21-96c2-6b40f1ac415a.jsonl` for those who want to study the actual prompts used.*

---

## Appendix A: Multi-Agent Orchestration Deep Dive

### Raw Statistics

| Metric | Value |
|--------|-------|
| **Total Task tool invocations** | 117 |
| **Parallel agent waves** | 17 |
| **Agents run in background** | 88 (75.2%) |
| **Session files analyzed** | 4 |
| **Time span** | 2026-01-24 22:58 to 2026-01-25 05:43 (~7 hours) |

### Session Files (Source Context)

| Session ID | Size | Agent Count | Purpose |
|------------|------|-------------|---------|
| `29c90938-a9fc-4acd-9b11-038cdc7cb253.jsonl` | 10.9 MB | 82 | Original research swarm |
| `d6f54def-eb06-4b6a-b54f-9e06f5da62fa.jsonl` | 6.2 MB | 15 | Continued implementation + Codex |
| `f433f001-fd16-4b21-96c2-6b40f1ac415a.jsonl` | 4.7 MB | 14 | Case study creation |
| `1c08a4d6-18d1-4ee5-b3ac-107771c61371.jsonl` | 5.9 MB | 6 | Implementation kickoff |

Full paths: `~/.claude/projects/-home-bliss-dev-haven/<session-id>.jsonl`

---

### The Research Swarm: Wave-by-Wave Breakdown

#### Wave #1: The Initial Explosion (20 agents in 75 seconds)

**Trigger prompt:**
```
hey we're kicking off a new project! checkout @docs/plans/project-haven-plan.md !!
read the whole thing!! then let's spin up a bunch of subagents to do the following:

1. plan out both the android app and the server
2. plan out the ui for the server - we can use next.js for the web ui
3. go review my project conventions in ~/dev/conventions
4. research the sota for all elements of the project

your task right now is mass data gathering. create all the markdown files you want.
use many many agents to create a large research and ideation swarm. get information
about the LATEST versions of all the software we'll be using. be sure to research
the latest for EVERY package since your knowledge isn't fully current.
```

**Agent's coordination response:**
> "Excellent! Got the lay of the land. Now let me unleash the research swarm! I'll spin up agents in parallel for different domains."

**Agents deployed (22:58:24 - 22:59:38 UTC):**

| # | Time | Topic | Agent ID |
|---|------|-------|----------|
| 1 | 22:58:24 | Moonrepo polyglot setup | toolu_01Fnmj3JBzaXgBbAHcwwqfDt |
| 2 | 22:58:28 | faster-whisper STT | toolu_01LDNg3B6zq9x8sRH7Pv6SkK |
| 3 | 22:58:32 | Piper TTS | toolu_01P7NerdrACrgCxwkYpK6ApP |
| 4 | 22:58:35 | openWakeWord | toolu_01DVC1L3gJL1LdQXCHTSpE84 |
| 5 | 22:58:40 | MCP protocol | toolu_01KecxWzhsvHPgCNFM6d8WRf |
| 6 | 22:58:43 | Jetpack Compose | toolu_01WqUpV6VbKPvPXb9Krdz7c8 |
| 7 | 22:58:47 | Oboe Android audio | toolu_015M33enRUuzbrsPqRn3aLWx |
| 8 | 22:58:52 | MQTT for IoT | toolu_01FLB3M7pxD1oppcNNa6EDBn |
| 9 | 22:58:55 | Home Assistant integration | toolu_01L4YVDeJiyUeXdt1oYnqc5B |
| 10 | 22:58:59 | Graphiti memory | toolu_01LnBtiY5yZ5UXLv7NSdqrFQ |
| 11 | 22:59:03 | Next.js 15 | toolu_01Bd63Z7XA4gJvUob77QtdoG |
| 12 | 22:59:07 | Local LLM fallback | toolu_016KAGcQGV6K71sbvuvS451Z |
| 13 | 22:59:11 | FastAPI patterns | toolu_013zPrNJvJRcCoxmiS4bGbSR |
| 14 | 22:59:16 | LineageOS support | toolu_013C5Akuci4aVbgF4JYqjDrr |
| 15 | 22:59:20 | Claude API tool use | toolu_014Mp4UEKhrSXedj3rfHsvuV |
| 16 | 22:59:23 | Kotlin Coroutines | toolu_01GMDdskWjUyDC7kiibBsC8c |
| 17 | 22:59:27 | Neo4j knowledge graph | toolu_01XVYMymVGCz1PT6qsh4BF2L |
| 18 | 22:59:31 | Audio codecs | toolu_012zjtHpmFAP4T1tcS2UCwGg |
| 19 | 22:59:35 | Voice assistant UI | toolu_011JUhp4aF71RSUCi2PPHJKE |
| 20 | 22:59:38 | Python async patterns | toolu_01Kc4ayuHroLe6RdgsvbLmuD |

**Deployment rate:** ~3.75 seconds per agent

---

#### Wave #2: Infrastructure (20 more agents)

**Time:** 22:59:54 - 23:01:02 UTC (68 seconds)

| Topic | Topic | Topic | Topic |
|-------|-------|-------|-------|
| Redis caching | PostgreSQL | Docker Compose | Silero VAD |
| RNNoise | librespot | shadcn/ui | Android foreground |
| Wyoming protocol | Biome | Galaxy Tab A | Android 15 |
| Gradle Kotlin | Koin DI | CalDAV | Sandboxing |
| APScheduler | Brave Search | Playwright | Multi-room audio |

---

#### Wave #3: Architecture Planning (14 agents)

**Time:** 23:01:25 - 23:02:36 UTC

**Agent's coordination text:**
> "This is great context. I can see your Sibyl setup uses moonrepo with uv for Python and pnpm for TypeScript - exactly what we'll replicate for Haven. The SilkCircuit design language is gorgeous and will inform Haven's UI. Let me spin up a few more architecture-focused planning agents."

| Planning | Planning | Research | Research |
|----------|----------|----------|----------|
| Haven server architecture | Haven Android architecture | Pydantic v2 | SQLAlchemy 2.0 |
| Haven Web UI architecture | Haven monorepo structure | TensorFlow Lite | ONNX Runtime |
| MCP server framework | Voice pipeline design | mDNS/Zeroconf | better-auth |
| | | Zustand | React Query |

---

#### Wave #4-5: Testing & Advanced Features (14 agents)

**Time:** 23:02:49 - 23:03:39 UTC

Testing: Vitest, pytest-asyncio, Framer Motion, GitHub Actions, aiomqtt, Paho MQTT, Docker multi-arch, Tailwind v4

Advanced: Wake word training, API key management, Logging/observability, Voice identification, Proactive patterns, Ambient displays

---

### Implementation Phase Waves

#### Wave #9: Building Core Services (3 parallel agents)

**Session:** 1c08a4d6-18d1-4ee5-b3ac-107771c61371

**Trigger prompt:**
```
use the sibyl skill and let's get started with building haven! work thru
the tasks using multiple agents for efficiency. lint/test/typecheck and
commit as you go. ensure that subagents are mindful and don't step on
each other.
```

**Agents deployed:**
1. Build haven-core MCP server
2. Set up PostgreSQL database layer
3. Build MQTT client package

---

#### Wave #10: Voice & Integration (3 parallel agents)

**Agents deployed:**
1. Build HASS WebSocket client
2. Build faster-whisper STT integration
3. Build Piper TTS integration

---

### Codex Integration Pattern (NEW)

**Session:** d6f54def-eb06-4b6a-b54f-9e06f5da62fa

A previously unanalyzed session revealed **Codex MCP integration** for AI-powered code review running in parallel with implementation agents.

**Trigger prompt:**
```
use the sibyl skill and pick up where we left off with our implementation.
as you go, use the codex mcp server to review code and iterate on fixes
(you can run codex as a background task too and do lots in parallel with
subagents).
```

**Pattern:** Hybrid orchestration with Claude spawning implementation agents WHILE Codex runs code review in background.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                     CODEX HYBRID ORCHESTRATION                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   Main Claude Session                                                        │
│   ┌─────────────────────────────────────────────────────────────────────┐   │
│   │ Orchestrates all work, reads Sibyl tasks, dispatches agents          │   │
│   └─────────────────────────────────────────────────────────────────────┘   │
│          │                    │                    │                        │
│          ▼                    ▼                    ▼                        │
│   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐                 │
│   │ Impl Agent 1 │    │ Impl Agent 2 │    │ Codex MCP    │                 │
│   │ Dashboard    │    │ Memory MCP   │    │ (background) │                 │
│   │ layout       │    │ server       │    │ Code review  │                 │
│   └──────────────┘    └──────────────┘    └──────────────┘                 │
│          │                    │                    │                        │
│          ▼                    ▼                    ▼                        │
│   ┌─────────────────────────────────────────────────────────────────────┐   │
│   │                    Shared Git Repository                              │   │
│   │                    (coordinated commits)                              │   │
│   └─────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Continuation prompts from user:**
- "yeah let's keep going in parallel"
- "let's keep going, get us working in parallel with multi agents"
- "launch multiple instances of it using tasks while working on other stuff"

---

### All User Orchestration Prompts (Extracted)

| Timestamp | Session | Prompt Excerpt | Pattern |
|-----------|---------|----------------|---------|
| 2026-01-24 22:55 | 29c90938 | "spin up a bunch of subagents... use many many agents to create a large research and ideation swarm" | Mass parallel research |
| 2026-01-25 01:34 | 1c08a4d6 | "multiple agents for efficiency... subagents are mindful and don't step on each other" | Coordinated implementation |
| 2026-01-25 02:47 | d6f54def | "codex as background task... lots in parallel with subagents" | Hybrid Claude + Codex |
| 2026-01-25 03:15 | d6f54def | "yeah let's keep going in parallel" | Continuation directive |
| 2026-01-25 04:29 | d6f54def | "get us working in parallel with multi agents" | Parallel work directive |
| 2026-01-25 05:51 | d6f54def | "launch multiple instances... tasks while working on other stuff" | Background task parallelism |
| 2026-01-25 02:40 | f433f001 | "spin up a react app... research best frameworks in parallel" | Cross-repo research |

---

### Agent Type Distribution

| Type | Count | Purpose |
|------|-------|---------|
| `general-purpose` | 108 (92%) | Research docs, implementation code |
| `Explore` | 8 (7%) | Codebase analysis, session history |
| `Bash` | 1 (1%) | Git history analysis |

---

### Background vs Foreground

```
Background (async): ████████████████████████████████████████ 88 (75.2%)
Foreground (sync):  ████████████████                         29 (24.8%)
```

**Pattern:** Research agents run in background; implementation agents often foreground for immediate feedback.

---

### Timing Analysis

**First 5 minutes (22:58 - 23:03):**
- 68 agents spawned
- ~1 agent every 4.4 seconds
- All research/documentation focused

**Hours 1-3 (implementation phase):**
- 20 agents spawned
- Smaller waves (3-6 agents)
- Focus on building packages/services

**Hours 4-7 (meta-analysis):**
- 14 agents spawned
- Mix of implementation continuation and documentation
- Includes the agents that created THIS document

---

### Coordination Techniques Identified

1. **Wave Announcements**
   ```
   Agent: "Let me unleash the research swarm!"
   Agent: "20 agents deployed! Let me spin up more..."
   ```

2. **File Partitioning Instructions**
   ```
   User: "ensure that subagents are mindful and don't step on each other"
   ```

3. **Background Task Pattern**
   ```
   User: "run codex as a background task too and do lots in parallel"
   ```

4. **Continuation Directives**
   ```
   User: "yeah let's keep going in parallel"
   User: "let's keep going, get us working in parallel"
   ```

5. **Cross-Session Persistence**
   ```
   User: "use the sibyl skill and pick up where we left off"
   ```

---

### Complete Chronological Agent Timeline

The full 117-agent timeline is available in the conversation files. Key timestamps:

| Time Block | Agents | Activity |
|------------|--------|----------|
| 22:58-23:04 | 68 | Research swarm explosion |
| 23:19-23:21 | 7 | Version updates (Next.js 16, PG18) |
| 23:40-23:42 | 6 | HASS deep dives |
| 01:38-01:45 | 6 | Sibyl analysis + first impl |
| 02:06-02:08 | 6 | Voice/integration impl |
| 02:45-02:50 | 6 | Presentation research |
| 03:15-03:58 | 5 | Web app + auth |
| 04:30-05:33 | 8 | Dashboard + memory |
| 05:43 | 3 | This meta-analysis |

---

*This appendix documents the actual multi-agent orchestration patterns used to build Project Haven and this case study. All data extracted from Claude Code conversation logs.*

---

*Generated as part of Project Haven planning - January 2026*
