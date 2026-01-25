import { motion } from 'motion/react';
import { RevealList } from '@/components/RevealList';
import { fadeInUp, springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Problem slide - establishes pain points of traditional development.
 * Uses error-red accents to emphasize pain.
 */
export function ProblemSlide() {
  const painPoints = [
    {
      text: 'Write → Test → Fail → Debug → Rewrite → Repeat',
      emphasis: 'The endless cycle',
    },
    {
      text: 'Context lost between sessions',
      emphasis: 'Start from scratch every time',
    },
    {
      text: 'Research during coding = slow',
      emphasis: 'Context switching kills flow',
    },
    {
      text: 'Architecture rework mid-project',
      emphasis: 'Expensive discoveries too late',
    },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-center px-16 lg:px-24">
      {/* Title */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="mb-12">
        <h2
          className="font-display text-5xl font-bold md:text-6xl"
          style={{ color: theme.colors.errorRed }}
        >
          The Problem
        </h2>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ ...springs.smooth, delay: 0.3 }}
          className="mt-4 h-1 w-24 origin-left"
          style={{ backgroundColor: theme.colors.errorRed }}
        />
      </motion.div>

      {/* Pain points */}
      <div className="max-w-4xl">
        <RevealList className="space-y-8">
          {painPoints.map((point, index) => (
            <div key={`pain-${index}`} className="flex items-start gap-6">
              {/* Error indicator */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ ...springs.bouncy, delay: 0.3 + index * 0.1 }}
                className="mt-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold"
                style={{
                  backgroundColor: `${theme.colors.errorRed}20`,
                  color: theme.colors.errorRed,
                  boxShadow: `0 0 20px ${theme.colors.errorRed}30`,
                }}
              >
                !
              </motion.div>

              {/* Content */}
              <div className="flex-1">
                <p
                  className="font-body text-2xl font-medium leading-relaxed md:text-3xl"
                  style={{ color: theme.colors.textPrimary }}
                >
                  {point.text}
                </p>
                <p className="mt-2 font-mono text-base" style={{ color: theme.colors.textMuted }}>
                  {point.emphasis}
                </p>
              </div>
            </div>
          ))}
        </RevealList>
      </div>

      {/* Decorative error glow */}
      <motion.div
        className="pointer-events-none absolute -right-48 top-1/4 h-96 w-96 rounded-full opacity-10 blur-3xl"
        style={{ backgroundColor: theme.colors.errorRed }}
        animate={{
          opacity: [0.05, 0.15, 0.05],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}
