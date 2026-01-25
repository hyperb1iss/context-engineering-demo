import { motion } from 'motion/react';
import { fadeInUp, springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Hero slide - introduces the presentation with dramatic flair.
 * Features gradient text, subtle glow, and particle-like accents.
 */
export function TitleSlide() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center px-8">
      {/* Background glow orbs */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ zIndex: theme.layers.background }}
      >
        {/* Purple orb - top right */}
        <motion.div
          className="absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-30 blur-3xl"
          style={{ backgroundColor: theme.colors.electricPurple }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'easeInOut',
          }}
        />
        {/* Cyan orb - bottom left */}
        <motion.div
          className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: theme.colors.neonCyan }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 10,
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
        className="relative z-10 flex flex-col items-center text-center"
      >
        {/* Main title with gradient */}
        <motion.h1
          variants={staggerItem}
          className="gradient-text font-display text-7xl font-bold tracking-tight md:text-8xl lg:text-9xl"
        >
          Context Engineering
        </motion.h1>

        {/* Animated accent line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ ...springs.smooth, delay: 0.5 }}
          className="my-8 h-0.5 w-48 origin-center"
          style={{
            background: `linear-gradient(90deg, transparent, ${theme.colors.neonCyan}, ${theme.colors.electricPurple}, transparent)`,
          }}
        />

        {/* Subtitle */}
        <motion.p
          variants={staggerItem}
          className="max-w-2xl font-body text-2xl font-light leading-relaxed md:text-3xl"
          style={{ color: theme.colors.textPrimary }}
        >
          Orchestrating AI Agents for{' '}
          <span className="text-glow-cyan" style={{ color: theme.colors.neonCyan }}>
            Maximum Impact
          </span>
        </motion.p>

        {/* Author & date */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.8 }}
          className="mt-16 flex items-center gap-3 font-mono text-base"
          style={{ color: theme.colors.textMuted }}
        >
          <span style={{ color: theme.colors.coral }}>Bliss</span>
          <span style={{ color: theme.colors.gridLine }}>|</span>
          <span>January 2026</span>
        </motion.div>
      </motion.div>

      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute h-1 w-1 rounded-full"
            style={{
              backgroundColor: i % 2 === 0 ? theme.colors.neonCyan : theme.colors.electricPurple,
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.3,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </div>
  );
}
