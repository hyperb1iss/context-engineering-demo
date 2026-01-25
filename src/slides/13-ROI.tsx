import { motion } from 'motion/react';
import { StatCounter } from '@/components/StatCounter';
import { fadeInUp, scaleIn, springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

interface TimeRow {
  phase: string;
  time: string;
  returnVal: string;
}

const timeData: TimeRow[] = [
  { phase: 'Brainstorming', time: '1 hour', returnVal: 'Clear vision' },
  { phase: 'Research swarm', time: '1 hour', returnVal: 'Current info' },
  { phase: 'Deep dives', time: '2 hours', returnVal: 'No ambiguity' },
  { phase: 'Task organization', time: '30 min', returnVal: 'No conflicts' },
  { phase: 'Implementation', time: '1.5 hours', returnVal: 'Zero rework' },
];

/**
 * Slide 13: The ROI of Context Engineering
 * Shows time investment vs returns with a dramatic stat reveal.
 */
export function ROI() {
  return (
    <div className="slide-content flex flex-col items-center justify-center px-16">
      {/* Title */}
      <motion.h1
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="mb-12 font-display text-5xl font-bold"
        style={{ color: theme.colors.textPrimary }}
      >
        The{' '}
        <span style={{ color: theme.colors.electricPurple }} className="text-glow-purple">
          ROI
        </span>{' '}
        of Context Engineering
      </motion.h1>

      {/* Table */}
      <motion.div
        variants={scaleIn}
        initial="hidden"
        animate="visible"
        className="w-full max-w-3xl overflow-hidden rounded-xl"
        style={{
          backgroundColor: theme.colors.surface,
          border: `1px solid ${theme.colors.gridLine}`,
        }}
      >
        {/* Header */}
        <div
          className="grid grid-cols-3 gap-4 px-6 py-4"
          style={{
            backgroundColor: theme.colors.surfaceElevated,
            borderBottom: `1px solid ${theme.colors.gridLine}`,
          }}
        >
          <span
            className="font-mono text-sm font-semibold"
            style={{ color: theme.colors.neonCyan }}
          >
            Phase
          </span>
          <span
            className="font-mono text-sm font-semibold text-center"
            style={{ color: theme.colors.electricYellow }}
          >
            Time
          </span>
          <span
            className="font-mono text-sm font-semibold text-right"
            style={{ color: theme.colors.successGreen }}
          >
            Return
          </span>
        </div>

        {/* Rows */}
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          {timeData.map((row, index) => (
            <motion.div
              key={row.phase}
              variants={staggerItem}
              className="grid grid-cols-3 gap-4 px-6 py-3"
              style={{
                borderBottom:
                  index < timeData.length - 1 ? `1px solid ${theme.colors.gridLine}` : undefined,
              }}
            >
              <span className="font-body text-sm" style={{ color: theme.colors.textPrimary }}>
                {row.phase}
              </span>
              <span
                className="font-mono text-sm text-center"
                style={{ color: theme.colors.textMuted }}
              >
                {row.time}
              </span>
              <span
                className="font-mono text-sm text-right"
                style={{ color: theme.colors.successGreen }}
              >
                {row.returnVal}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Big Reveal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ ...springs.bouncy, delay: 1.2 }}
        className="mt-12 flex flex-col items-center gap-4"
      >
        <StatCounter value="6 HOURS" label="Total Investment" color="cyan" />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="flex items-center gap-3"
        >
          <span className="font-mono text-xl" style={{ color: theme.colors.textMuted }}>
            =
          </span>
          <span
            className="font-display text-2xl font-bold"
            style={{ color: theme.colors.successGreen }}
          >
            PRODUCTION-READY
          </span>
        </motion.div>

        {/* Supporting stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.3 }}
          className="mt-4 flex gap-8"
        >
          <div className="text-center">
            <span className="font-mono text-2xl" style={{ color: theme.colors.coral }}>
              4,860
            </span>
            <p className="font-mono text-xs" style={{ color: theme.colors.textMuted }}>
              lines of code
            </p>
          </div>
          <div className="text-center">
            <span className="font-mono text-2xl" style={{ color: theme.colors.coral }}>
              55+
            </span>
            <p className="font-mono text-xs" style={{ color: theme.colors.textMuted }}>
              passing tests
            </p>
          </div>
          <div className="text-center">
            <span className="font-mono text-2xl" style={{ color: theme.colors.successGreen }}>
              0
            </span>
            <p className="font-mono text-xs" style={{ color: theme.colors.textMuted }}>
              rework commits
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
