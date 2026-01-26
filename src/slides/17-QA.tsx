import { motion } from 'motion/react';
import { Starfield } from '@/components/Starfield';
import { snapIn, springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Slide 17: Q&A
 * Clean closing slide with invitation for discussion.
 */
export function QA() {
  return (
    <div className="slide-content relative flex flex-col items-center justify-center px-16">
      {/* CRT scan sweep for theatrical entrance */}
      <div className="scan-sweep" />

      {/* Ambient particles - settling swarm callback */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Starfield count={24} className="opacity-60" />
        <div
          className="absolute -bottom-40 -right-40 h-[360px] w-[360px] rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: theme.colors.neonCyan }}
        />
      </div>

      {/* Title - hero entrance with snapIn */}
      <motion.h1
        variants={snapIn}
        initial="hidden"
        animate="visible"
        className="mb-8 font-display text-7xl font-bold"
        style={{ color: theme.colors.textPrimary }}
      >
        Questions
        <motion.span
          initial={{ opacity: 0, scale: 1.3 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...springs.snappy, delay: 0.4 }}
          className="inline-block text-glow-cyan"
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
  const color = highlight ? theme.colors.successGreen : theme.colors.neonCyan;

  return (
    <motion.div
      whileHover={{
        y: -4,
        scale: 1.08,
      }}
      className="text-center cursor-default px-4 py-3 rounded-xl"
      style={{
        transition: 'box-shadow 0.2s ease-out',
      }}
      onHoverStart={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 30px ${color}25`;
      }}
      onHoverEnd={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
      }}
    >
      <p className="font-mono text-2xl font-bold" style={{ color }}>
        {value}
      </p>
      <p className="font-mono text-xs" style={{ color: theme.colors.textMuted }}>
        {label}
      </p>
    </motion.div>
  );
}
