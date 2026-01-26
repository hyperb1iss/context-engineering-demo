import { Check, Flash, Search, Shield, Timer } from 'iconoir-react';
import { motion } from 'motion/react';
import type { ComponentType } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ConversationPlayer } from '@/components/ConversationPlayer';
import { SplitPanel } from '@/components/SplitPanel';
import { codexCrossCheck } from '@/data/conversations/index';
import { fadeInUp, springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

type IconComponent = ComponentType<{
  width?: number;
  height?: number;
  color?: string;
  strokeWidth?: number;
}>;

const reviewImpact = [
  { stage: 'Initial build', critical: 6, moderate: 9, minor: 12 },
  { stage: 'Codex review', critical: 3, moderate: 6, minor: 8 },
  { stage: 'After fixes', critical: 0, moderate: 2, minor: 3 },
];

/**
 * Cross-Check slide - using Codex MCP for parallel code review.
 * Shows the hybrid Claude + Codex orchestration pattern.
 */
export function CrossCheckSlide() {
  return (
    <div className="slide-content">
      {/* Header */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="shrink-0 mb-4">
        <div className="mb-3 flex items-center gap-3">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full"
            style={{
              backgroundColor: `${theme.colors.electricPurple}20`,
              boxShadow: `0 0 20px ${theme.colors.electricPurple}40`,
            }}
          >
            <Flash width={24} height={24} color={theme.colors.electricPurple} strokeWidth={2.5} />
          </span>
          <span className="font-mono text-sm uppercase tracking-widest text-text-muted">
            Parallel Verification
          </span>
        </div>
        <h2
          className="font-display text-5xl font-bold"
          style={{ color: theme.colors.electricPurple }}
        >
          Codex Cross-Check
        </h2>
        <p className="text-xl text-text-muted mt-2">Two AI models validating each other's work</p>
      </motion.div>

      <SplitPanel
        ratio="1.1fr 1fr"
        className="flex-1 min-h-0 overflow-hidden"
        left={
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={springs.smooth}
            className="flex flex-col min-h-0 overflow-hidden"
          >
            <ConversationPlayer
              messages={codexCrossCheck}
              autoPlay={true}
              playbackSpeed={1800}
              showControls={true}
              projectPath="~/dev/haven"
              branch="feat/mcp-framework"
              model="Opus 4.5"
              className="flex-1 min-h-0 overflow-hidden"
            />
          </motion.div>
        }
        right={
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col min-h-0"
          >
            {/* MCP enablement */}
            <motion.div
              variants={staggerItem}
              whileHover={{ y: -2, boxShadow: '0 8px 30px rgba(128, 255, 234, 0.12)' }}
              className="mb-6 rounded-2xl border p-5 cursor-default"
              style={{ borderColor: theme.colors.gridLine, backgroundColor: theme.colors.surface }}
            >
              <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
                Codex MCP Server
              </p>
              <a
                href="https://www.npmjs.com/package/codex-mcp-server"
                className="mt-2 inline-block font-display text-xl text-neon-cyan"
              >
                codex-mcp-server
              </a>
              <div
                className="mt-4 rounded-xl border px-4 py-3 font-mono text-sm text-text-primary"
                style={{
                  borderColor: theme.colors.gridLine,
                  backgroundColor: theme.colors.terminalBlack,
                }}
              >
                claude mcp add --scope user codex-cli -- npx -y codex-mcp-server
              </div>
            </motion.div>

            {/* Impact chart */}
            <motion.div variants={staggerItem} className="mb-6">
              <h3 className="font-display text-3xl font-semibold text-text-primary mb-2">
                Parallel Review Impact
              </h3>
              <p className="text-base text-text-muted mb-4">
                Issues found before merge, across review stages
              </p>

              <div
                className="rounded-2xl border p-4"
                style={{
                  borderColor: theme.colors.gridLine,
                  backgroundColor: theme.colors.terminalBlack,
                }}
              >
                <div className="h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={reviewImpact}
                      margin={{ top: 8, right: 10, left: -10, bottom: 0 }}
                    >
                      <CartesianGrid stroke={theme.colors.gridLine} vertical={false} />
                      <XAxis
                        dataKey="stage"
                        tick={{ fill: theme.colors.textMuted, fontSize: 12 }}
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
                          borderRadius: 12,
                          color: theme.colors.textPrimary,
                        }}
                        itemStyle={{ color: theme.colors.textPrimary }}
                        labelStyle={{ color: theme.colors.textMuted }}
                      />
                      <Bar
                        dataKey="critical"
                        stackId="issues"
                        fill={theme.colors.errorRed}
                        radius={[8, 8, 0, 0]}
                      />
                      <Bar
                        dataKey="moderate"
                        stackId="issues"
                        fill={theme.colors.coral}
                        radius={[8, 8, 0, 0]}
                      />
                      <Bar
                        dataKey="minor"
                        stackId="issues"
                        fill={theme.colors.neonCyan}
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>

            {/* Benefits */}
            <motion.div variants={staggerItem} className="flex-1">
              <h3 className="font-display text-2xl font-semibold text-text-primary mb-4">
                Why Cross-Check?
              </h3>

              <div className="space-y-4">
                {(
                  [
                    {
                      Icon: Search,
                      title: 'Fresh Perspective',
                      desc: 'Different model catches different issues',
                    },
                    {
                      Icon: Timer,
                      title: 'Parallel Execution',
                      desc: 'Review happens while implementation continues',
                    },
                    {
                      Icon: Check,
                      title: 'Verified Fixes',
                      desc: 'Second pass confirms changes are correct',
                    },
                    {
                      Icon: Shield,
                      title: 'Security Audit',
                      desc: 'Catches credential leaks, injection risks',
                    },
                  ] as { Icon: IconComponent; title: string; desc: string }[]
                ).map(item => (
                  <motion.div
                    key={item.title}
                    whileHover={{ y: -2, boxShadow: '0 8px 25px rgba(225, 53, 255, 0.12)' }}
                    className="flex items-start gap-4 p-4 rounded-2xl cursor-default"
                    style={{ backgroundColor: theme.colors.surface }}
                  >
                    <item.Icon
                      width={24}
                      height={24}
                      color={theme.colors.electricPurple}
                      strokeWidth={2.5}
                    />
                    <div>
                      <span className="font-semibold text-text-primary text-lg">{item.title}</span>
                      <p className="text-base text-text-muted">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* The key insight */}
            <motion.div
              variants={staggerItem}
              whileHover={{ scale: 1.01, boxShadow: '0 10px 35px rgba(225, 53, 255, 0.15)' }}
              className="mt-4 p-5 rounded-2xl border-l-4 cursor-default"
              style={{
                borderColor: theme.colors.electricPurple,
                backgroundColor: `${theme.colors.electricPurple}10`,
              }}
            >
              <p className="text-xl font-semibold text-text-primary mb-2">
                Multi-Model Orchestration
              </p>
              <p className="text-base text-text-muted">
                Claude implements. Codex reviews. Claude verifies. Each model plays to its
                strengths. The result: higher quality code with less human oversight.
              </p>
            </motion.div>
          </motion.div>
        }
      />
    </div>
  );
}
