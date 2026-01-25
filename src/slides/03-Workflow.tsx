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
    example: `User: "Design Haven - a local-first smart home platform"

Claude: Let me think through this...
• Voice control via faster-whisper
• Display dashboards with Compose
• MCP server for tool integration
• Privacy-first: all processing local
• Offline-capable architecture

[Artifact: 2,400 word spec document]`,
    color: theme.colors.electricPurple,
  },
  {
    number: 2,
    name: 'Handoff Prompt',
    tool: 'Structured Context Transfer',
    example: `# Haven Implementation Handoff

## Context
[Attached: brainstorm artifact]

## Instructions
1. Research ~/dev/sibyl for patterns
2. Ask clarifying questions first
3. Use subagents for parallel research
4. Track tasks in Sibyl graph

## Constraints
• Local-first, privacy-focused
• Kotlin/Compose for Android`,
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
    example: `Task("Kotlin Compose patterns")
Task("MCP protocol spec")
Task("faster-whisper Python API")
Task("Room database patterns")
Task("Ktor client setup")
Task("silero-vad integration")
Task("Material3 theming")
Task("Gradle KTS config")
...

⚡ All 20 agents running in parallel
📊 Est. tokens: 45K across swarm`,
    color: theme.colors.electricYellow,
  },
  {
    number: 5,
    name: 'Deep Dives',
    tool: 'Targeted Context7 + WebSearch',
    example: `Query: "faster-whisper streaming API"

Found: CTranslate2 backend required
• Model sizes: tiny → large-v3
• VAD: silero-vad recommended
• Chunked processing for RT

Query: "Jetpack Compose Room flow"

Found: collectAsStateWithLifecycle
• StateFlow for reactive updates
• DAO returns Flow<List<T>>`,
    color: theme.colors.successGreen,
  },
  {
    number: 6,
    name: 'Decisions',
    tool: 'Architecture Synthesis',
    example: `## Final Tech Stack

✓ Kotlin 2.0 + Jetpack Compose
✓ Room + SQLite (local-first)
✓ Ktor Client (MCP transport)
✓ faster-whisper (voice)
✓ silero-vad (voice activity)
✓ Material3 dynamic theming
✓ Moonrepo (monorepo)
✓ Gradle KTS + version catalog

Zero external cloud dependencies ✨`,
    color: theme.colors.electricPurple,
  },
  {
    number: 7,
    name: 'Task Tracking',
    tool: 'Sibyl Knowledge Graph',
    example: `sibyl task add "Voice pipeline"
  --blocks display-app
  --blocks mcp-server

sibyl search "whisper patterns"
  → Found 3 relevant learnings

sibyl context inject
  → 847 tokens of project context
  → Patterns from 12 past sessions

Session memory: PERSISTENT ✓`,
    color: theme.colors.neonCyan,
  },
  {
    number: 8,
    name: 'Implementation',
    tool: 'Orchestrated Parallel Agents',
    example: `Main Agent orchestrating...

→ Agent A: Room entities + DAOs
  [████████░░] 80% complete

→ Agent B: MCP tool decorators
  [██████████] Done ✓

→ Agent C: Compose UI scaffold
  [██████░░░░] 60% complete

→ Agent D: Voice pipeline
  [████░░░░░░] 40% complete

Tokens: 12.4K | Time: 8m 32s`,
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
                className="relative flex-1 flex flex-col overflow-hidden rounded-xl border p-4 transition-all duration-300"
                style={{
                  backgroundColor: isActive ? `${phase.color}15` : theme.colors.surface,
                  borderColor: isActive ? phase.color : theme.colors.gridLine,
                  boxShadow: isActive ? `0 0 30px ${phase.color}40` : 'none',
                }}
                animate={{ scale: isActive ? 1.02 : 1 }}
                transition={springs.snappy}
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
