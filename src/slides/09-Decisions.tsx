import { motion } from 'motion/react';
import { checkmarkPop, springs, staggerContainer, staggerItem } from '@/lib/animations';

interface DecisionRowProps {
  decision: string;
  choice: string;
  reason: string;
  index: number;
}

function DecisionRow({ decision, choice, reason, index }: DecisionRowProps) {
  const delay = 0.4 + index * 0.15;

  return (
    <motion.tr
      variants={staggerItem}
      className="group border-b border-grid-line transition-colors hover:bg-surface-elevated/50"
    >
      <td className="py-4 pr-4">
        <motion.div
          variants={checkmarkPop}
          initial="hidden"
          animate="visible"
          transition={{ delay }}
          className="flex h-6 w-6 items-center justify-center rounded-full bg-success-green/20"
        >
          <svg
            className="h-4 w-4 text-success-green"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <motion.path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: delay + 0.2, duration: 0.3 }}
            />
          </svg>
        </motion.div>
      </td>
      <td className="py-4 pr-8 font-mono text-text-muted">{decision}</td>
      <td className="py-4 pr-8 font-mono font-semibold text-neon-cyan">{choice}</td>
      <td className="py-4 font-mono text-sm text-text-muted">{reason}</td>
    </motion.tr>
  );
}

const decisions = [
  {
    decision: 'Android Framework',
    choice: 'Native Kotlin',
    reason: '10-20ms audio latency vs 50-100ms',
  },
  {
    decision: 'Device Management',
    choice: "Haven's Own MDM",
    reason: 'Device owner via ADB, no 3rd party',
  },
  {
    decision: 'Area Registry',
    choice: 'HASS as Source of Truth',
    reason: 'Users already have it configured',
  },
  {
    decision: 'Dashboard UI',
    choice: 'WebView + Overlay',
    reason: 'Reuse HASS dashboards with voice layer',
  },
  {
    decision: 'Voice Routing',
    choice: 'Hybrid Claude/HASS',
    reason: 'Fast for simple, smart for complex',
  },
];

export function DecisionsSlide() {
  return (
    <div className="slide-content flex flex-col items-center justify-center">
      {/* Phase label */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={springs.smooth}
        className="mb-4 font-mono text-sm uppercase tracking-widest text-electric-purple"
      >
        Phase 6
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...springs.smooth, delay: 0.1 }}
        className="mb-4 text-center font-display text-5xl font-bold text-text-primary"
      >
        Architectural Decisions
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-10 font-mono text-text-muted"
      >
        Research leads to recommendations leads to decisions
      </motion.p>

      {/* Decisions table */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="w-full max-w-5xl overflow-hidden rounded-xl border border-grid-line bg-surface"
      >
        <table className="w-full">
          <thead>
            <tr className="border-b border-grid-line bg-terminal-black">
              <th className="w-12 py-3 pl-4" />
              <th className="py-3 text-left font-mono text-sm uppercase tracking-widest text-text-muted">
                Decision
              </th>
              <th className="py-3 text-left font-mono text-sm uppercase tracking-widest text-text-muted">
                Choice
              </th>
              <th className="py-3 pr-4 text-left font-mono text-sm uppercase tracking-widest text-text-muted">
                Rationale
              </th>
            </tr>
          </thead>
          <tbody className="px-4">
            {decisions.map((decision, index) => (
              <DecisionRow key={decision.decision} {...decision} index={index} />
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Summary callout */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...springs.smooth, delay: 1.2 }}
        className="mt-8 font-mono text-sm text-text-muted"
      >
        <span className="text-coral">5</span> key decisions from{' '}
        <span className="text-neon-cyan">12+</span> deep dive documents
      </motion.div>
    </div>
  );
}

export default DecisionsSlide;
