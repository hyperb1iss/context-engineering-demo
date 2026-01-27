import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Starfield } from '@/components/Starfield';
import { drawFromCenter, glowBloom, snapIn, springs, staggerContainer } from '@/lib/animations';
import { theme } from '@/lib/theme';

const SPARKLE_CHARS = ['✦', '✧', '⟡', '◇', '✶', '✴'] as const;
const SPARKLE_COLORS = [
  theme.colors.neonCyan,
  theme.colors.coral,
  theme.colors.electricPurple,
] as const;

function useRandomSparkles(count: number, interval: number) {
  const [sparkles, setSparkles] = useState<
    Array<{ id: number; x: number; y: number; char: string; color: string }>
  >([]);

  useEffect(() => {
    let id = 0;
    const spawn = () => {
      const newSparkle = {
        id: id++,
        x: Math.random() * 90 + 5,
        y: Math.random() * 85 + 5,
        char: SPARKLE_CHARS[Math.floor(Math.random() * SPARKLE_CHARS.length)] as string,
        color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)] as string,
      };
      setSparkles(prev => [...prev.slice(-count + 1), newSparkle]);
    };

    // Initial burst
    for (let i = 0; i < count; i++) {
      setTimeout(() => spawn(), i * 200);
    }

    const timer = setInterval(spawn, interval);
    return () => clearInterval(timer);
  }, [count, interval]);

  return sparkles;
}

/**
 * Hero slide - introduces the presentation with dramatic flair.
 * SilkCircuit aesthetic: electric precision meets organic glow.
 */
export function TitleSlide() {
  const sparkles = useRandomSparkles(8, 800);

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
            backgroundImage: `radial-gradient(800px 600px at 15% 20%, ${theme.colors.neonCyan}40, transparent 55%), radial-gradient(700px 500px at 80% 25%, ${theme.colors.electricPurple}45, transparent 50%), radial-gradient(600px 500px at 50% 80%, ${theme.colors.coral}35, transparent 55%)`,
            backgroundSize: '200% 200%',
          }}
          animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }}
          transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        />

        <Starfield count={50} className="opacity-90" />
        <Starfield
          count={25}
          className="opacity-70"
          palette={[theme.colors.neonCyan, theme.colors.coral]}
        />

        {/* Slow ambient scan */}
        <motion.div
          className="absolute left-0 top-0 h-48 w-full opacity-40"
          style={{
            background: `linear-gradient(180deg, transparent, ${theme.colors.neonCyan}50, transparent)`,
          }}
          animate={{ y: ['-40%', '130%'] }}
          transition={{ duration: 16, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        />

        {/* Orbs - purple syncs with title snap */}
        <motion.div
          className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full blur-[100px]"
          style={{ backgroundColor: theme.colors.electricPurple }}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{
            delay: 0.4,
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 h-[600px] w-[600px] rounded-full blur-[120px]"
          style={{ backgroundColor: theme.colors.neonCyan }}
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        />

        {/* Floating sparkles ✨ - continuously spawning at random positions */}
        <AnimatePresence>
          {sparkles.map(spark => (
            <motion.div
              key={spark.id}
              className="absolute text-xl pointer-events-none"
              style={{
                left: `${spark.x}%`,
                top: `${spark.y}%`,
                color: spark.color,
                textShadow: `0 0 10px ${spark.color}`,
              }}
              initial={{ opacity: 0, scale: 0, y: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0.3, 1.3, 0.3], y: -40, rotate: 360 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 3, ease: 'easeOut' }}
            >
              {spark.char}
            </motion.div>
          ))}
        </AnimatePresence>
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
          className="gradient-text font-display font-black tracking-tight leading-[1.05]"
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
