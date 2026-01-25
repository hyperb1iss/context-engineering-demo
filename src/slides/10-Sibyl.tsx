import { motion } from 'motion/react';
import { DiagramBox } from '@/components/DiagramBox';
import { fadeInUp, springs, staggerContainer, staggerItem } from '@/lib/animations';

const sibylWorkflow = `
link project → check context → list tasks →
start task → do work → complete with learnings
       ↑                                   │
       └───────────────────────────────────┘
            (captured in Sibyl for future)
`.trim();

const features = [
  { label: 'Tasks', value: '57', description: 'organized across 8 phases' },
  { label: 'Dependencies', value: 'Tracked', description: 'prevents premature parallelization' },
  { label: 'Learnings', value: 'Captured', description: 'searchable for future agents' },
];

export function SibylSlide() {
  return (
    <div className="slide-content flex flex-col items-center justify-center">
      {/* Phase label */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={springs.smooth}
        className="mb-4 font-mono text-sm uppercase tracking-widest text-electric-purple"
      >
        Phase 7
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...springs.smooth, delay: 0.1 }}
        className="mb-4 text-center font-display text-5xl font-bold text-text-primary"
      >
        Task Management with <span className="gradient-text">Sibyl</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-10 max-w-2xl text-center font-mono text-text-muted"
      >
        Knowledge graph for persistent memory across sessions
      </motion.p>

      {/* Main content grid */}
      <div className="grid max-w-5xl gap-8 md:grid-cols-2">
        {/* Stats cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {features.map(feature => (
            <motion.div
              key={feature.label}
              variants={staggerItem}
              className="flex items-center gap-6 rounded-lg border border-grid-line bg-surface-elevated p-4"
            >
              <div className="flex h-12 w-20 items-center justify-center rounded-lg bg-terminal-black">
                <span className="font-display text-2xl font-bold text-neon-cyan">
                  {feature.value}
                </span>
              </div>
              <div>
                <div className="font-mono text-text-primary">{feature.label}</div>
                <div className="font-mono text-sm text-text-muted">{feature.description}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Workflow diagram */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.5 }}
        >
          <DiagramBox title="sibyl-workflow.sh">{sibylWorkflow}</DiagramBox>
        </motion.div>
      </div>

      {/* Bottom callout */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...springs.smooth, delay: 0.9 }}
        className="mt-10 rounded-lg border border-coral/30 bg-coral/10 px-8 py-4"
      >
        <p className="font-mono text-center">
          <span className="text-coral">57 tasks</span>
          <span className="text-text-muted"> organized in </span>
          <span className="text-electric-purple">8 phases</span>
          <span className="text-text-muted"> with full dependency tracking</span>
        </p>
      </motion.div>
    </div>
  );
}

export default SibylSlide;
