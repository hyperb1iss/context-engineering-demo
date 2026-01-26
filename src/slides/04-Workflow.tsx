import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { fadeInUp, springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

interface Phase {
  number: number;
  name: string;
  tool: string;
  example: string;
  color: string;
}

const phases: Phase[] = [
  {
    number: 1,
    name: 'Brainstorming',
    tool: 'claude.ai + Extended Thinking',
    example: `User: "Plan Haven - privacy-first voice assistant"

Claude: (extended thinking)
• MCP-first architecture
• Device types: Voice + Display
• Network + server architecture
• Roadmap with 8 phases

[Artifact: project-haven-plan.md — 1,459 lines]`,
    color: theme.colors.electricPurple,
  },
  {
    number: 2,
    name: 'Handoff Prompt',
    tool: 'Structured Context Transfer',
    example: `hey we're kicking off a new project!
checkout @docs/plans/project-haven-plan.md !!
read the whole thing!!

1. plan android app + server
2. plan Next.js UI
3. review ~/dev/conventions
4. research the sota

use many many agents. ask questions.`,
    color: theme.colors.neonCyan,
  },
  {
    number: 3,
    name: 'Clarifying Qs',
    tool: 'AskUserQuestion Tool',
    example: `┌─ Question 1 ──────────────────┐
│ Target Android API level?     │
│ ○ API 28+ (Android 9)         │
│ ○ API 30+ (Android 11)        │
│ ● API 33+ (Android 13)        │
└───────────────────────────────┘
→ Enables latest Compose features

┌─ Question 2 ──────────────────┐
│ Monorepo tooling preference?  │
│ User: "Moonrepo - see ~/sibyl"│
└───────────────────────────────┘
→ Loaded existing conventions`,
    color: theme.colors.coral,
  },
  {
    number: 4,
    name: 'Research Swarm',
    tool: '20+ Parallel Explore Agents',
    example: `Task("mcp-framework-design")
Task("kotlin-vs-react-native")
Task("lightweight-android-mdm")
Task("hass-areas-zones")
Task("hass-voice-architecture")
Task("voice-pipeline")
...

⚡ 20+ agents in parallel
📊 80 docs → 174,163 lines`,
    color: theme.colors.electricYellow,
  },
  {
    number: 5,
    name: 'Deep Dives',
    tool: 'Targeted Prompts + WebSearch',
    example: `Deep dive: kotlin-vs-react-native.md
• Audio latency: 10-20ms vs 50-100ms
• Decision: native Kotlin

Deep dive: lightweight-android-mdm.md
• Device owner via ADB
• No 3rd-party MDM`,
    color: theme.colors.successGreen,
  },
  {
    number: 6,
    name: 'Decisions',
    tool: 'Architecture Synthesis',
    example: `✓ Native Kotlin (not React Native)
✓ Custom device-owner MDM
✓ HASS as source of truth
✓ WebView + voice overlay
✓ Hybrid Claude + HASS Assist

Decisions captured as ADRs`,
    color: theme.colors.electricPurple,
  },
  {
    number: 7,
    name: 'Task Tracking',
    tool: 'Sibyl Knowledge Graph',
    example: `sibyl task add "Build MCP server"
  --blocks voice-pipeline

sibyl task add "HASS sync"
  --blocks display-app

sibyl task list --status todo
  → 57 tasks across 8 phases`,
    color: theme.colors.neonCyan,
  },
  {
    number: 8,
    name: 'Implementation',
    tool: 'Orchestrated Parallel Agents',
    example: `Main agent orchestrating...

→ Agent A: MCP framework
→ Agent B: Voice pipeline
→ Agent C: Server + DB layer

Result:
4,860 lines • 55+ tests
ZERO rework commits`,
    color: theme.colors.coral,
  },
];

export function WorkflowSlide() {
  const [activePhase, setActivePhase] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActivePhase(prev => {
        if (prev === null) return 1;
        if (prev >= 8) return 1;
        return prev + 1;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="slide-content">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 -left-20 w-[500px] h-[500px] rounded-full blur-[180px] opacity-15"
          style={{ backgroundColor: theme.colors.neonCyan }}
          animate={{ opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-20 w-[450px] h-[450px] rounded-full blur-[200px] opacity-12"
          style={{ backgroundColor: theme.colors.electricPurple }}
          animate={{ opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      {/* Title */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="shrink-0 mb-4">
        <h2
          className="font-display text-5xl font-bold lg:text-6xl"
          style={{ color: theme.colors.neonCyan }}
        >
          The 8-Phase Workflow
        </h2>
        <p className="text-xl text-text-muted mt-2">
          From idea to implementation, fully orchestrated
        </p>
      </motion.div>

      {/* Flow diagram - 4x2 grid */}
      <div className="flex-1 grid grid-cols-4 grid-rows-2 gap-3 min-h-0">
        {phases.map((phase, index) => {
          const isActive = activePhase === phase.number;
          const row = index < 4 ? 0 : 1;
          const col = row === 0 ? index : 7 - index;

          return (
            <motion.div
              key={phase.number}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...springs.smooth, delay: index * 0.05 }}
              className="relative flex"
              style={{
                gridColumn: col + 1,
                gridRow: row + 1,
              }}
            >
              {/* Phase card */}
              <motion.div
                className="relative flex-1 flex flex-col overflow-hidden rounded-xl border p-4 card-hover cursor-pointer"
                style={{
                  backgroundColor: isActive ? `${phase.color}15` : theme.colors.surface,
                  borderColor: isActive ? phase.color : theme.colors.gridLine,
                  boxShadow: isActive ? `0 0 30px ${phase.color}40` : 'none',
                }}
                animate={{ scale: isActive ? 1.02 : 1 }}
                whileHover={{
                  borderColor: phase.color,
                  boxShadow: `0 0 25px ${phase.color}35`,
                }}
                transition={springs.snappy}
                onClick={() => setActivePhase(phase.number)}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-2 shrink-0">
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-full font-mono text-sm font-bold shrink-0"
                    style={{
                      backgroundColor: `${phase.color}30`,
                      color: phase.color,
                    }}
                  >
                    {phase.number}
                  </div>
                  <div className="min-w-0">
                    <h3
                      className="font-display text-lg font-semibold truncate"
                      style={{ color: isActive ? phase.color : theme.colors.textPrimary }}
                    >
                      {phase.name}
                    </h3>
                    <span className="font-mono text-xs" style={{ color: phase.color }}>
                      {phase.tool}
                    </span>
                  </div>
                </div>

                {/* Example content */}
                <div
                  className="flex-1 rounded-lg p-4 font-mono text-sm leading-relaxed overflow-hidden"
                  style={{
                    backgroundColor: theme.colors.terminalBlack,
                    color: theme.colors.textPrimary,
                    border: `1px solid ${theme.colors.gridLine}`,
                  }}
                >
                  <pre className="whitespace-pre-wrap opacity-90">{phase.example}</pre>
                </div>

                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="workflowIndicator"
                    className="absolute bottom-0 left-0 h-1 w-full"
                    style={{ backgroundColor: phase.color }}
                    transition={springs.snappy}
                  />
                )}
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Flow indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="shrink-0 mt-3 flex items-center justify-between text-sm"
      >
        <div className="font-mono text-text-muted">
          Flow: 1 → 2 → 3 → 4 ↓ then 8 ← 7 ← 6 ← 5
        </div>
        <div className="flex gap-4 font-mono">
          <span style={{ color: theme.colors.electricPurple }}>● Ideation</span>
          <span style={{ color: theme.colors.neonCyan }}>● Coordination</span>
          <span style={{ color: theme.colors.electricYellow }}>● Research</span>
          <span style={{ color: theme.colors.successGreen }}>● Synthesis</span>
          <span style={{ color: theme.colors.coral }}>● Execution</span>
        </div>
      </motion.div>
    </div>
  );
}
