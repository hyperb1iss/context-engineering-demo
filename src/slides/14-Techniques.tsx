import { motion } from 'motion/react';
import { RevealList } from '@/components/RevealList';
import { fadeInUp } from '@/lib/animations';
import { theme } from '@/lib/theme';

interface Technique {
  icon: string;
  title: string;
  description: string;
}

const techniques: Technique[] = [
  {
    icon: '@',
    title: 'File references over pasting',
    description: 'Use @file.md instead of copying content into prompts',
  },
  {
    icon: '||',
    title: 'Explicit parallelization request',
    description: '"use many agents" unlocks parallel research swarms',
  },
  {
    icon: 'v',
    title: 'Version currency directive',
    description: '"research LATEST versions" triggers web search',
  },
  {
    icon: '~',
    title: 'Convention references',
    description: 'Point to ~/conventions instead of generic best practices',
  },
  {
    icon: '?',
    title: 'Open questions invitation',
    description: '"ask me questions" invites clarification dialog',
  },
  {
    icon: '...',
    title: 'Deferred synthesis',
    description: '"make sense of it afterwards" - breadth before depth',
  },
  {
    icon: '#',
    title: 'Deep dive prompts with numbered sections',
    description: '"Cover: 1. X, 2. Y, 3. Z..." ensures completeness',
  },
  {
    icon: '<>',
    title: 'Reference existing implementations',
    description: 'Point to actual code, not abstract best practices',
  },
  {
    icon: '!',
    title: 'Force decision recommendations',
    description: '"10. Recommendation - clear choice" turns research into action',
  },
];

/**
 * Slide 14: Key Techniques
 * List of 9 techniques with brief descriptions.
 */
export function Techniques() {
  return (
    <div className="slide-content flex flex-col items-center justify-center px-16">
      {/* Title */}
      <motion.h1
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="mb-10 font-display text-5xl font-bold"
        style={{ color: theme.colors.textPrimary }}
      >
        Key{' '}
        <span style={{ color: theme.colors.neonCyan }} className="text-glow-cyan">
          Techniques
        </span>
      </motion.h1>

      {/* Techniques Grid */}
      <div className="w-full max-w-5xl">
        <RevealList className="grid grid-cols-3 gap-4">
          {techniques.map(technique => (
            <TechniqueCard key={technique.title} technique={technique} />
          ))}
        </RevealList>
      </div>
    </div>
  );
}

function TechniqueCard({ technique }: { technique: Technique }) {
  return (
    <div
      className="group flex flex-col gap-2 rounded-lg p-4 transition-colors"
      style={{
        backgroundColor: theme.colors.surface,
        border: `1px solid ${theme.colors.gridLine}`,
      }}
    >
      {/* Icon */}
      <span className="font-mono text-lg font-bold" style={{ color: theme.colors.electricPurple }}>
        {technique.icon}
      </span>

      {/* Title */}
      <h3
        className="font-display text-sm font-semibold leading-tight"
        style={{ color: theme.colors.neonCyan }}
      >
        {technique.title}
      </h3>

      {/* Description */}
      <p className="font-body text-xs leading-relaxed" style={{ color: theme.colors.textMuted }}>
        {technique.description}
      </p>
    </div>
  );
}
