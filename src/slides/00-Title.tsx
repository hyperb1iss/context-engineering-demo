import { motion } from 'motion/react';
import { Starfield } from '@/components/Starfield';
import { drawFromCenter, fadeInUp, glowBloom, snapIn, springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

// Snappier eyebrow variant
const snappyItem = {
  hidden: { opacity: 0, y: 20, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: springs.snappy,
  },
};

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
        {/* CRT scan sweep on slide enter */}
        <div className="scan-sweep" />

        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(600px 420px at 18% 18%, ${theme.colors.neonCyan}12, transparent 60%), radial-gradient(520px 380px at 78% 26%, ${theme.colors.electricPurple}14, transparent 55%), radial-gradient(420px 360px at 55% 78%, ${theme.colors.coral}10, transparent 60%)`,
            backgroundSize: '200% 200%',
          }}
          animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }}
          transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        />

        <Starfield count={40} className="opacity-80" />
        <Starfield count={20} className="opacity-60" palette={[theme.colors.neonCyan, theme.colors.coral]} />

        <motion.div
          className="absolute left-0 top-0 h-40 w-full opacity-25"
          style={{
            background: `linear-gradient(180deg, transparent, ${theme.colors.neonCyan}25, transparent)`,
          }}
          animate={{ y: ['-40%', '130%'] }}
          transition={{ duration: 16, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        />

        {/* Reduced orbs - purple orb syncs with title landing (~0.4s delay) */}
        <motion.div
          className="absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: theme.colors.electricPurple }}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.24, 0.12] }}
          transition={{ delay: 0.4, duration: 10, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-48 -left-48 h-[520px] w-[520px] rounded-full opacity-18 blur-3xl"
          style={{ backgroundColor: theme.colors.neonCyan }}
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        />
      </div>

      {/* Main content */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center max-w-[90vw]"
      >
        {/* Eyebrow text - snappier spring */}
        <motion.div
          variants={snappyItem}
          className="mb-6 font-mono text-lg tracking-[0.3em] uppercase"
          style={{ color: theme.colors.textMuted }}
        >
          A Case Study in AI-Assisted Development
        </motion.div>

        {/* Main title with gradient - SNAP entrance */}
        <motion.h1
          variants={snapIn}
          className="gradient-text font-display font-bold tracking-tight leading-[0.9]"
          style={{ fontSize: 'clamp(4rem, 12vw, 12rem)' }}
        >
          Context Engineering
        </motion.h1>

        {/* Animated accent line - draws from center with glow bloom */}
        <motion.div className="relative my-10">
          <motion.div
            variants={drawFromCenter}
            initial="hidden"
            animate="visible"
            className="h-1 w-64 origin-center"
            style={{
              background: `linear-gradient(90deg, transparent, ${theme.colors.neonCyan}, ${theme.colors.electricPurple}, transparent)`,
            }}
          />
          {/* Glow bloom after line lands */}
          <motion.div
            variants={glowBloom(theme.colors.neonCyan, 0.6)}
            initial="hidden"
            animate="visible"
            className="absolute inset-0 h-1 w-64"
          />
        </motion.div>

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
          className="mt-8 px-6 py-3 rounded-full border card-hover"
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

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050508] opacity-60" />
      </div>
    </div>
  );
}
