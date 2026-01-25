import { motion } from 'motion/react';
import { theme } from '@/lib/theme';

interface TimeRow {
  phase: string;
  time: string;
  timeMinutes: number;
  returnVal: string;
}

const timeData: TimeRow[] = [
  { phase: 'Brainstorming', time: '1 hour', timeMinutes: 60, returnVal: 'Clear vision' },
  { phase: 'Research swarm', time: '1 hour', timeMinutes: 60, returnVal: 'Current info' },
  { phase: 'Deep dives', time: '2 hours', timeMinutes: 120, returnVal: 'No ambiguity' },
  { phase: 'Task organization', time: '30 min', timeMinutes: 30, returnVal: 'No conflicts' },
  { phase: 'Implementation', time: '3.5 hours', timeMinutes: 210, returnVal: 'Zero rework' },
];

const totalMinutes = timeData.reduce((sum, row) => sum + row.timeMinutes, 0);

export function ROI() {
  return (
    <div className="slide-content flex flex-col h-full overflow-hidden">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="shrink-0 mb-6 text-center"
      >
        <h2 className="font-display text-6xl font-bold">
          The{' '}
          <span style={{ color: theme.colors.electricPurple }} className="text-glow-purple">
            ROI
          </span>{' '}
          of Context Engineering
        </h2>
        <p className="text-xl text-text-muted mt-2">Time invested vs value returned</p>
      </motion.div>

      {/* Main content - 2 columns */}
      <div className="flex-1 grid grid-cols-2 gap-8 min-h-0">
        {/* Left: Time breakdown as visual bars */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl p-6 flex flex-col"
          style={{
            backgroundColor: theme.colors.surface,
            border: `1px solid ${theme.colors.gridLine}`,
          }}
        >
          <h3 className="font-display text-2xl font-semibold text-text-primary mb-6">
            Time Investment
          </h3>

          <div className="flex-1 space-y-4">
            {timeData.map((row, index) => (
              <motion.div
                key={row.phase}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="flex items-center gap-4"
              >
                <span className="w-40 font-mono text-base text-text-muted shrink-0">{row.phase}</span>
                <div className="flex-1 h-8 rounded-lg overflow-hidden" style={{ backgroundColor: theme.colors.terminalBlack }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(row.timeMinutes / totalMinutes) * 100}%` }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                    className="h-full rounded-lg flex items-center justify-end px-3"
                    style={{
                      backgroundColor: index === timeData.length - 1 ? theme.colors.neonCyan : theme.colors.electricPurple,
                      opacity: 0.3 + (index * 0.15),
                    }}
                  >
                    <span className="font-mono text-xs text-text-primary">{row.time}</span>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Total */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-6 pt-4 border-t border-grid-line flex items-center justify-between"
          >
            <span className="font-mono text-lg text-text-muted">Total</span>
            <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.neonCyan }}>
              ~8 hours
            </span>
          </motion.div>
        </motion.div>

        {/* Right: Returns */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl p-6 flex flex-col"
          style={{
            backgroundColor: `${theme.colors.successGreen}08`,
            border: `1px solid ${theme.colors.successGreen}25`,
          }}
        >
          <h3 className="font-display text-2xl font-semibold mb-6" style={{ color: theme.colors.successGreen }}>
            What You Get
          </h3>

          <div className="flex-1 space-y-4">
            {timeData.map((row, index) => (
              <motion.div
                key={row.phase}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-xl"
                style={{ backgroundColor: theme.colors.surface }}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${theme.colors.successGreen}20` }}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke={theme.colors.successGreen} strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="font-display text-2xl font-semibold" style={{ color: theme.colors.successGreen }}>
                  {row.returnVal}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Big result */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-6 p-6 rounded-xl text-center"
            style={{
              backgroundColor: `${theme.colors.successGreen}15`,
              border: `2px solid ${theme.colors.successGreen}40`,
            }}
          >
            <p className="font-display text-3xl font-bold" style={{ color: theme.colors.successGreen }}>
              PRODUCTION-READY
            </p>
            <p className="text-text-muted text-lg mt-1">First time, every time</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8 }}
        className="shrink-0 mt-6 mb-4 flex items-center justify-center gap-12"
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-5xl font-bold" style={{ color: theme.colors.coral }}>4,860</span>
          <span className="text-text-muted text-xl">lines of code</span>
        </div>
        <div className="w-px h-10 bg-grid-line" />
        <div className="flex items-center gap-3">
          <span className="font-mono text-5xl font-bold" style={{ color: theme.colors.electricPurple }}>55+</span>
          <span className="text-text-muted text-xl">passing tests</span>
        </div>
        <div className="w-px h-10 bg-grid-line" />
        <div className="flex items-center gap-3">
          <span className="font-mono text-5xl font-bold" style={{ color: theme.colors.successGreen }}>0</span>
          <span className="text-text-muted text-xl">rework commits</span>
        </div>
      </motion.div>
    </div>
  );
}
