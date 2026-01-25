import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { fadeInUp, springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

interface Phase {
  number: number;
  name: string;
  tool: string;
  color: string;
}

const phases: Phase[] = [
  { number: 1, name: 'Brainstorming', tool: 'claude.ai', color: theme.colors.electricPurple },
  { number: 2, name: 'Handoff Prompt', tool: 'Claude Code', color: theme.colors.neonCyan },
  { number: 3, name: 'Clarifying Questions', tool: 'Interactive Q&A', color: theme.colors.coral },
  { number: 4, name: 'Research Swarm', tool: '20+ Agents', color: theme.colors.electricYellow },
  { number: 5, name: 'Deep Dives', tool: 'Targeted Research', color: theme.colors.successGreen },
  { number: 6, name: 'Decisions', tool: 'Synthesis', color: theme.colors.electricPurple },
  { number: 7, name: 'Task Management', tool: 'Sibyl', color: theme.colors.neonCyan },
  { number: 8, name: 'Implementation', tool: 'Parallel Agents', color: theme.colors.coral },
];

/**
 * Workflow overview slide - displays the 8-phase workflow as a flow diagram.
 * Cycles through highlighting each phase.
 */
export function WorkflowSlide() {
  const [activePhase, setActivePhase] = useState<number | null>(null);

  // Cycle through phases
  useEffect(() => {
    const timer = setInterval(() => {
      setActivePhase(prev => {
        if (prev === null) return 1;
        if (prev >= 8) return 1;
        return prev + 1;
      });
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex h-full w-full flex-col justify-center px-12 lg:px-20">
      {/* Title */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="mb-10">
        <h2
          className="font-display text-5xl font-bold md:text-6xl"
          style={{ color: theme.colors.neonCyan }}
        >
          The 8-Phase Workflow
        </h2>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ ...springs.smooth, delay: 0.3 }}
          className="mt-4 h-1 w-32 origin-left"
          style={{ backgroundColor: theme.colors.neonCyan }}
        />
      </motion.div>

      {/* Flow diagram */}
      <div className="relative grid grid-cols-4 gap-4">
        {phases.map((phase, index) => {
          const isActive = activePhase === phase.number;

          return (
            <motion.div
              key={phase.number}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...springs.smooth, delay: index * 0.1 }}
              className="relative"
            >
              {/* Connector line (right) */}
              {index % 4 !== 3 && (
                <motion.div
                  className="absolute -right-2 top-1/2 h-0.5 w-4"
                  style={{
                    backgroundColor: isActive ? phase.color : theme.colors.gridLine,
                  }}
                  animate={{
                    backgroundColor: isActive ? phase.color : theme.colors.gridLine,
                    boxShadow: isActive ? `0 0 10px ${phase.color}` : 'none',
                  }}
                />
              )}

              {/* Connector line (down for end of top row) */}
              {index === 3 && (
                <motion.div
                  className="absolute -bottom-4 right-1/2 h-4 w-0.5"
                  style={{ backgroundColor: theme.colors.gridLine }}
                />
              )}

              {/* Connector line (up for start of bottom row) */}
              {index === 4 && (
                <motion.div
                  className="absolute -top-4 right-1/2 h-4 w-0.5"
                  style={{ backgroundColor: theme.colors.gridLine }}
                />
              )}

              {/* Phase card */}
              <motion.div
                className="relative overflow-hidden rounded-lg border p-4 transition-all duration-300"
                style={{
                  backgroundColor: isActive ? `${phase.color}15` : theme.colors.surface,
                  borderColor: isActive ? phase.color : theme.colors.gridLine,
                  boxShadow: isActive ? `0 0 30px ${phase.color}30` : 'none',
                }}
                animate={{
                  scale: isActive ? 1.02 : 1,
                }}
                transition={springs.snappy}
              >
                {/* Phase number */}
                <div
                  className="mb-2 flex h-8 w-8 items-center justify-center rounded-full font-mono text-sm font-bold"
                  style={{
                    backgroundColor: `${phase.color}20`,
                    color: phase.color,
                  }}
                >
                  {phase.number}
                </div>

                {/* Phase name */}
                <h3
                  className="font-display text-lg font-semibold"
                  style={{ color: isActive ? phase.color : theme.colors.textPrimary }}
                >
                  {phase.name}
                </h3>

                {/* Tool/method */}
                <p className="mt-1 font-mono text-xs" style={{ color: theme.colors.textMuted }}>
                  {phase.tool}
                </p>

                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 h-0.5 w-full"
                    style={{ backgroundColor: phase.color }}
                    transition={springs.snappy}
                  />
                )}
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom row arrows (showing the "snake" pattern) */}
      <div className="mt-4 flex items-center justify-center gap-2">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="font-mono text-sm"
          style={{ color: theme.colors.textMuted }}
        >
          Flow: 1 → 2 → 3 → 4 ↓ 5 → 6 → 7 → 8
        </motion.span>
      </div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="mt-8 flex flex-wrap justify-center gap-6 font-mono text-sm"
      >
        <span style={{ color: theme.colors.electricPurple }}>● Ideation</span>
        <span style={{ color: theme.colors.neonCyan }}>● Coordination</span>
        <span style={{ color: theme.colors.electricYellow }}>● Research</span>
        <span style={{ color: theme.colors.successGreen }}>● Synthesis</span>
        <span style={{ color: theme.colors.coral }}>● Execution</span>
      </motion.div>
    </div>
  );
}
