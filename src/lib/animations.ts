import type { Variants } from 'motion/react';

/**
 * Spring presets - physics-based, no durations
 */
export const springs = {
  snappy: { type: 'spring', stiffness: 400, damping: 30 },
  smooth: { type: 'spring', stiffness: 200, damping: 25 },
  bouncy: { type: 'spring', stiffness: 300, damping: 20 },
  gentle: { type: 'spring', stiffness: 100, damping: 20 },
} as const;

/**
 * Slide transition variants
 */
export const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
    filter: 'blur(10px)',
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: 'blur(0px)',
  },
  exit: (direction: number) => ({
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0,
    filter: 'blur(10px)',
  }),
};

/**
 * Staggered reveal for lists
 */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: springs.smooth,
  },
};

/**
 * Counter animation for stats
 */
export const counterVariants: Variants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { ...springs.bouncy, delay: 0.3 },
  },
};

/**
 * Glow pulse for emphasis
 */
export const glowPulse: Variants = {
  idle: {
    boxShadow: '0 0 20px rgba(128, 255, 234, 0.2)',
  },
  pulse: {
    boxShadow: [
      '0 0 20px rgba(128, 255, 234, 0.2)',
      '0 0 40px rgba(128, 255, 234, 0.4)',
      '0 0 20px rgba(128, 255, 234, 0.2)',
    ],
    transition: { duration: 2, repeat: Number.POSITIVE_INFINITY },
  },
};

/**
 * Fade in up animation
 */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: springs.smooth,
  },
};

/**
 * Scale in animation
 */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: springs.bouncy,
  },
};

/**
 * Typewriter effect timing
 */
export const typewriter = {
  charDelay: 0.03,
  cursorBlink: 0.5,
};

/**
 * Progress bar fill animation
 */
export const progressFill: Variants = {
  hidden: { scaleX: 0 },
  visible: (progress: number) => ({
    scaleX: progress,
    transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

/**
 * Checkmark pop animation
 */
export const checkmarkPop: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { ...springs.bouncy, delay: 0.5 },
  },
};

/**
 * Line draw animation for SVG paths
 */
export const drawLine: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.5, ease: 'easeInOut' },
  },
};

/**
 * Snap scale entrance - lands with impact (for hero moments)
 */
export const snapIn: Variants = {
  hidden: { opacity: 0, scale: 1.08, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: springs.snappy,
  },
};

/**
 * Draw from center - for accent lines
 */
export const drawFromCenter: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { ...springs.smooth, delay: 0.3 },
  },
};

/**
 * Glow bloom - subtle glow that appears after element lands
 */
export const glowBloom = (color: string, delay = 0.4): Variants => ({
  hidden: { boxShadow: '0 0 0 rgba(0,0,0,0)' },
  visible: {
    boxShadow: `0 0 30px ${color}40, 0 0 60px ${color}20`,
    transition: { duration: 0.6, delay },
  },
});

/**
 * Hover lift - subtle raise on hover for interactive cards
 */
export const hoverLift = {
  y: -3,
  boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
  transition: springs.snappy,
};

/**
 * Tool call burst - for when tools spawn
 */
export const toolBurst: Variants = {
  hidden: { opacity: 0, scale: 0.9, x: -10 },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: springs.bouncy,
  },
};

/**
 * Stagger for rapid tool spawning (tighter timing)
 */
export const toolStaggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.1 },
  },
};

/**
 * Typing animation config
 */
export const typing = {
  charDelay: 0.025, // 25ms per character
  wordDelay: 0.08, // slight pause between words
  cursorBlinkRate: 800, // ms
};

/**
 * Scan line sweep (single pass on slide enter)
 */
export const scanSweep: Variants = {
  hidden: { y: '-100%', opacity: 0 },
  visible: {
    y: '200%',
    opacity: [0, 0.6, 0.6, 0],
    transition: { duration: 1.5, ease: 'easeInOut' },
  },
};

/**
 * CRT flicker for terminal elements (subtle)
 */
export const crtFlicker: Variants = {
  idle: { opacity: 1 },
  flicker: {
    opacity: [1, 0.97, 1, 0.98, 1],
    transition: { duration: 0.15, repeat: Infinity, repeatDelay: 3 },
  },
};
