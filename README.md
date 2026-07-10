<h1 align="center">
  <br>
  ⚡ Context Engineering
  <br>
</h1>

<p align="center">
  <strong>Orchestrating AI Agents for Maximum Impact</strong><br>
  <sub>✦ An interactive presentation on building with Claude ✦</sub>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-80ffea?style=for-the-badge&logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/Motion-Framer-e135ff?style=for-the-badge&logo=framer&logoColor=white" alt="Motion">
  <img src="https://img.shields.io/badge/Tailwind-v4-ff6ac1?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind">
  <img src="https://img.shields.io/badge/Bun-1.3-f1fa8c?style=for-the-badge&logo=bun&logoColor=050508" alt="Bun">
</p>

<p align="center">
  <a href="https://github.com/hyperb1iss/context-engineering-demo/actions/workflows/deploy.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/hyperb1iss/context-engineering-demo/deploy.yml?branch=main&style=flat-square&logo=github&logoColor=white&label=Deploy" alt="Deploy Status">
  </a>
  <a href="https://github.com/hyperb1iss/context-engineering-demo/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/hyperb1iss/context-engineering-demo?style=flat-square" alt="License">
  </a>
</p>

<p align="center">
  <a href="#-what-is-this">What Is This?</a> •
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-the-workflow">The Workflow</a> •
  <a href="#-keyboard-controls">Controls</a> •
  <a href="#-tech-stack">Tech Stack</a>
</p>

---

## 🔮 What Is This?

An animated presentation showcasing **context engineering** — the art of orchestrating AI agents through structured planning, parallel execution, and persistent memory.

**The core insight:** Don't just prompt. *Engineer the context.*

```
Brainstorm → Research Swarm → Deep Dives → Decisions → Track → Ship
```

**Based on:** A real case study bootstrapping a complex voice assistant with 20+ parallel agents, 175K lines of research, and zero rework commits.

## ⚡ Quick Start

```bash
# Clone and install
git clone https://github.com/hyperb1iss/context-engineering-demo
cd context-engineering-demo
bun install

# Start development
bun run dev

# Build for production
bun run check
bun run build
```

Open [http://localhost:3000](http://localhost:3000) and press `Space` to begin.
The production build is one self-contained `dist/index.html` you can open or
share directly.

## 🦋 The Workflow

| Phase | What Happens |
|-------|--------------|
| 💜 **Brainstorm** | Extended thinking generates the master plan |
| 📋 **Handoff** | Structured prompt transfers context to Claude Code |
| ❓ **Questions** | AskUserQuestion tool clarifies ambiguity upfront |
| 🌀 **Swarm** | 20+ parallel agents research state-of-the-art |
| 🔍 **Deep Dives** | Targeted prompts explore critical decisions |
| ✅ **Decisions** | Architecture choices crystallized as ADRs |
| 🔮 **Sibyl** | Knowledge graph tracks tasks & captures learnings |
| 🚀 **Ship** | Orchestrated agents implement with validation |

## 🪄 Key Tools

| Tool | Purpose |
|------|---------|
| [**Sibyl**](https://github.com/hyperb1iss/sibyl) | Persistent memory & task tracking |
| [**agent-browser**](https://github.com/vercel-labs/agent-browser) | Visual validation via screenshots |
| [**codex-mcp-server**](https://github.com/tuannvm/codex-mcp-server) | Cross-check with Codex |

## 🎮 Keyboard Controls

| Key | Action |
|-----|--------|
| `→` `Space` | Next slide / Start widget |
| `←` | Previous slide |
| `Home` / `End` | First / Last slide |
| `0-9` | Jump to slide |
| `F` | Toggle fullscreen |
| `Esc` | Exit fullscreen |

## 💎 Tech Stack

| Layer | Choice |
|-------|--------|
| **Framework** | React 19 |
| **Animation** | Motion (Framer) |
| **Styling** | Tailwind CSS v4 |
| **Build** | Prezzer + Bun |
| **Fonts** | Clash Display + Satoshi + Geist Mono |
| **Theme** | SilkCircuit Neon |

## 🎨 SilkCircuit Theme

| Color | Hex | Usage |
|-------|-----|-------|
| Electric Purple | `#e135ff` | Primary accent |
| Neon Cyan | `#80ffea` | Headlines, success |
| Coral | `#ff6ac1` | Code, numbers |
| Electric Yellow | `#f1fa8c` | Warnings, highlights |
| Success Green | `#50fa7b` | Confirmations |
| Deep Black | `#050508` | Background |

## 📁 Project Structure

```
src/
├── components/       # ConversationPlayer, AgentSwarm, StatCounter...
├── slides/           # Individual slide components
├── data/             # Conversation mock data
├── hooks/            # useKeyboardShortcuts, useFullscreen
├── lib/              # animations.ts, theme.ts
└── styles/           # Tailwind + custom CSS
```

## 🧪 The Irony

This presentation about context engineering was itself built using context engineering:

1. Mined conversation history from the Haven project using Claude Code
2. Synthesized 85KB case study from real agent sessions
3. Created detailed specs (BUILD.md, DESIGN.md, SLIDES.md)
4. Handed off to Claude Code with full context
5. Parallel agents built components while Sibyl tracked the work

*It's context engineering all the way down.*

---

<p align="center">
  <a href="https://github.com/hyperb1iss/context-engineering-demo">
    <img src="https://img.shields.io/github/stars/hyperb1iss/context-engineering-demo?style=social" alt="Star on GitHub">
  </a>
</p>

<p align="center">
  Created by <a href="https://hyperbliss.tech">Stefanie Jane</a>
</p>

<p align="center">
  <a href="https://github.com/hyperb1iss">
    <img src="https://img.shields.io/badge/GitHub-hyperb1iss-181717?style=for-the-badge&logo=github" alt="GitHub">
  </a>
  <a href="https://bsky.app/profile/hyperbliss.tech">
    <img src="https://img.shields.io/badge/Bluesky-@hyperbliss.tech-1185fe?style=for-the-badge&logo=bluesky" alt="Bluesky">
  </a>
</p>

<p align="center">
  <sub>✦ Built with context engineering, naturally ✦</sub>
</p>
