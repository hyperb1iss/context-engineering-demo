import { motion } from 'motion/react';
import { theme } from '@/lib/theme';

const decisions = [
  {
    decision: 'Android Framework',
    choice: 'Native Kotlin',
    reason: '10-20ms audio latency vs 50-100ms with cross-platform',
    impact: 'Performance',
    color: theme.colors.neonCyan,
  },
  {
    decision: 'Device Management',
    choice: "Haven's Own MDM",
    reason: 'Device owner via ADB, zero third-party dependencies',
    impact: 'Privacy',
    color: theme.colors.successGreen,
  },
  {
    decision: 'Area Registry',
    choice: 'HASS as Source of Truth',
    reason: 'Users already have rooms configured, no duplicate setup',
    impact: 'UX',
    color: theme.colors.coral,
  },
  {
    decision: 'Dashboard UI',
    choice: 'WebView + Voice Overlay',
    reason: 'Reuse existing HASS dashboards with Haven voice layer',
    impact: 'Reuse',
    color: theme.colors.electricPurple,
  },
  {
    decision: 'Voice Routing',
    choice: 'Hybrid Claude/HASS',
    reason: 'HASS for speed on simple, Claude for complex reasoning',
    impact: 'Intelligence',
    color: theme.colors.electricYellow,
  },
];

export function DecisionsSlide() {
  return (
    <div className="slide-content flex flex-col h-full overflow-hidden">
      {/* Background atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full blur-[180px] opacity-10"
          style={{ backgroundColor: theme.colors.successGreen }}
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
              backgroundColor: `${theme.colors.successGreen}20`,
              color: theme.colors.successGreen,
              boxShadow: `0 0 40px ${theme.colors.successGreen}30`,
            }}
          >
            6
          </span>
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.2em] mb-1" style={{ color: theme.colors.successGreen }}>
              Phase Six
            </p>
            <h2 className="font-display text-5xl font-bold text-text-primary">
              Architectural Decisions
            </h2>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-text-muted">Research → Recommendations →</p>
          <p className="text-2xl font-display font-bold" style={{ color: theme.colors.successGreen }}>
            Decisions
          </p>
        </div>
      </motion.div>

      {/* Decisions as dramatic cards */}
      <div className="flex-1 grid grid-cols-5 gap-4">
        {decisions.map((item, index) => (
          <motion.div
            key={item.decision}
            initial={{ opacity: 0, y: 40, rotateX: -10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
            className="flex flex-col rounded-2xl overflow-hidden relative"
            style={{
              backgroundColor: theme.colors.surface,
              border: `1px solid ${theme.colors.gridLine}`,
            }}
          >
            {/* Top accent bar */}
            <div className="h-1.5" style={{ backgroundColor: item.color }} />

            {/* Impact badge */}
            <div className="p-4 pb-2">
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wide"
                style={{ backgroundColor: `${item.color}20`, color: item.color }}
              >
                {item.impact}
              </span>
            </div>

            {/* Decision question */}
            <div className="px-4 pb-3">
              <h3 className="font-display text-lg font-semibold text-text-primary">
                {item.decision}
              </h3>
            </div>

            {/* Choice - the answer */}
            <div className="px-4 py-4 flex-1" style={{ backgroundColor: `${item.color}08` }}>
              <p className="text-xl font-display font-bold mb-2" style={{ color: item.color }}>
                {item.choice}
              </p>
              <p className="text-sm text-text-muted leading-relaxed">
                {item.reason}
              </p>
            </div>

            {/* Checkmark */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.6 + index * 0.1, type: 'spring', stiffness: 300 }}
              className="absolute top-4 right-4"
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${theme.colors.successGreen}20` }}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke={theme.colors.successGreen}
                  strokeWidth={2.5}
                >
                  <motion.path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.8 + index * 0.1, duration: 0.3 }}
                  />
                </svg>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Bottom summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="shrink-0 mt-6 flex items-center justify-center gap-10"
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.successGreen }}>5</span>
          <span className="text-text-muted text-lg">critical decisions</span>
        </div>
        <div className="w-px h-8 bg-grid-line" />
        <div className="flex items-center gap-3">
          <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.coral }}>12</span>
          <span className="text-text-muted text-lg">deep dive documents</span>
        </div>
        <div className="w-px h-8 bg-grid-line" />
        <div className="flex items-center gap-3">
          <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.neonCyan }}>0</span>
          <span className="text-text-muted text-lg">guesswork</span>
        </div>
      </motion.div>
    </div>
  );
}

export default DecisionsSlide;
