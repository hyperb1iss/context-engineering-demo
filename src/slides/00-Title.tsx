import { motion } from 'motion/react';
import { Starfield } from '@/components/Starfield';
import { drawFromCenter, glowBloom, snapIn, springs, staggerContainer } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Hero slide - introduces the presentation with dramatic flair.
 * SilkCircuit aesthetic: electric precision meets organic glow.
 */
export function TitleSlide() {
  return (
    <div className="slide-content items-center justify-center">
      {/* Background atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ zIndex: theme.layers.background }}
      >
        {/* CRT scan sweep on slide enter */}
        <div className="scan-sweep" />

        {/* Animated gradient mesh */}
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

        {/* Slow ambient scan */}
        <motion.div
          className="absolute left-0 top-0 h-40 w-full opacity-25"
          style={{
            background: `linear-gradient(180deg, transparent, ${theme.colors.neonCyan}25, transparent)`,
          }}
          animate={{ y: ['-40%', '130%'] }}
          transition={{ duration: 16, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        />

        {/* Orbs - purple syncs with title snap */}
        <motion.div
          className="absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full blur-3xl"
          style={{ backgroundColor: theme.colors.electricPurple }}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.24, 0.12] }}
          transition={{ delay: 0.4, duration: 10, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-48 -left-48 h-[520px] w-[520px] rounded-full blur-3xl"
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
        {/* Eyebrow text */}
        <motion.div
          initial={{ opacity: 0, y: 15, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ ...springs.snappy, delay: 0.1 }}
          className="mb-5 font-mono text-xl tracking-[0.35em] uppercase"
          style={{ color: theme.colors.textMuted }}
        >
          A Case Study in AI-Assisted Development
        </motion.div>

        {/* Main title - SNAP entrance */}
        <motion.h1
          variants={snapIn}
          className="gradient-text font-display font-black tracking-tight leading-[0.88]"
          style={{ fontSize: 'clamp(5rem, 14vw, 14rem)' }}
        >
          Context
          <br />
          Engineering
        </motion.h1>

        {/* Animated accent line - draws from center with glow bloom */}
        <motion.div className="relative my-8">
          <motion.div
            variants={drawFromCenter}
            initial="hidden"
            animate="visible"
            className="h-1.5 w-80 origin-center rounded-full"
            style={{
              background: `linear-gradient(90deg, transparent, ${theme.colors.neonCyan}, ${theme.colors.electricPurple}, transparent)`,
            }}
          />
          <motion.div
            variants={glowBloom(theme.colors.neonCyan, 0.6)}
            initial="hidden"
            animate="visible"
            className="absolute inset-0 h-1.5 w-80 rounded-full"
          />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springs.smooth, delay: 0.5 }}
          className="font-body text-4xl font-light lg:text-5xl whitespace-nowrap"
          style={{ color: theme.colors.textPrimary }}
        >
          Orchestrating AI Agents for{' '}
          <motion.span
            className="font-display font-bold inline-block"
            style={{
              background: `linear-gradient(135deg, ${theme.colors.neonCyan}, ${theme.colors.successGreen})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: `drop-shadow(0 0 20px ${theme.colors.neonCyan}50)`,
            }}
            animate={{
              filter: [
                `drop-shadow(0 0 20px ${theme.colors.neonCyan}50)`,
                `drop-shadow(0 0 30px ${theme.colors.neonCyan}70)`,
                `drop-shadow(0 0 20px ${theme.colors.neonCyan}50)`,
              ],
            }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
          >
            Maximum Impact
          </motion.span>
        </motion.p>

        {/* ═══════════════════════════════════════════════════════════════
            AUTHOR SIGNATURE - The Magic Footer
            ═══════════════════════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-20 flex items-center gap-6"
        >
          {/* Name with glowing underline */}
          <motion.div className="relative">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...springs.smooth, delay: 1.1 }}
              className="font-display text-3xl font-semibold tracking-wide"
              style={{
                color: theme.colors.coral,
                textShadow: `0 0 20px ${theme.colors.coral}60, 0 0 40px ${theme.colors.coral}30`,
              }}
            >
              Stefanie Jane
            </motion.span>
            {/* Animated underline glow */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 1.3, duration: 0.6, ease: 'easeOut' }}
              className="absolute -bottom-1 left-0 h-0.5 w-full origin-left rounded-full"
              style={{
                background: `linear-gradient(90deg, ${theme.colors.coral}, ${theme.colors.electricPurple}80)`,
                boxShadow: `0 0 10px ${theme.colors.coral}80`,
              }}
            />
          </motion.div>

          {/* Animated circuit separator */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, type: 'spring', stiffness: 400 }}
            className="flex items-center gap-1"
          >
            <motion.div
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: theme.colors.electricPurple }}
              animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            />
            <motion.div
              className="h-px w-8"
              style={{ backgroundColor: theme.colors.gridLine }}
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 0.3 }}
            />
            <motion.div
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: theme.colors.neonCyan }}
              animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
            />
          </motion.div>

          {/* Date with terminal styling */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...springs.smooth, delay: 1.2 }}
            className="flex items-center gap-2"
          >
            <motion.span
              className="font-mono text-xl tracking-wider"
              style={{ color: theme.colors.textMuted }}
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
            >
              January 2026
            </motion.span>
            {/* Blinking cursor */}
            <motion.span
              className="inline-block h-5 w-0.5 rounded-full"
              style={{ backgroundColor: theme.colors.neonCyan }}
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050508] opacity-60" />
      </div>
    </div>
  );
}
