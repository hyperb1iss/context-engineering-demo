import { motion } from 'motion/react';
import { theme } from '@/lib/theme';

const sibylFeatures = [
  {
    icon: '📋',
    title: 'Task Tracking',
    value: '57',
    unit: 'tasks',
    description: 'Organized across 8 phases with clear dependencies',
    color: theme.colors.neonCyan,
  },
  {
    icon: '🔗',
    title: 'Dependencies',
    value: 'Full',
    unit: 'graph',
    description: 'Prevents premature parallelization, ensures order',
    color: theme.colors.electricPurple,
  },
  {
    icon: '🧠',
    title: 'Learnings',
    value: '100%',
    unit: 'captured',
    description: 'Every insight stored and searchable for future agents',
    color: theme.colors.coral,
  },
];

const workflowSteps = [
  { step: 'link project', desc: 'Connect to Sibyl graph' },
  { step: 'check context', desc: 'Load relevant patterns' },
  { step: 'list tasks', desc: 'See what\'s ready' },
  { step: 'start task', desc: 'Claim and begin' },
  { step: 'do work', desc: 'Implementation' },
  { step: 'complete', desc: 'Capture learnings' },
];

export function SibylSlide() {
  return (
    <div className="slide-content flex flex-col h-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full blur-[180px] opacity-10"
          style={{ backgroundColor: theme.colors.electricPurple }}
        />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="shrink-0 mb-6 flex items-center justify-between"
      >
        <div className="flex items-center gap-5">
          <span
            className="flex h-16 w-16 items-center justify-center rounded-2xl font-mono text-3xl font-bold"
            style={{
              backgroundColor: `${theme.colors.electricPurple}20`,
              color: theme.colors.electricPurple,
              boxShadow: `0 0 40px ${theme.colors.electricPurple}30`,
            }}
          >
            7
          </span>
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.2em] mb-1" style={{ color: theme.colors.electricPurple }}>
              Phase Seven
            </p>
            <h2 className="font-display text-5xl font-bold text-text-primary">
              Task Management with{' '}
              <span className="gradient-text">Sibyl</span>
            </h2>
          </div>
        </div>
        <div
          className="px-4 py-2 rounded-lg font-mono text-sm"
          style={{ backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.gridLine}` }}
        >
          Knowledge graph for persistent memory
        </div>
      </motion.div>

      {/* Main content */}
      <div className="flex-1 grid grid-cols-2 gap-6 min-h-0">
        {/* Left: Feature cards */}
        <div className="flex flex-col gap-4">
          {sibylFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="flex-1 rounded-2xl p-5 flex items-center gap-5"
              style={{
                backgroundColor: `${feature.color}08`,
                border: `1px solid ${feature.color}25`,
              }}
            >
              <span className="text-4xl">{feature.icon}</span>
              <div className="flex-1">
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="font-display text-4xl font-bold" style={{ color: feature.color }}>
                    {feature.value}
                  </span>
                  <span className="text-lg text-text-muted">{feature.unit}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-text-primary mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-text-muted">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right: Workflow visualization */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl p-6 flex flex-col"
          style={{
            backgroundColor: theme.colors.terminalBlack,
            border: `1px solid ${theme.colors.gridLine}`,
          }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: theme.colors.errorRed }} />
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: theme.colors.electricYellow }} />
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: theme.colors.successGreen }} />
            </div>
            <span className="font-mono text-sm text-text-muted ml-2">sibyl-workflow.sh</span>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            {/* Circular workflow */}
            <div className="grid grid-cols-3 gap-3">
              {workflowSteps.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="p-3 rounded-xl text-center"
                  style={{ backgroundColor: theme.colors.surface }}
                >
                  <p className="font-mono text-sm font-semibold" style={{ color: theme.colors.neonCyan }}>
                    {item.step}
                  </p>
                  <p className="text-xs text-text-muted mt-1">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Loop indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-4 text-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ backgroundColor: `${theme.colors.coral}15` }}>
                <span style={{ color: theme.colors.coral }}>↻</span>
                <span className="font-mono text-sm" style={{ color: theme.colors.coral }}>
                  Learnings captured for future sessions
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="shrink-0 mt-6 flex items-center justify-center gap-10"
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.neonCyan }}>57</span>
          <span className="text-text-muted text-lg">tasks tracked</span>
        </div>
        <div className="w-px h-8 bg-grid-line" />
        <div className="flex items-center gap-3">
          <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.electricPurple }}>8</span>
          <span className="text-text-muted text-lg">phases organized</span>
        </div>
        <div className="w-px h-8 bg-grid-line" />
        <div className="flex items-center gap-3">
          <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.coral }}>∞</span>
          <span className="text-text-muted text-lg">memory persistence</span>
        </div>
      </motion.div>
    </div>
  );
}

export default SibylSlide;
