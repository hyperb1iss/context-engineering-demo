import { Infinite, WarningTriangle, RefreshDouble, GitFork, Terminal, Code } from 'iconoir-react';
import { motion } from 'motion/react';
import type { ComponentType } from 'react';
import { ConversationPlayer } from '@/components/ConversationPlayer';
import { SplitPanel } from '@/components/SplitPanel';
import { ralphLoopConversation } from '@/data/conversations/index';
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
  return (
    <div className="slide-content">
      {/* Header */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="shrink-0 mb-4">
        <div className="mb-3 flex items-center gap-3">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full"
            style={{
              backgroundColor: `${theme.colors.electricYellow}20`,
              boxShadow: `0 0 20px ${theme.colors.electricYellow}40`,
            }}
          >
            <Infinite width={24} height={24} color={theme.colors.electricYellow} strokeWidth={2.5} />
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
              messages={ralphLoopConversation}
              autoPlay={false}
              playbackSpeed={1800}
              showControls={false}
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
            className="flex flex-col h-full overflow-y-auto"
          >
            {/* The iconic bash loop - HERO element */}
            <motion.div
              variants={staggerItem}
              whileHover={{ y: -2, boxShadow: `0 12px 40px ${theme.colors.electricYellow}20` }}
              className="mb-6 rounded-2xl border p-6 cursor-default"
              style={{ borderColor: `${theme.colors.electricYellow}30`, backgroundColor: theme.colors.surface }}
            >
              <p className="font-mono text-sm uppercase tracking-widest text-text-muted mb-3">
                The Core Pattern
              </p>
              <div
                className="rounded-xl border px-5 py-4 font-mono text-base leading-relaxed"
                style={{
                  borderColor: theme.colors.gridLine,
                  backgroundColor: theme.colors.terminalBlack,
                  color: theme.colors.textMuted,
                }}
              >
                <span style={{ color: theme.colors.electricYellow }}>/ralph-loop</span>{' '}
                <span style={{ color: theme.colors.successGreen }}>"task"</span>{' '}
                <span style={{ color: theme.colors.coral }}>--max-iterations 3</span>
              </div>
              <p className="text-base text-text-muted mt-4">
                State persists in <span className="font-semibold" style={{ color: theme.colors.neonCyan }}>files + git</span>.
                Each iteration gets <span className="font-semibold" style={{ color: theme.colors.neonCyan }}>fresh context</span>.
                Combine with <span className="font-semibold" style={{ color: theme.colors.successGreen }}>agent-browser</span> +{' '}
                <span className="font-semibold" style={{ color: theme.colors.electricPurple }}>Codex</span> for verification.
              </p>
            </motion.div>

            {/* Loop visualization - 2x2 grid */}
            <motion.div variants={staggerItem} className="mb-6">
              <h3 className="font-display text-3xl font-semibold text-text-primary mb-4">
                The Iteration Cycle
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {([
                  { Icon: Terminal, title: 'Prompt', desc: 'Same prompt every iteration' },
                  { Icon: RefreshDouble, title: 'Execute', desc: 'Fresh context, reads file state' },
                  { Icon: GitFork, title: 'Persist', desc: 'Changes committed to git' },
                  { Icon: Infinite, title: 'Repeat', desc: 'Until completion promise' },
                ] as { Icon: IconComponent; title: string; desc: string }[]).map((step, index) => (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.08, type: 'spring', stiffness: 180 }}
                    whileHover={{ y: -3, boxShadow: `0 8px 25px ${theme.colors.electricYellow}15` }}
                    className="flex items-center gap-4 p-4 rounded-xl cursor-default"
                    style={{
                      backgroundColor: `${theme.colors.electricYellow}08`,
                      border: `1px solid ${theme.colors.electricYellow}20`,
                    }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: `${theme.colors.electricYellow}18`,
                        boxShadow: `0 0 15px ${theme.colors.electricYellow}25`,
                      }}
                    >
                      <step.Icon
                        width={24}
                        height={24}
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

            {/* SHIP vs REVISE - compact but readable */}
            <motion.div
              variants={staggerItem}
              whileHover={{ y: -2, boxShadow: `0 8px 25px ${theme.colors.electricPurple}15` }}
              className="mb-6 p-5 rounded-xl cursor-default"
              style={{ backgroundColor: theme.colors.surface }}
            >
              <div className="flex items-center gap-3 mb-3">
                <Code width={22} height={22} color={theme.colors.electricPurple} strokeWidth={2.5} />
                <span className="font-display text-xl font-semibold text-text-primary">Cross-Model Review</span>
              </div>
              <p className="text-base text-text-muted leading-relaxed">
                <span className="font-semibold" style={{ color: theme.colors.neonCyan }}>Worker model</span> implements →{' '}
                <span className="font-semibold" style={{ color: theme.colors.coral }}>Reviewer model</span> returns{' '}
                <span className="font-bold px-2 py-0.5 rounded" style={{ backgroundColor: `${theme.colors.successGreen}20`, color: theme.colors.successGreen }}>SHIP</span> or{' '}
                <span className="font-bold px-2 py-0.5 rounded" style={{ backgroundColor: `${theme.colors.electricYellow}20`, color: theme.colors.electricYellow }}>REVISE</span>.
                <br />
                <span className="text-text-muted">Different model = no sycophantic self-approval.</span>
              </p>
            </motion.div>

            {/* Caveats - overbaking warning */}
            <motion.div
              variants={staggerItem}
              whileHover={{ scale: 1.01, boxShadow: `0 10px 30px ${theme.colors.electricYellow}18` }}
              className="p-5 rounded-2xl border-l-4 cursor-default mb-6"
              style={{
                borderColor: theme.colors.electricYellow,
                backgroundColor: `${theme.colors.electricYellow}08`,
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <WarningTriangle width={22} height={22} color={theme.colors.electricYellow} strokeWidth={2.5} />
                <span className="font-display text-xl font-semibold text-text-primary">Diminishing Returns</span>
              </div>
              <p className="text-base text-text-muted mb-3">
                <span className="font-semibold" style={{ color: theme.colors.electricYellow }}>Keep iterations low (≤3).</span>{' '}
                Extended loops cause <em>"overbaking"</em> — bizarre emergent behaviors.
              </p>
              <ul className="text-base text-text-muted space-y-2">
                <li className="flex items-start gap-2">
                  <span style={{ color: theme.colors.electricYellow }}>•</span>
                  <span>One loop grew <span style={{ color: theme.colors.coral }}>post-quantum cryptography</span> support unbidden</span>
                </li>
                <li className="flex items-start gap-2">
                  <span style={{ color: theme.colors.electricYellow }}>•</span>
                  <span>47 iterations on a DB migration = <span style={{ color: theme.colors.coral }}>$30</span> for a $0.50 fix</span>
                </li>
                <li className="flex items-start gap-2">
                  <span style={{ color: theme.colors.electricYellow }}>•</span>
                  <span>Two agents chatting = <span style={{ color: theme.colors.coral }}>$47K bill</span> over 11 days</span>
                </li>
              </ul>
            </motion.div>

            {/* Key insight - the punchline */}
            <motion.div
              variants={staggerItem}
              whileHover={{ scale: 1.01, boxShadow: `0 15px 50px ${theme.colors.electricYellow}20` }}
              className="mt-auto p-6 rounded-2xl cursor-default relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${theme.colors.electricYellow}15, ${theme.colors.neonCyan}10)`,
                border: `1px solid ${theme.colors.electricYellow}30`,
              }}
            >
              {/* Glow accent */}
              <div
                className="absolute -top-16 -right-16 w-32 h-32 rounded-full blur-3xl opacity-40"
                style={{ backgroundColor: theme.colors.electricYellow }}
              />

              <p className="font-display text-2xl font-bold text-text-primary mb-3 relative">
                Simple persistence beats complex architecture.
              </p>
              <p className="text-lg text-text-muted relative leading-relaxed">
                <span style={{ color: theme.colors.electricYellow }}>$50K contract</span> completed for{' '}
                <span style={{ color: theme.colors.successGreen }}>$297</span> in API costs.
                A programming language built in 3 months.
                <br />
                <em className="not-italic font-medium">Ralph doesn't overthink — Ralph just does the next task.</em>
              </p>
            </motion.div>
          </motion.div>
        }
      />
    </div>
  );
}
