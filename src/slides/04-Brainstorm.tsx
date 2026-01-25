import { motion } from 'motion/react';
import { RevealList } from '@/components/RevealList';
import { StatCounter } from '@/components/StatCounter';
import { fadeInUp, springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Phase 1: Brainstorming slide.
 * Explains the value of claude.ai with extended thinking for initial ideation.
 */
export function BrainstormSlide() {
  const keyPoints = [
    {
      title: 'Unlimited Conversation',
      description: 'Explore ideas without context window limits',
    },
    {
      title: 'Extended Thinking',
      description: 'Deep reasoning about architecture decisions',
    },
    {
      title: 'No Tool Use',
      description: 'Pure focus on creative ideation',
    },
    {
      title: 'Easy Iteration',
      description: 'Refine high-level concepts freely',
    },
  ];

  return (
    <div className="flex h-full w-full items-center justify-center px-12 lg:px-20">
      <div className="grid w-full max-w-7xl grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Left: Content */}
        <div className="flex flex-col justify-center">
          {/* Phase indicator */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={springs.smooth}
            className="mb-4 flex items-center gap-3"
          >
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full font-mono font-bold"
              style={{
                backgroundColor: `${theme.colors.electricPurple}20`,
                color: theme.colors.electricPurple,
                boxShadow: `0 0 20px ${theme.colors.electricPurple}40`,
              }}
            >
              1
            </span>
            <span
              className="font-mono text-sm uppercase tracking-widest"
              style={{ color: theme.colors.textMuted }}
            >
              Phase One
            </span>
          </motion.div>

          {/* Title */}
          <motion.div variants={fadeInUp} initial="hidden" animate="visible">
            <h2
              className="font-display text-5xl font-bold md:text-6xl"
              style={{ color: theme.colors.electricPurple }}
            >
              Brainstorming
            </h2>
            <p className="mt-3 font-mono text-lg" style={{ color: theme.colors.neonCyan }}>
              claude.ai with Extended Thinking
            </p>
          </motion.div>

          {/* Key points */}
          <div className="mt-10">
            <RevealList className="space-y-6">
              {keyPoints.map((point, index) => (
                <div key={`point-${index}`} className="flex items-start gap-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ ...springs.bouncy, delay: 0.4 + index * 0.1 }}
                    className="mt-1 h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: theme.colors.electricPurple }}
                  />
                  <div>
                    <h3
                      className="font-display text-xl font-semibold"
                      style={{ color: theme.colors.textPrimary }}
                    >
                      {point.title}
                    </h3>
                    <p
                      className="mt-1 font-body text-base"
                      style={{ color: theme.colors.textMuted }}
                    >
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </RevealList>
          </div>
        </div>

        {/* Right: Output stats */}
        <div className="flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...springs.smooth, delay: 0.5 }}
            className="relative rounded-2xl border p-10"
            style={{
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.gridLine,
            }}
          >
            {/* Glow effect */}
            <div
              className="absolute inset-0 -z-10 rounded-2xl opacity-30 blur-xl"
              style={{
                background: `radial-gradient(circle, ${theme.colors.electricPurple}40, transparent)`,
              }}
            />

            {/* Header */}
            <div className="mb-8 text-center">
              <span
                className="font-mono text-sm uppercase tracking-widest"
                style={{ color: theme.colors.textMuted }}
              >
                Output
              </span>
              <h3
                className="mt-2 font-display text-2xl font-semibold"
                style={{ color: theme.colors.textPrimary }}
              >
                Comprehensive Architecture Doc
              </h3>
            </div>

            {/* Stat */}
            <div className="flex justify-center">
              <StatCounter value={1460} label="Lines of Architecture" color="purple" />
            </div>

            {/* Sections covered */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="mt-8 flex flex-wrap justify-center gap-2"
            >
              {[
                'Philosophy',
                'Architecture',
                'MCP Design',
                'Devices',
                'Network',
                'Stack',
                'Roadmap',
              ].map(section => (
                <span
                  key={section}
                  className="rounded-full px-3 py-1 font-mono text-xs"
                  style={{
                    backgroundColor: `${theme.colors.electricPurple}15`,
                    color: theme.colors.electricPurple,
                  }}
                >
                  {section}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
