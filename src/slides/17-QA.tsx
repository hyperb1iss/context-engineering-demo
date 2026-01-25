import { motion } from 'motion/react';
import { fadeInUp, springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Slide 17: Q&A
 * Clean closing slide with invitation for discussion.
 */
export function QA() {
  return (
    <div className="slide-content relative flex flex-col items-center justify-center px-16">
      {/* Ambient particles - settling swarm callback */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-2 w-2 rounded-full"
            style={{
              backgroundColor: [
                theme.colors.neonCyan,
                theme.colors.electricPurple,
                theme.colors.coral,
              ][i % 3],
              opacity: 0.3,
            }}
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              x: window.innerWidth / 2 + (Math.random() - 0.5) * 200,
              y: window.innerHeight / 2 + (Math.random() - 0.5) * 200,
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              ease: 'easeOut',
              delay: i * 0.1,
            }}
          />
        ))}
      </div>

      {/* Title */}
      <motion.h1
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="mb-8 font-display text-7xl font-bold"
        style={{ color: theme.colors.textPrimary }}
      >
        Questions
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{ color: theme.colors.neonCyan }}
        >
          ?
        </motion.span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...springs.smooth, delay: 0.8 }}
        className="mb-16 font-body text-xl"
        style={{ color: theme.colors.textMuted }}
      >
        Let's discuss context engineering strategies
      </motion.p>

      {/* Decorative line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ ...springs.smooth, delay: 1 }}
        className="mb-16 h-px w-64"
        style={{
          background: `linear-gradient(90deg, transparent, ${theme.colors.gridLine}, transparent)`,
        }}
      />

      {/* Summary stats reminder */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="flex gap-12"
      >
        <SummaryItem value="6 hours" label="investment" />
        <SummaryItem value="175K" label="lines of research" />
        <SummaryItem value="0" label="rework commits" highlight />
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-12 flex flex-col items-center gap-2"
      >
        <p className="font-mono text-sm" style={{ color: theme.colors.textMuted }}>
          Project Haven Case Study
        </p>
        <p className="font-mono text-xs" style={{ color: theme.colors.gridLine }}>
          January 2026
        </p>
      </motion.div>
    </div>
  );
}

function SummaryItem({
  value,
  label,
  highlight = false,
}: {
  value: string;
  label: string;
  highlight?: boolean;
}) {
  return (
    <div className="text-center">
      <p
        className="font-mono text-2xl font-bold"
        style={{
          color: highlight ? theme.colors.successGreen : theme.colors.neonCyan,
        }}
      >
        {value}
      </p>
      <p className="font-mono text-xs" style={{ color: theme.colors.textMuted }}>
        {label}
      </p>
    </div>
  );
}
