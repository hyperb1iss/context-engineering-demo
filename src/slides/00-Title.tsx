import { motion } from 'motion/react';
import { fadeInUp, springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Hero slide - introduces the presentation with dramatic flair.
 * Features gradient text, subtle glow, and particle-like accents.
 */
export function TitleSlide() {
  return (
    <div className="slide-content items-center justify-center">
      {/* Background glow orbs */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ zIndex: theme.layers.background }}
      >
        {/* Purple orb - top right */}
        <motion.div
          className="absolute -right-48 -top-48 h-[600px] w-[600px] rounded-full opacity-30 blur-3xl"
          style={{ backgroundColor: theme.colors.electricPurple }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.35, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'easeInOut',
          }}
        />
        {/* Cyan orb - bottom left */}
        <motion.div
          className="absolute -bottom-48 -left-48 h-[600px] w-[600px] rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: theme.colors.neonCyan }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'easeInOut',
          }}
        />
        {/* Coral accent orb - center */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full opacity-10 blur-3xl"
          style={{ backgroundColor: theme.colors.coral }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.05, 0.15, 0.05],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Main content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center max-w-[90vw]"
      >
        {/* Eyebrow text */}
        <motion.div
          variants={staggerItem}
          className="mb-6 font-mono text-lg tracking-[0.3em] uppercase"
          style={{ color: theme.colors.textMuted }}
        >
          A Case Study in AI-Assisted Development
        </motion.div>

        {/* Main title with gradient */}
        <motion.h1
          variants={staggerItem}
          className="gradient-text font-display font-bold tracking-tight leading-[0.9]"
          style={{ fontSize: 'clamp(4rem, 12vw, 12rem)' }}
        >
          Context Engineering
        </motion.h1>

        {/* Animated accent line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ ...springs.smooth, delay: 0.5 }}
          className="my-10 h-1 w-64 origin-center"
          style={{
            background: `linear-gradient(90deg, transparent, ${theme.colors.neonCyan}, ${theme.colors.electricPurple}, transparent)`,
          }}
        />

        {/* Subtitle */}
        <motion.p
          variants={staggerItem}
          className="max-w-4xl font-body text-3xl font-light leading-relaxed lg:text-4xl"
          style={{ color: theme.colors.textPrimary }}
        >
          Orchestrating AI Agents for{' '}
          <span className="text-glow-cyan font-semibold" style={{ color: theme.colors.neonCyan }}>
            Maximum Impact
          </span>
        </motion.p>

        {/* Project tagline */}
        <motion.div
          variants={staggerItem}
          className="mt-8 px-6 py-3 rounded-full border"
          style={{
            borderColor: theme.colors.gridLine,
            backgroundColor: `${theme.colors.surface}80`,
          }}
        >
          <span className="font-mono text-lg">
            <span style={{ color: theme.colors.electricPurple }}>Haven</span>
            <span className="text-text-muted mx-3">→</span>
            <span style={{ color: theme.colors.textMuted }}>Built in</span>
            <span className="text-success-green font-bold mx-2">6 hours</span>
            <span style={{ color: theme.colors.textMuted }}>with</span>
            <span style={{ color: theme.colors.neonCyan }} className="ml-2">Claude Code</span>
          </span>
        </motion.div>

        {/* Author & date */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.8 }}
          className="mt-16 flex items-center gap-4 font-mono text-lg"
          style={{ color: theme.colors.textMuted }}
        >
          <span style={{ color: theme.colors.coral }}>Bliss</span>
          <span style={{ color: theme.colors.gridLine }}>|</span>
          <span>January 2026</span>
        </motion.div>
      </motion.div>

      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute rounded-full"
            style={{
              backgroundColor: [theme.colors.neonCyan, theme.colors.electricPurple, theme.colors.coral][i % 3],
              left: `${10 + (i * 7) % 80}%`,
              top: `${15 + (i * 11) % 70}%`,
              width: `${4 + (i % 3) * 2}px`,
              height: `${4 + (i % 3) * 2}px`,
            }}
            animate={{
              y: [0, -30 - i * 5, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.2,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </div>
  );
}
