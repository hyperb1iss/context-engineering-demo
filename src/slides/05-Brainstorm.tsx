import { motion } from 'motion/react';
import { Check } from 'iconoir-react';
import { PhaseHeader } from '@/components/PhaseHeader';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Phase 1: Brainstorming slide.
 * Shows the claude.ai extended thinking session that created the Haven plan.
 */
export function BrainstormSlide() {
  return (
    <div className="slide-content flex flex-col h-full">
      {/* Compact Header */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="shrink-0 mb-4">
        <PhaseHeader
          phase={1}
          title="Brainstorming"
          subtitle="claude.ai · Extended Thinking (no tools)"
          color={theme.colors.electricPurple}
          rightSlot={(
            <div
              className="px-4 py-2 rounded-lg font-mono text-base"
              style={{ backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.gridLine}` }}
            >
              <span className="text-text-muted">Output: </span>
              <span style={{ color: theme.colors.neonCyan }}>project-haven-plan.md</span>
            </div>
          )}
        />
      </motion.div>

      {/* Main content - 3 columns */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-3 gap-6 flex-1"
      >
        {/* Column 1: Why Claude.ai */}
        <motion.div
          variants={staggerItem}
          className="rounded-xl p-6 font-mono text-lg leading-relaxed flex flex-col"
          style={{
            backgroundColor: theme.colors.terminalBlack,
            border: `1px solid ${theme.colors.gridLine}`,
          }}
        >
          <h3 className="font-display text-2xl font-semibold text-text-primary mb-4 font-sans">
            Why Claude.ai First
          </h3>
          <ul className="flex-1 space-y-4 text-lg text-text-muted">
            <li>Unlimited conversation for exploration</li>
            <li>Extended thinking for architecture depth</li>
            <li>No tools = pure ideation</li>
            <li>Easy iteration on big ideas</li>
          </ul>
        </motion.div>

        {/* Column 2: Plan Doc Scope */}
        <motion.div
          variants={staggerItem}
          className="rounded-xl p-6 flex flex-col"
          style={{
            backgroundColor: theme.colors.terminalBlack,
            border: `1px solid ${theme.colors.gridLine}`,
          }}
        >
          <h3 className="font-display text-2xl font-semibold text-text-primary mb-4">
            Plan Doc Scope
          </h3>

          <div className="grid grid-cols-2 gap-3 text-base text-text-muted flex-1">
            <span>Philosophy & Principles</span>
            <span>System Architecture</span>
            <span>MCP-First Design</span>
            <span>Device Types</span>
            <span>Network Architecture</span>
            <span>Server Architecture</span>
            <span>Technical Stack</span>
            <span>Development Roadmap</span>
            <span>Open Questions</span>
          </div>

          <div className="pt-4 border-t border-grid-line">
            <p className="flex items-center gap-2 text-xl" style={{ color: theme.colors.successGreen }}>
              <Check width={22} height={22} strokeWidth={2.5} />
              Outcome
            </p>
            <p className="text-text-muted mt-2">
              A single source of truth that every agent references.
            </p>
          </div>
        </motion.div>

        {/* Column 3: Output Snapshot */}
        <motion.div
          variants={staggerItem}
          className="rounded-xl p-6 flex flex-col"
          style={{
            backgroundColor: theme.colors.terminalBlack,
            border: `1px solid ${theme.colors.gridLine}`,
          }}
        >
          <h3 className="font-display text-2xl font-semibold text-text-primary mb-4">
            Output Snapshot
          </h3>

          <div className="text-lg space-y-3 mb-5">
            <p className="text-text-muted"><span style={{ color: theme.colors.coral }}>File:</span> project-haven-plan.md</p>
            <p className="text-text-muted"><span style={{ color: theme.colors.coral }}>Length:</span> 1,459 lines</p>
            <p className="text-text-muted"><span style={{ color: theme.colors.coral }}>Phases:</span> 8-phase roadmap</p>
            <p className="text-text-muted"><span style={{ color: theme.colors.coral }}>Artifacts:</span> Architecture diagram + open questions</p>
          </div>

          <p className="text-xl font-semibold mb-3" style={{ color: theme.colors.electricPurple }}>
            Key Emphases:
          </p>
          <div className="space-y-2 text-lg">
            <p className="flex items-center gap-3"><Check width={20} height={20} color={theme.colors.successGreen} strokeWidth={3} /> Privacy-first, local-first design</p>
            <p className="flex items-center gap-3"><Check width={20} height={20} color={theme.colors.successGreen} strokeWidth={3} /> MCP-first architecture</p>
            <p className="flex items-center gap-3"><Check width={20} height={20} color={theme.colors.successGreen} strokeWidth={3} /> Device types and roles</p>
            <p className="flex items-center gap-3"><Check width={20} height={20} color={theme.colors.successGreen} strokeWidth={3} /> Clear decision gaps to resolve</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom stats */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="mt-4 mb-4 flex items-center justify-center gap-16"
      >
        <div className="text-center">
          <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.electricPurple }}>
            1,459
          </span>
          <span className="text-text-muted text-xl ml-2">lines of spec</span>
        </div>
        <div className="text-center">
          <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.neonCyan }}>
            9
          </span>
          <span className="text-text-muted text-xl ml-2">sections</span>
        </div>
        <div className="text-center">
          <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.coral }}>
            8
          </span>
          <span className="text-text-muted text-xl ml-2">phases</span>
        </div>
        <div className="text-center">
          <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.successGreen }}>
            1
          </span>
          <span className="text-text-muted text-xl ml-2">plan doc</span>
        </div>
      </motion.div>
    </div>
  );
}
