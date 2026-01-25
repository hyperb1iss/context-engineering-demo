import { motion } from 'motion/react';
import { fadeInUp, scaleIn, springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Slide 15: The Meta Layer
 * Recursive reveal - the case study uses the same principles it documents.
 */
export function Meta() {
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
        <span style={{ color: theme.colors.coral }} className="glow-coral">
          Meta
        </span>{' '}
        Layer
      </motion.h1>

      {/* Mind-bending reveal */}
      <motion.div
        variants={scaleIn}
        initial="hidden"
        animate="visible"
        className="mb-12 max-w-3xl rounded-xl p-8 text-center"
        style={{
          backgroundColor: theme.colors.surface,
          border: `1px solid ${theme.colors.coral}40`,
          boxShadow: theme.glow.coral,
        }}
      >
        <p
          className="font-display text-2xl leading-relaxed"
          style={{ color: theme.colors.textPrimary }}
        >
          This case study was created using the{' '}
          <span style={{ color: theme.colors.coral }}>same principles</span> it documents
        </p>
      </motion.div>

      {/* Recursive Loop Diagram */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ ...springs.smooth, delay: 0.5 }}
        className="relative mb-12"
      >
        <svg aria-hidden="true" width="500" height="200" viewBox="0 0 500 200">
          {/* Outer frame */}
          <motion.rect
            x="20"
            y="20"
            width="460"
            height="160"
            rx="12"
            fill="none"
            stroke={theme.colors.gridLine}
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          />

          {/* Middle frame */}
          <motion.rect
            x="60"
            y="50"
            width="380"
            height="100"
            rx="8"
            fill="none"
            stroke={theme.colors.coral}
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          />

          {/* Inner frame */}
          <motion.rect
            x="100"
            y="70"
            width="300"
            height="60"
            rx="6"
            fill={`${theme.colors.coral}15`}
            stroke={theme.colors.electricPurple}
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          />

          {/* Text labels */}
          <motion.text
            x="250"
            y="105"
            textAnchor="middle"
            fill={theme.colors.electricPurple}
            fontSize="14"
            fontFamily="monospace"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            This presentation
          </motion.text>

          <motion.text
            x="250"
            y="145"
            textAnchor="middle"
            fill={theme.colors.coral}
            fontSize="12"
            fontFamily="monospace"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.7 }}
          >
            Case study docs
          </motion.text>

          <motion.text
            x="250"
            y="175"
            textAnchor="middle"
            fill={theme.colors.textMuted}
            fontSize="11"
            fontFamily="monospace"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.9 }}
          >
            Context engineering principles
          </motion.text>

          {/* Feedback arrows */}
          <motion.path
            d="M470 100 Q 490 100, 490 50 Q 490 10, 250 10 Q 10 10, 10 100 Q 10 190, 250 190 Q 480 190, 480 150"
            fill="none"
            stroke={theme.colors.neonCyan}
            strokeWidth="2"
            strokeDasharray="6 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 2 }}
          />

          {/* Arrow head */}
          <motion.polygon
            points="475,145 485,155 480,145"
            fill={theme.colors.neonCyan}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.5 }}
          />
        </svg>
      </motion.div>

      {/* Key Insight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...springs.smooth, delay: 2.5 }}
        className="max-w-2xl text-center"
      >
        <p className="font-body text-xl leading-relaxed" style={{ color: theme.colors.textMuted }}>
          Documentation isn't just for humans
        </p>
        <p
          className="mt-2 font-display text-2xl font-semibold"
          style={{ color: theme.colors.neonCyan }}
        >
          It feeds back to agents
        </p>
      </motion.div>
    </div>
  );
}
