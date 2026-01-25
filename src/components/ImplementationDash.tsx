import { motion, type Variants } from 'motion/react';
import { useEffect, useState } from 'react';
import { checkmarkPop, springs } from '@/lib/animations';
import { theme } from '@/lib/theme';
import { StatCounter } from './StatCounter';

interface ImplementationDashProps {
  isActive: boolean;
}

interface ComponentData {
  name: string;
  lines: number;
  maxLines: number;
}

const components: ComponentData[] = [
  { name: 'haven-core', lines: 890, maxLines: 1500 },
  { name: 'haven-hass', lines: 1240, maxLines: 1500 },
  { name: 'haven-mcp', lines: 780, maxLines: 1500 },
  { name: 'apps/server', lines: 2100, maxLines: 2500 },
  { name: 'apps/web', lines: 4200, maxLines: 5000 },
  { name: 'mcp-servers', lines: 1850, maxLines: 2500 },
];

const gitCommits = ['3cabac9', 'bbb90e2', '8cf5ef9', '54f1216', 'c118846'];

// Animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const progressBarVariants: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: (progress: number) => ({
    scaleX: progress,
    opacity: 1,
    transition: {
      scaleX: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] },
      opacity: { duration: 0.3 },
    },
  }),
};

const rowVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: springs.smooth,
  },
};

const commitVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: springs.bouncy,
  },
};

const lineDrawVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.8, ease: 'easeInOut' },
  },
};

// Intense green glow for ZERO REWORK
const zeroGlowVariants: Variants = {
  idle: {
    textShadow: `0 0 20px ${theme.colors.successGreen}80`,
    scale: 1,
  },
  pulse: {
    textShadow: [
      `0 0 20px ${theme.colors.successGreen}80`,
      `0 0 60px ${theme.colors.successGreen}, 0 0 100px ${theme.colors.successGreen}80`,
      `0 0 20px ${theme.colors.successGreen}80`,
    ],
    scale: [1, 1.05, 1],
    transition: {
      duration: 1.5,
      repeat: Number.POSITIVE_INFINITY,
      ease: 'easeInOut',
    },
  },
};

// Shake effect for emphasis
const shakeVariants: Variants = {
  idle: { x: 0, rotate: 0 },
  shake: {
    x: [0, -4, 4, -4, 4, 0],
    rotate: [0, -1, 1, -1, 1, 0],
    transition: {
      duration: 0.5,
      delay: 1.5,
    },
  },
};

/**
 * Implementation Dashboard - THE PEAK moment (slide 11)
 * Shows the triumphant results of the implementation with
 * satisfying animations and glowing stats.
 */
export function ImplementationDash({ isActive }: ImplementationDashProps) {
  const [animationPhase, setAnimationPhase] = useState<'idle' | 'stats' | 'bars' | 'commits'>(
    'idle'
  );

  useEffect(() => {
    if (!isActive) {
      setAnimationPhase('idle');
      return;
    }

    // Stagger the animation phases
    setAnimationPhase('stats');

    const barsTimer = setTimeout(() => setAnimationPhase('bars'), 800);
    const commitsTimer = setTimeout(() => setAnimationPhase('commits'), 2200);

    return () => {
      clearTimeout(barsTimer);
      clearTimeout(commitsTimer);
    };
  }, [isActive]);

  const showBars = animationPhase === 'bars' || animationPhase === 'commits';
  const showCommits = animationPhase === 'commits';

  return (
    <div className="flex h-full flex-col gap-8">
      {/* Stats Row */}
      <motion.div
        className="flex justify-center gap-16"
        variants={containerVariants}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
      >
        {/* 35K+ LINES */}
        <motion.div variants={rowVariants} custom={0} className="flex flex-col items-center">
          <StatCounter value="35K+" label="LINES" color="cyan" />
        </motion.div>

        {/* 166 FILES */}
        <motion.div
          variants={rowVariants}
          custom={1}
          className="flex flex-col items-center"
          style={{ transitionDelay: '200ms' }}
        >
          <StatCounter value={166} label="FILES" color="purple" />
        </motion.div>

        {/* ZERO REWORK - The emotional highlight */}
        <motion.div
          variants={rowVariants}
          custom={2}
          className="flex flex-col items-center"
          style={{ transitionDelay: '400ms' }}
        >
          <motion.div variants={shakeVariants} initial="idle" animate={isActive ? 'shake' : 'idle'}>
            <motion.div
              className="stat-value text-success-green"
              variants={zeroGlowVariants}
              initial="idle"
              animate={isActive ? 'pulse' : 'idle'}
            >
              ZERO
            </motion.div>
          </motion.div>
          <motion.div
            className="stat-label mt-2"
            initial={{ opacity: 0 }}
            animate={isActive ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.9, duration: 0.4 }}
          >
            REWORK
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Components Built Section */}
      <div className="flex-1">
        <motion.div
          className="mb-4 flex items-center gap-4"
          initial={{ opacity: 0, x: -20 }}
          animate={showBars ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={springs.smooth}
        >
          <span className="font-mono text-sm font-medium uppercase tracking-wider text-neon-cyan">
            Components Built
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-neon-cyan/50 to-transparent" />
        </motion.div>

        <motion.div
          className="space-y-3"
          variants={containerVariants}
          initial="hidden"
          animate={showBars ? 'visible' : 'hidden'}
        >
          {components.map((component, index) => {
            const progress = component.lines / component.maxLines;

            return (
              <motion.div
                key={component.name}
                className="flex items-center gap-4"
                variants={rowVariants}
                custom={index}
              >
                {/* Component name */}
                <span className="w-32 font-mono text-sm text-text-primary">{component.name}</span>

                {/* Progress bar */}
                <div className="progress-bar flex-1">
                  <motion.div
                    className="progress-fill"
                    variants={progressBarVariants}
                    custom={progress}
                    style={{ transformOrigin: 'left' }}
                  />
                </div>

                {/* Line count */}
                <span className="w-20 text-right font-mono text-sm text-text-muted">
                  {component.lines} lines
                </span>

                {/* Checkmark */}
                <motion.span
                  className="text-success-green"
                  variants={checkmarkPop}
                  style={{
                    transitionDelay: `${1.2 + index * 0.1}s`,
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <motion.path
                      d="M4 10L8 14L16 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={showBars ? { pathLength: 1 } : { pathLength: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: 1.2 + index * 0.15,
                        ease: 'easeOut',
                      }}
                    />
                  </svg>
                </motion.span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Git Commits Section */}
      <div>
        <motion.div
          className="mb-4 flex items-center gap-4"
          initial={{ opacity: 0, x: -20 }}
          animate={showCommits ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={springs.smooth}
        >
          <span className="font-mono text-sm font-medium uppercase tracking-wider text-coral">
            Git Commits
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-coral/50 to-transparent" />
        </motion.div>

        <motion.div
          className="flex items-center justify-center gap-2"
          variants={containerVariants}
          initial="hidden"
          animate={showCommits ? 'visible' : 'hidden'}
        >
          {gitCommits.map((commit, index) => (
            <div key={commit} className="flex items-center">
              {/* Commit hash */}
              <motion.div
                className="rounded bg-surface-elevated px-3 py-2 font-mono text-sm text-coral"
                variants={commitVariants}
                custom={index}
                whileHover={{
                  scale: 1.05,
                  boxShadow: theme.glow.coral,
                }}
              >
                {commit}
              </motion.div>

              {/* Connecting arrow (except last) */}
              {index < gitCommits.length - 1 && (
                <svg
                  width="32"
                  height="12"
                  viewBox="0 0 32 12"
                  className="mx-1 text-grid-line"
                  aria-hidden="true"
                >
                  <motion.line
                    x1="0"
                    y1="6"
                    x2="24"
                    y2="6"
                    stroke="currentColor"
                    strokeWidth="2"
                    variants={lineDrawVariants}
                    custom={index}
                  />
                  <motion.path
                    d="M20 2L28 6L20 10"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ opacity: 0 }}
                    animate={showCommits ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  />
                </svg>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
