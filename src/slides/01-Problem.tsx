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
    <div className="slide-content">
      {/* Title */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="mb-16">
        <h2
          className="font-display text-7xl font-bold lg:text-8xl"
          style={{ color: theme.colors.errorRed }}
        >
          The Problem
        </h2>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ ...springs.smooth, delay: 0.3 }}
          className="mt-6 h-1.5 w-32 origin-left"
          style={{ backgroundColor: theme.colors.errorRed }}
        />
      </motion.div>

      {/* Pain points - two column grid for better space usage */}
      <div className="w-full">
        <RevealList className="grid grid-cols-2 gap-x-16 gap-y-12">
          {painPoints.map((point, index) => (
            <div key={`pain-${index}`} className="flex items-start gap-6">
              {/* Error indicator */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ ...springs.bouncy, delay: 0.3 + index * 0.1 }}
                className="mt-2 flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-mono text-xl font-bold"
                style={{
                  backgroundColor: `${theme.colors.errorRed}20`,
                  color: theme.colors.errorRed,
                  boxShadow: `0 0 30px ${theme.colors.errorRed}40`,
                }}
              >
                !
              </motion.div>

              {/* Content */}
              <div className="flex-1">
                <p
                  className="font-body text-3xl font-medium leading-tight lg:text-4xl"
                  style={{ color: theme.colors.textPrimary }}
                >
                  {point.text}
                </p>
                <p
                  className="mt-3 font-mono text-lg lg:text-xl"
                  style={{ color: theme.colors.textMuted }}
                >
                  {point.emphasis}
                </p>
              </div>
            </div>
          ))}
        </RevealList>
      </div>

      {/* Decorative error glow */}
      <motion.div
        className="pointer-events-none absolute -right-48 top-1/4 h-[500px] w-[500px] rounded-full opacity-10 blur-3xl"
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
