import { motion } from 'motion/react';
import { fadeInUp, scaleIn, springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Slide 12: The Zero-Rework Effect
 * Visual comparison of traditional vs context-first development approaches.
 */
export function ZeroRework() {
  return (
    <div className="slide-content flex flex-col items-center justify-center px-16">
      {/* Title */}
      <motion.h1
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="mb-16 font-display text-5xl font-bold"
        style={{ color: theme.colors.textPrimary }}
      >
        The{' '}
        <span style={{ color: theme.colors.successGreen }} className="text-glow-green">
          Zero-Rework
        </span>{' '}
        Effect
      </motion.h1>

      {/* Split Comparison */}
      <div className="grid w-full max-w-6xl grid-cols-2 gap-12">
        {/* LEFT: Traditional */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center rounded-xl p-8"
          style={{
            backgroundColor: `${theme.colors.errorRed}10`,
            border: `1px solid ${theme.colors.errorRed}30`,
          }}
        >
          <h2
            className="mb-6 font-display text-2xl font-semibold"
            style={{ color: theme.colors.errorRed }}
          >
            Traditional
          </h2>

          {/* Chaotic Flow */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center gap-3"
          >
            {['Write', 'Test', 'Fail', 'Debug', 'Rewrite', 'Test', 'Pass'].map((step, index) => (
              <motion.div
                key={step + index}
                variants={staggerItem}
                className="flex items-center gap-3"
              >
                <span
                  className="rounded-lg px-4 py-2 font-mono text-sm"
                  style={{
                    backgroundColor: theme.colors.surface,
                    color:
                      step === 'Fail'
                        ? theme.colors.errorRed
                        : step === 'Pass'
                          ? theme.colors.successGreen
                          : theme.colors.textMuted,
                  }}
                >
                  {step}
                </span>
                {index < 6 && (
                  <motion.svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    initial={{ rotate: 0 }}
                    animate={{ rotate: index === 2 ? [0, 10, -10, 0] : 0 }}
                    transition={{
                      duration: 0.5,
                      repeat: index === 2 ? Number.POSITIVE_INFINITY : 0,
                    }}
                  >
                    <path
                      d="M12 5v14M5 12l7 7 7-7"
                      stroke={theme.colors.errorRed}
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                      opacity={0.6}
                    />
                  </motion.svg>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Multiple iterations label */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-6 font-mono text-sm italic"
            style={{ color: theme.colors.textMuted }}
          >
            (multiple iterations)
          </motion.p>
        </motion.div>

        {/* RIGHT: Context-First */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
          className="flex flex-col items-center rounded-xl p-8"
          style={{
            backgroundColor: `${theme.colors.successGreen}10`,
            border: `1px solid ${theme.colors.successGreen}30`,
          }}
        >
          <h2
            className="mb-6 font-display text-2xl font-semibold"
            style={{ color: theme.colors.successGreen }}
          >
            Context-First
          </h2>

          {/* Clean Flow */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center gap-3"
          >
            {['Research', 'Specify', 'Write', 'Test', 'Pass'].map((step, index) => (
              <motion.div key={step} variants={staggerItem} className="flex items-center gap-3">
                <span
                  className="rounded-lg px-4 py-2 font-mono text-sm"
                  style={{
                    backgroundColor: theme.colors.surface,
                    color: step === 'Pass' ? theme.colors.successGreen : theme.colors.neonCyan,
                  }}
                >
                  {step}
                </span>
                {index < 4 && (
                  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
                    <path
                      d="M12 5v14M5 12l7 7 7-7"
                      stroke={theme.colors.successGreen}
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Single iteration label */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 font-mono text-sm italic"
            style={{ color: theme.colors.textMuted }}
          >
            (one iteration)
          </motion.p>
        </motion.div>
      </div>

      {/* Bottom Line */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...springs.smooth, delay: 1.5 }}
        className="mt-12 rounded-lg px-8 py-4"
        style={{
          backgroundColor: theme.colors.surfaceElevated,
          boxShadow: theme.glow.green,
        }}
      >
        <p className="font-display text-xl" style={{ color: theme.colors.successGreen }}>
          Code was correct on first write
        </p>
      </motion.div>
    </div>
  );
}
