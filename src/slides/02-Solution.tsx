import { Brain, ClipboardCheck, RefreshDouble, Rocket } from 'iconoir-react';
import { motion } from 'motion/react';
import type { ComponentType } from 'react';
import { useEffect, useState } from 'react';
import { springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

type IconComponent = ComponentType<{
  width?: number;
  height?: number;
  color?: string;
  strokeWidth?: number;
}>;

/**
 * Solution reveal slide - dramatic entrance for "CONTEXT ENGINEERING".
 * Now with pillars and visual impact for 4K presentation.
 */
export function SolutionSlide() {
  const [showTitle, setShowTitle] = useState(false);
  const [showPillars, setShowPillars] = useState(false);

  useEffect(() => {
    const titleTimer = setTimeout(() => setShowTitle(true), 500);
    const pillarTimer = setTimeout(() => setShowPillars(true), 2000);

    return () => {
      clearTimeout(titleTimer);
      clearTimeout(pillarTimer);
    };
  }, []);

  const title = 'CONTEXT ENGINEERING';

  const pillars: { Icon: IconComponent; title: string; desc: string; color: string }[] = [
    {
      Icon: Brain,
      title: 'Brainstorm',
      desc: 'Extended thinking for deep architecture',
      color: theme.colors.electricPurple,
    },
    {
      Icon: ClipboardCheck,
      title: 'Structure',
      desc: 'Plans, specs, decision trees',
      color: theme.colors.neonCyan,
    },
    {
      Icon: RefreshDouble,
      title: 'Iterate',
      desc: 'Clarify before committing',
      color: theme.colors.coral,
    },
    {
      Icon: Rocket,
      title: 'Execute',
      desc: 'Zero-rework implementation',
      color: theme.colors.successGreen,
    },
  ];

  return (
    <div className="flex h-full w-full flex-col items-center justify-center px-12">
      {/* Background glow effect - larger for 4K */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: showTitle ? 1 : 0 }}
        transition={{ duration: 1.5 }}
      >
        <div
          className="absolute left-1/2 top-1/3 h-[800px] w-[1200px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[150px]"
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
        className="mb-6 font-display text-3xl font-medium lg:text-4xl"
        style={{ color: theme.colors.textMuted }}
      >
        The Solution
      </motion.p>

      {/* Main title with typewriter effect - larger for 4K */}
      <div className="relative mb-8">
        <h1 className="font-display text-7xl font-bold tracking-wider lg:text-8xl whitespace-nowrap">
          {title.split('').map((char, index) => (
            <motion.span
              key={`char-${index}`}
              initial={{ opacity: 0, y: 30 }}
              animate={showTitle ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.08,
                delay: index * 0.04,
                ease: 'easeOut',
              }}
              className="gradient-text inline-block"
              style={{
                textShadow: showTitle
                  ? `0 0 60px ${theme.colors.neonCyan}60, 0 0 120px ${theme.colors.electricPurple}40`
                  : 'none',
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </h1>

        {/* Cursor */}
        <motion.span
          className="absolute -right-6 top-0 inline-block h-full w-1.5 lg:w-2"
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
        transition={{ ...springs.smooth, delay: 1.2 }}
        className="mb-10 h-1 w-96 origin-center lg:w-[500px]"
        style={{
          background: `linear-gradient(90deg, transparent, ${theme.colors.neonCyan}, ${theme.colors.electricPurple}, transparent)`,
        }}
      />

      {/* Definition - larger */}
      <motion.p
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        animate={showTitle ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
        transition={{ ...springs.smooth, delay: 1.5 }}
        className="max-w-5xl text-center font-body text-2xl leading-relaxed lg:text-3xl mb-16"
        style={{ color: theme.colors.textPrimary }}
      >
        The art of <span style={{ color: theme.colors.neonCyan }}>structuring information</span> to
        maximize AI agent effectiveness <span style={{ color: theme.colors.textMuted }}>—</span>{' '}
        turning hours of work into minutes of{' '}
        <span style={{ color: theme.colors.successGreen }}>zero-rework implementation</span>.
      </motion.p>

      {/* The Four Pillars */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={showPillars ? 'visible' : 'hidden'}
        className="grid grid-cols-4 gap-8 w-full max-w-6xl"
      >
        {pillars.map((pillar, index) => (
          <motion.div
            key={pillar.title}
            variants={staggerItem}
            className="flex flex-col items-center text-center p-6 rounded-2xl card-hover cursor-pointer"
            style={{
              backgroundColor: `${pillar.color}08`,
              border: `1px solid ${pillar.color}30`,
            }}
            whileHover={{
              borderColor: pillar.color,
              boxShadow: `0 0 25px ${pillar.color}40`,
            }}
            transition={springs.snappy}
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={showPillars ? { scale: 1, rotate: 0 } : {}}
              transition={{ ...springs.bouncy, delay: 0.3 + index * 0.15 }}
              className="mb-4 flex items-center justify-center"
            >
              <pillar.Icon width={56} height={56} color={pillar.color} strokeWidth={2.5} />
            </motion.div>
            <h3
              className="font-display text-2xl font-bold mb-2 lg:text-3xl"
              style={{ color: pillar.color }}
            >
              {pillar.title}
            </h3>
            <p className="text-lg text-text-muted lg:text-xl">{pillar.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Connecting line under pillars */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={showPillars ? { scaleX: 1 } : {}}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-8 h-0.5 w-full max-w-5xl origin-left"
        style={{
          background: `linear-gradient(90deg, ${theme.colors.electricPurple}, ${theme.colors.neonCyan}, ${theme.colors.coral}, ${theme.colors.successGreen})`,
        }}
      />

      {/* Bottom tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={showPillars ? { opacity: 1 } : {}}
        transition={{ delay: 1.5 }}
        className="mt-6 font-mono text-lg text-text-muted lg:text-xl"
      >
        From chaos → clarity → code
      </motion.p>
    </div>
  );
}
