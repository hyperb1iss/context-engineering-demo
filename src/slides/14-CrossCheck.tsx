import { Check, Code, Cpu, Flash, Search, Shield, Timer } from 'iconoir-react';
import { motion } from 'motion/react';
import type { ComponentType } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ConversationPlayer } from '@/components/ConversationPlayer';
import { SplitPanel } from '@/components/SplitPanel';
import { codexCrossCheck } from '@/data/conversations/index';
import { useWidgetRegistration } from '@/hooks';
import { fadeInUp, springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

type IconComponent = ComponentType<{
  width?: number;
  height?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
}>;

const reviewImpact = [
  { stage: 'Initial', critical: 6, moderate: 9, minor: 12 },
  { stage: 'Review', critical: 3, moderate: 6, minor: 8 },
  { stage: 'Fixed', critical: 0, moderate: 2, minor: 3 },
];

/**
 * Animated flow showing the cross-check process.
 * Linear pipeline: Implement → Review → Verify with feedback loop
 */
function CrossCheckFlow() {
  const stages = [
    { label: 'Implement', color: theme.colors.neonCyan, Icon: Cpu },
    { label: 'Review', color: theme.colors.electricPurple, Icon: Code },
    { label: 'Verify', color: theme.colors.successGreen, Icon: Check },
  ];

  return (
    <div className="relative flex items-center justify-center gap-6 py-5 px-8">
      {stages.map((stage, i) => (
        <div key={stage.label} className="flex items-center">
          {/* Stage node */}
          <motion.div
            className="flex flex-col items-center gap-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...springs.bouncy, delay: i * 0.15 }}
          >
            <motion.div
              className="relative w-14 h-14 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: `${stage.color}18`,
                border: `2px solid ${stage.color}`,
                boxShadow: `0 0 20px ${stage.color}35`,
              }}
              animate={{
                boxShadow: [
                  `0 0 20px ${stage.color}35`,
                  `0 0 30px ${stage.color}55`,
                  `0 0 20px ${stage.color}35`,
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
            >
              <stage.Icon width={24} height={24} color={stage.color} strokeWidth={2} />
            </motion.div>
            <span className="text-base font-semibold" style={{ color: stage.color }}>
              {stage.label}
            </span>
          </motion.div>

          {/* Arrow connector */}
          {i < stages.length - 1 && (
            <div className="relative mx-3 w-14 flex items-center">
              <motion.div
                className="h-0.5 w-full"
                style={{ backgroundColor: theme.colors.gridLine }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.3, delay: 0.2 + i * 0.15 }}
              />
              {/* Traveling dot */}
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
                style={{ backgroundColor: stages[i + 1]?.color }}
                animate={{
                  left: ['0%', '100%'],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: 0.8 + i * 1,
                  ease: 'easeInOut',
                }}
              />
              <motion.div
                className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[5px] border-b-[5px] border-l-[7px] border-transparent"
                style={{ borderLeftColor: theme.colors.gridLine }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 + i * 0.15 }}
              />
            </div>
          )}
        </div>
      ))}

      {/* Feedback loop (curved arrow back) */}
      <svg
        className="absolute w-full h-full pointer-events-none"
        viewBox="0 0 320 110"
        preserveAspectRatio="xMidYMid meet"
        style={{ top: 0, left: 0 }}
        role="img"
        aria-label="Feedback loop arrow from verify back to review stage"
      >
        <defs>
          <marker
            id="feedbackArrow"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <polygon points="0 0, 6 3, 0 6" fill={theme.colors.coral} fillOpacity={0.8} />
          </marker>
        </defs>
        <motion.path
          d="M 220 72 C 185 100, 135 100, 100 72"
          fill="none"
          stroke={theme.colors.coral}
          strokeWidth={1.5}
          strokeDasharray="4 3"
          strokeOpacity={0.7}
          markerEnd="url(#feedbackArrow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        />
        <motion.text
          x="160"
          y="108"
          textAnchor="middle"
          fill={theme.colors.coral}
          fontSize="12"
          fontFamily="monospace"
          opacity={0.8}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 1.2 }}
        >
          feedback
        </motion.text>
      </svg>
    </div>
  );
}

/**
 * Cross-Check slide - using Codex MCP for parallel code review.
 * Shows the hybrid Claude + Codex orchestration pattern.
 */
export function CrossCheckSlide() {
  const playerRef = useWidgetRegistration();

  return (
    <div className="slide-content">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 right-1/3 w-[500px] h-[500px] rounded-full blur-[200px] opacity-12"
          style={{ backgroundColor: theme.colors.electricPurple }}
          animate={{ opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full blur-[180px] opacity-10"
          style={{ backgroundColor: theme.colors.neonCyan }}
          animate={{ opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        />
      </div>

      {/* Header */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="shrink-0 mb-4">
        <div className="mb-3 flex items-center gap-3">
          <span
            className="flex h-12 w-12 items-center justify-center rounded-full"
            style={{
              backgroundColor: `${theme.colors.electricPurple}20`,
              boxShadow: `0 0 20px ${theme.colors.electricPurple}40`,
            }}
          >
            <Flash width={28} height={28} color={theme.colors.electricPurple} strokeWidth={2.5} />
          </span>
          <span className="font-mono text-base uppercase tracking-widest text-text-muted">
            Parallel Verification
          </span>
        </div>
        <h2
          className="font-display text-5xl font-bold"
          style={{ color: theme.colors.electricPurple }}
        >
          Codex Cross-Check
        </h2>
        <p className="text-xl text-text-muted mt-2">
          Claude implements, Codex reviews. Different models catch different mistakes — no
          sycophantic agreement.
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
              messages={codexCrossCheck}
              autoPlay={false}
              playbackSpeed={1800}
              showControls={true}
              projectPath="~/dev/haven"
              branch="feat/mcp-framework"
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
            className="flex flex-col h-full gap-5"
          >
            {/* Flow visualization */}
            <motion.div
              variants={staggerItem}
              className="rounded-xl border"
              style={{ borderColor: theme.colors.gridLine, backgroundColor: theme.colors.surface }}
            >
              <CrossCheckFlow />
            </motion.div>

            {/* Impact chart - flex to fill available space */}
            <motion.div variants={staggerItem} className="flex-1 flex flex-col min-h-0">
              <div className="flex items-baseline justify-between mb-2">
                <h3 className="font-display text-2xl font-semibold text-text-primary">
                  Issues Found
                </h3>
                <div className="flex gap-3 text-sm text-text-muted">
                  <span className="flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-sm"
                      style={{ backgroundColor: theme.colors.errorRed }}
                    />
                    critical
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-sm"
                      style={{ backgroundColor: theme.colors.coral }}
                    />
                    moderate
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-sm"
                      style={{ backgroundColor: theme.colors.neonCyan }}
                    />
                    minor
                  </span>
                </div>
              </div>

              <div
                className="rounded-xl border p-3 flex-1 min-h-[160px]"
                style={{
                  borderColor: theme.colors.gridLine,
                  backgroundColor: theme.colors.terminalBlack,
                }}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={reviewImpact} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <CartesianGrid stroke={theme.colors.gridLine} vertical={false} />
                    <XAxis
                      dataKey="stage"
                      tick={{ fill: theme.colors.textMuted, fontSize: 13 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: theme.colors.textMuted, fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: `${theme.colors.neonCyan}08` }}
                      contentStyle={{
                        backgroundColor: theme.colors.surface,
                        border: `1px solid ${theme.colors.gridLine}`,
                        borderRadius: 8,
                        fontSize: 13,
                      }}
                    />
                    <Bar dataKey="critical" stackId="a" fill={theme.colors.errorRed} />
                    <Bar dataKey="moderate" stackId="a" fill={theme.colors.coral} />
                    <Bar
                      dataKey="minor"
                      stackId="a"
                      fill={theme.colors.neonCyan}
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Benefits - 2x2 grid */}
            <motion.div variants={staggerItem} className="grid grid-cols-2 gap-3">
              {(
                [
                  {
                    Icon: Search,
                    title: 'No Sycophancy',
                    desc: "Different model won't just agree",
                  },
                  { Icon: Timer, title: 'Parallel', desc: 'Review while implementing' },
                  { Icon: Check, title: 'Verified Fixes', desc: 'Second pass confirms' },
                  { Icon: Shield, title: 'Security Audit', desc: 'Catches credential leaks' },
                ] as { Icon: IconComponent; title: string; desc: string }[]
              ).map(item => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 p-3 rounded-xl"
                  style={{ backgroundColor: theme.colors.surface }}
                >
                  <item.Icon
                    width={22}
                    height={22}
                    color={theme.colors.electricPurple}
                    strokeWidth={2.5}
                    className="mt-0.5 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-lg font-semibold text-text-primary">{item.title}</p>
                    <p className="text-base text-text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Key insight + MCP command combined */}
            <motion.div
              variants={staggerItem}
              className="p-4 rounded-xl border-l-4"
              style={{
                borderColor: theme.colors.electricPurple,
                backgroundColor: `${theme.colors.electricPurple}10`,
              }}
            >
              <p className="text-lg mb-1">
                <span className="font-semibold text-text-primary">Multi-model orchestration</span>{' '}
                <span className="text-text-muted">
                  — Claude implements, Codex reviews, Claude fixes.
                </span>
              </p>
              <div className="flex items-center justify-between gap-4">
                <code className="text-sm font-mono text-text-muted">
                  $ claude mcp add codex-cli -- npx -y codex-mcp-server
                </code>
                <a
                  href="https://github.com/tuannvm/codex-mcp-server"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm hover:underline shrink-0"
                  style={{ color: theme.colors.electricPurple }}
                >
                  github.com/tuannvm/codex-mcp-server →
                </a>
              </div>
            </motion.div>
          </motion.div>
        }
      />
    </div>
  );
}
