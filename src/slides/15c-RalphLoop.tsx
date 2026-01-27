import { Code, GitFork, Infinite, RefreshDouble, Terminal, WarningTriangle } from 'iconoir-react';
import { motion } from 'motion/react';
import type { ComponentType } from 'react';
import { ConversationPlayer } from '@/components/ConversationPlayer';
import { SplitPanel } from '@/components/SplitPanel';
import { ralphLoopConversation } from '@/data/conversations/index';
import { useWidgetRegistration } from '@/hooks';
import { fadeInUp, springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

type IconComponent = ComponentType<{
  width?: number;
  height?: number;
  color?: string;
  strokeWidth?: number;
}>;

/**
 * Ralph Loop: The Autonomous Coding Pattern
 * Named after Ralph Wiggum - "cheerful persistence despite setbacks"
 */
export function RalphLoop() {
  const playerRef = useWidgetRegistration();
  return (
    <div className="slide-content">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/3 -right-10 w-[450px] h-[450px] rounded-full blur-[180px] opacity-12"
          style={{ backgroundColor: theme.colors.electricYellow }}
          animate={{ opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full blur-[200px] opacity-10"
          style={{ backgroundColor: theme.colors.coral }}
          animate={{ opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        />
      </div>

      {/* Header */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="shrink-0 mb-3">
        <div className="mb-3 flex items-center gap-3">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full"
            style={{
              backgroundColor: `${theme.colors.electricYellow}20`,
              boxShadow: `0 0 20px ${theme.colors.electricYellow}40`,
            }}
          >
            <Infinite
              width={24}
              height={24}
              color={theme.colors.electricYellow}
              strokeWidth={2.5}
            />
          </span>
          <span className="font-mono text-sm uppercase tracking-widest text-text-muted">
            Autonomous Patterns
          </span>
        </div>
        <h2
          className="font-display text-5xl font-bold"
          style={{ color: theme.colors.electricYellow }}
        >
          The Ralph Loop
        </h2>
        <p className="text-xl text-text-muted mt-2">
          "I'm helping!" — Cheerful persistence until the job is done
        </p>
      </motion.div>

      <SplitPanel
        ratio="1fr 1fr"
        className="flex-1 min-h-0 overflow-hidden"
        left={
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={springs.smooth}
            className="h-full flex flex-col"
          >
            <ConversationPlayer
              ref={playerRef}
              messages={ralphLoopConversation}
              autoPlay={false}
              playbackSpeed={1800}
              showControls={true}
              projectPath="~/dev/haven"
              branch="feat/test-coverage"
              model="Opus 4.5"
              className="h-full"
            />
          </motion.div>
        }
        right={
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col h-full gap-4"
          >
            {/* The iconic command - HERO element */}
            <motion.div
              variants={staggerItem}
              whileHover={{ y: -2, boxShadow: `0 12px 40px ${theme.colors.electricYellow}20` }}
              className="rounded-2xl border p-4 cursor-default"
              style={{
                borderColor: `${theme.colors.electricYellow}30`,
                backgroundColor: theme.colors.surface,
              }}
            >
              <p className="font-mono text-sm uppercase tracking-widest text-text-muted mb-2">
                The Core Pattern
              </p>
              <div
                className="rounded-xl border px-3 py-2 font-mono text-sm leading-relaxed"
                style={{
                  borderColor: theme.colors.gridLine,
                  backgroundColor: theme.colors.terminalBlack,
                }}
              >
                <span style={{ color: theme.colors.electricYellow }}>/ralph-loop</span>{' '}
                <span style={{ color: theme.colors.successGreen }}>
                  "For each Sibyl task: implement,
                </span>
                <br />
                <span style={{ color: theme.colors.successGreen }}>
                  {' '}
                  verify with agent-browser, review with Codex"
                </span>
                <br />
                <span style={{ color: theme.colors.coral }}>--max-iterations 3</span>{' '}
                <span style={{ color: theme.colors.neonCyan }}>
                  --until "sibyl task list --pending is empty"
                </span>
              </div>
              <p className="text-base text-text-muted mt-2">
                <span className="font-semibold" style={{ color: theme.colors.electricPurple }}>
                  Sibyl
                </span>{' '}
                tracks tasks →{' '}
                <span className="font-semibold" style={{ color: theme.colors.neonCyan }}>
                  agent-browser
                </span>{' '}
                verifies →{' '}
                <span className="font-semibold" style={{ color: theme.colors.coral }}>
                  Codex
                </span>{' '}
                reviews.
              </p>
            </motion.div>

            {/* Loop visualization - 2x2 grid */}
            <motion.div variants={staggerItem}>
              <h3 className="font-display text-xl font-semibold text-text-primary mb-2">
                The Iteration Cycle
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    { Icon: Terminal, title: 'Prompt', desc: 'Same prompt every iteration' },
                    {
                      Icon: RefreshDouble,
                      title: 'Execute',
                      desc: 'Fresh context, reads file state',
                    },
                    { Icon: GitFork, title: 'Persist', desc: 'Changes committed to git' },
                    { Icon: Infinite, title: 'Repeat', desc: 'Until Sibyl tasks empty' },
                  ] as { Icon: IconComponent; title: string; desc: string }[]
                ).map((step, index) => (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.08, type: 'spring', stiffness: 180 }}
                    whileHover={{ y: -2, boxShadow: `0 6px 20px ${theme.colors.electricYellow}15` }}
                    className="flex items-center gap-3 p-3 rounded-xl cursor-default"
                    style={{
                      backgroundColor: `${theme.colors.electricYellow}08`,
                      border: `1px solid ${theme.colors.electricYellow}20`,
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: `${theme.colors.electricYellow}18`,
                        boxShadow: `0 0 12px ${theme.colors.electricYellow}25`,
                      }}
                    >
                      <step.Icon
                        width={20}
                        height={20}
                        color={theme.colors.electricYellow}
                        strokeWidth={2.5}
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-text-primary text-lg">{step.title}</p>
                      <p className="text-base text-text-muted">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* SHIP vs REVISE - compact */}
            <motion.div
              variants={staggerItem}
              whileHover={{ y: -2, boxShadow: `0 6px 20px ${theme.colors.electricPurple}15` }}
              className="p-4 rounded-xl cursor-default"
              style={{ backgroundColor: theme.colors.surface }}
            >
              <div className="flex items-center gap-2 mb-1">
                <Code
                  width={20}
                  height={20}
                  color={theme.colors.electricPurple}
                  strokeWidth={2.5}
                />
                <span className="font-display text-xl font-semibold text-text-primary">
                  Cross-Model Review
                </span>
              </div>
              <p className="text-lg text-text-muted">
                <span className="font-semibold" style={{ color: theme.colors.neonCyan }}>
                  Worker
                </span>{' '}
                implements →{' '}
                <span className="font-semibold" style={{ color: theme.colors.coral }}>
                  Reviewer
                </span>{' '}
                returns{' '}
                <span
                  className="font-bold px-2 py-0.5 rounded"
                  style={{
                    backgroundColor: `${theme.colors.successGreen}20`,
                    color: theme.colors.successGreen,
                  }}
                >
                  SHIP
                </span>{' '}
                or{' '}
                <span
                  className="font-bold px-2 py-0.5 rounded"
                  style={{
                    backgroundColor: `${theme.colors.electricYellow}20`,
                    color: theme.colors.electricYellow,
                  }}
                >
                  REVISE
                </span>
                .
                <br />
                Different model = no sycophantic self-approval.
              </p>
            </motion.div>

            {/* Caveats - warning stripe */}
            <motion.div
              variants={staggerItem}
              whileHover={{ scale: 1.01, boxShadow: `0 8px 25px ${theme.colors.electricYellow}18` }}
              className="p-4 rounded-xl border-l-4 cursor-default"
              style={{
                borderColor: theme.colors.electricYellow,
                backgroundColor: `${theme.colors.electricYellow}08`,
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <WarningTriangle
                  width={20}
                  height={20}
                  color={theme.colors.electricYellow}
                  strokeWidth={2.5}
                />
                <span className="font-display text-xl font-semibold text-text-primary">
                  Diminishing Returns
                </span>
              </div>
              <p className="text-lg text-text-muted">
                <span className="font-semibold" style={{ color: theme.colors.electricYellow }}>
                  Keep iterations low (≤3).
                </span>{' '}
                Extended loops cause <em>"overbaking"</em> — bizarre emergent behaviors.
              </p>
            </motion.div>

            {/* Key insight - the punchline */}
            <motion.div
              variants={staggerItem}
              whileHover={{
                scale: 1.01,
                boxShadow: `0 12px 40px ${theme.colors.electricYellow}20`,
              }}
              className="p-4 rounded-2xl cursor-default relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${theme.colors.electricYellow}15, ${theme.colors.neonCyan}10)`,
                border: `1px solid ${theme.colors.electricYellow}30`,
              }}
            >
              <div
                className="absolute -top-12 -right-12 w-24 h-24 rounded-full blur-3xl opacity-40"
                style={{ backgroundColor: theme.colors.electricYellow }}
              />
              <p className="font-display text-2xl font-bold text-text-primary mb-1 relative">
                Simple persistence beats complex architecture.
              </p>
              <p className="text-lg text-text-muted relative">
                <span style={{ color: theme.colors.electricYellow }}>$50K contract</span> completed
                for <span style={{ color: theme.colors.successGreen }}>$297</span> in API costs.
                <span className="opacity-70 ml-1">— ghuntley.com/ralph</span>
              </p>
            </motion.div>
          </motion.div>
        }
      />
    </div>
  );
}
