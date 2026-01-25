import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Solution reveal slide - dramatic entrance for "CONTEXT ENGINEERING".
 * Features typewriter effect and gradient glow.
 */
export function SolutionSlide() {
  const [showTitle, setShowTitle] = useState(false);
  const [showDefinition, setShowDefinition] = useState(false);

  useEffect(() => {
    const titleTimer = setTimeout(() => setShowTitle(true), 500);
    const defTimer = setTimeout(() => setShowDefinition(true), 2500);

    return () => {
      clearTimeout(titleTimer);
      clearTimeout(defTimer);
    };
  }, []);

  const title = 'CONTEXT ENGINEERING';

  return (
    <div className="flex h-full w-full flex-col items-center justify-center px-8">
      {/* Background glow effect */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: showTitle ? 1 : 0 }}
        transition={{ duration: 1 }}
      >
        <div
          className="absolute left-1/2 top-1/2 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[100px]"
          style={{
            background: `radial-gradient(ellipse, ${theme.colors.electricPurple}, ${theme.colors.neonCyan}, transparent)`,
          }}
        />
      </motion.div>

      {/* Pre-title */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={springs.smooth}
        className="mb-8 font-display text-3xl font-medium"
        style={{ color: theme.colors.textMuted }}
      >
        The Solution
      </motion.p>

      {/* Main title with typewriter effect */}
      <div className="relative">
        <h1 className="font-display text-6xl font-bold tracking-wider md:text-7xl lg:text-8xl">
          {title.split('').map((char, index) => (
            <motion.span
              key={`char-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={showTitle ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.1,
                delay: index * 0.05,
                ease: 'easeOut',
              }}
              className="gradient-text inline-block"
              style={{
                textShadow: showTitle
                  ? `0 0 40px ${theme.colors.neonCyan}60, 0 0 80px ${theme.colors.electricPurple}40`
                  : 'none',
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </h1>

        {/* Cursor */}
        <motion.span
          className="absolute -right-4 top-0 inline-block h-full w-1"
          style={{ backgroundColor: theme.colors.neonCyan }}
          animate={showTitle ? { opacity: [1, 0] } : { opacity: 1 }}
          transition={{
            duration: 0.5,
            repeat: showTitle ? Number.POSITIVE_INFINITY : 0,
            repeatType: 'reverse',
          }}
        />
      </div>

      {/* Accent line */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={showTitle ? { scaleX: 1, opacity: 1 } : {}}
        transition={{ ...springs.smooth, delay: 1.5 }}
        className="my-10 h-0.5 w-64 origin-center"
        style={{
          background: `linear-gradient(90deg, transparent, ${theme.colors.neonCyan}, ${theme.colors.electricPurple}, transparent)`,
        }}
      />

      {/* Definition */}
      <motion.p
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        animate={showDefinition ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
        transition={springs.smooth}
        className="max-w-3xl text-center font-body text-xl leading-relaxed md:text-2xl"
        style={{ color: theme.colors.textPrimary }}
      >
        The art of <span style={{ color: theme.colors.neonCyan }}>structuring information</span> to
        maximize AI agent effectiveness <span style={{ color: theme.colors.textMuted }}>—</span>{' '}
        turning hours of work into minutes of{' '}
        <span style={{ color: theme.colors.successGreen }}>zero-rework implementation</span>.
      </motion.p>
    </div>
  );
}
