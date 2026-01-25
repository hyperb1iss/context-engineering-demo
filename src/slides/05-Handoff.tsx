import { motion } from 'motion/react';
import { ClaudeCodeMock } from '@/components/ClaudeCodeMock';
import { springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

const mockMessages = [
  {
    type: 'user' as const,
    content:
      "hey we're kicking off a new project! checkout @docs/plans/project-haven-plan.md !! read the whole thing!!",
  },
  {
    type: 'assistant' as const,
    content: "I'll read the Haven project plan to understand the full architecture...",
    status: 'complete' as const,
  },
  {
    type: 'tool' as const,
    toolName: 'Read',
    content: 'docs/plans/project-haven-plan.md',
  },
  {
    type: 'result' as const,
    content: '1,459 lines loaded',
  },
  {
    type: 'assistant' as const,
    content: "Comprehensive plan! I have a few clarifying questions before spawning agents...",
    status: 'complete' as const,
  },
  {
    type: 'tool' as const,
    toolName: 'AskUserQuestion',
    content: '"What Android API level?" • "Monorepo tooling preference?"',
  },
];

const keyTechniques = [
  {
    icon: '📎',
    title: 'File References',
    description: '@docs/plans/... loads context directly',
    color: theme.colors.neonCyan,
  },
  {
    icon: '🔀',
    title: 'Explicit Parallelization',
    description: '"many many agents" unlocks 20+ parallel work',
    color: theme.colors.electricPurple,
  },
  {
    icon: '🔍',
    title: 'Version Currency',
    description: '"LATEST versions" triggers web search',
    color: theme.colors.electricYellow,
  },
  {
    icon: '❓',
    title: 'Clarification Loop',
    description: '"ask me questions" prevents wasted effort',
    color: theme.colors.coral,
  },
];

/**
 * Phase 2: The Handoff Prompt slide.
 * Shows Claude Code mock with actual conversation flow.
 */
export function HandoffSlide() {
  return (
    <div className="slide-content">
      <div className="grid grid-cols-[1.2fr_1fr] gap-16 h-full items-center">
        {/* Left: Claude Code Mock */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={springs.smooth}
          className="h-full flex items-center"
        >
          <ClaudeCodeMock
            messages={mockMessages}
            projectPath="~/dev/haven"
            branch="main"
            model="Opus 4.5"
            tokens="2.1K"
            activeTab="Claude Code"
            className="w-full"
          />
        </motion.div>

        {/* Right: Explanation */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Phase header */}
          <motion.div variants={staggerItem}>
            <div className="mb-3 flex items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full font-mono font-bold"
                style={{
                  backgroundColor: `${theme.colors.neonCyan}20`,
                  color: theme.colors.neonCyan,
                  boxShadow: `0 0 20px ${theme.colors.neonCyan}40`,
                }}
              >
                2
              </span>
              <span className="font-mono text-sm uppercase tracking-widest text-text-muted">
                Phase Two
              </span>
            </div>
            <h2 className="font-display text-6xl font-bold" style={{ color: theme.colors.neonCyan }}>
              The Handoff Prompt
            </h2>
            <p className="text-2xl text-text-muted mt-2">From brainstorm to execution</p>
          </motion.div>

          {/* Key techniques grid */}
          <motion.div variants={staggerItem} className="grid grid-cols-2 gap-4">
            {keyTechniques.map((tech) => (
              <motion.div
                key={tech.title}
                variants={staggerItem}
                className="rounded-lg border p-4"
                style={{
                  borderColor: `${tech.color}40`,
                  backgroundColor: `${tech.color}08`,
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{tech.icon}</span>
                  <span className="font-display font-semibold" style={{ color: tech.color }}>
                    {tech.title}
                  </span>
                </div>
                <p className="text-sm text-text-muted">{tech.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Result callout */}
          <motion.div
            variants={staggerItem}
            className="rounded-lg p-4 border-l-4"
            style={{
              borderColor: theme.colors.successGreen,
              backgroundColor: `${theme.colors.successGreen}10`,
            }}
          >
            <p className="font-mono text-sm">
              <span style={{ color: theme.colors.successGreen }}>Result:</span>{' '}
              <span className="text-text-primary">
                20+ agents spawned → 80 research docs → 175K lines of context
              </span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
