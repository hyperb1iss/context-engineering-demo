import { motion } from 'motion/react';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Phase 1: Brainstorming slide.
 * Shows the claude.ai extended thinking session that created the Haven plan.
 * Focused on the actual content, not an ad for Claude.
 */
export function BrainstormSlide() {
  return (
    <div className="slide-content flex flex-col h-full">
      {/* Header - compact */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="shrink-0 mb-4">
        <div className="mb-2 flex items-center gap-4">
          <span
            className="flex h-12 w-12 items-center justify-center rounded-full font-mono text-xl font-bold"
            style={{
              backgroundColor: `${theme.colors.electricPurple}20`,
              color: theme.colors.electricPurple,
              boxShadow: `0 0 30px ${theme.colors.electricPurple}40`,
            }}
          >
            1
          </span>
          <span className="font-mono text-base uppercase tracking-widest text-text-muted">
            Phase One
          </span>
        </div>
        <h2 className="font-display text-5xl font-bold lg:text-6xl" style={{ color: theme.colors.electricPurple }}>
          Brainstorming
        </h2>
        <p className="text-xl text-text-muted mt-1 lg:text-2xl">
          claude.ai with Extended Thinking + Research
        </p>
      </motion.div>

      {/* Main content - 3 columns */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-3 gap-6 flex-1 min-h-0"
      >
        {/* Column 1: The Seed Prompt */}
        <motion.div variants={staggerItem} className="flex flex-col min-h-0">
          <h3 className="font-display text-xl font-semibold text-text-primary mb-3 lg:text-2xl">
            The Seed Prompt
          </h3>
          <div
            className="p-4 rounded-xl font-mono text-sm leading-relaxed flex-1 overflow-y-auto lg:text-base"
            style={{
              backgroundColor: theme.colors.terminalBlack,
              border: `1px solid ${theme.colors.gridLine}`,
            }}
          >
            <p className="text-text-muted italic mb-2 text-xs"># User message:</p>
            <p style={{ color: theme.colors.textPrimary }}>
              "I want to build a{' '}
              <span style={{ color: theme.colors.successGreen }}>privacy-first</span> voice assistant
              using <span style={{ color: theme.colors.neonCyan }}>LineageOS</span> phones
              as smart displays. <span style={{ color: theme.colors.coral }}>Home Assistant</span> for
              device control, <span style={{ color: theme.colors.electricPurple }}>Claude</span> for intelligence.
            </p>
            <p className="mt-2" style={{ color: theme.colors.textPrimary }}>
              Local wake word detection—<span style={{ color: theme.colors.successGreen }}>no data leaves
              the device until activated</span>. MCP servers for extensibility.
            </p>
            <p className="mt-2" style={{ color: theme.colors.textPrimary }}>
              Research existing solutions. Find the gaps. Design the architecture.
              Give me a full technical plan I can hand off to Claude Code."
            </p>
            <div className="mt-3 pt-3 border-t border-grid-line">
              <p className="text-text-muted italic text-xs mb-1"># Follow-ups:</p>
              <p className="text-xs" style={{ color: theme.colors.textMuted }}>
                → "Now create image prompts for the presentation slides"
              </p>
              <p className="text-xs mt-1" style={{ color: theme.colors.textMuted }}>
                → "Use the Orchestration Terminal aesthetic with my color palette"
              </p>
            </div>
          </div>
        </motion.div>

        {/* Column 2: What Claude Found */}
        <motion.div variants={staggerItem} className="flex flex-col min-h-0">
          <h3 className="font-display text-xl font-semibold text-text-primary mb-3 lg:text-2xl">
            Research & Gaps
          </h3>
          <div
            className="p-5 rounded-xl font-mono text-base leading-relaxed flex-1 overflow-hidden lg:text-lg"
            style={{
              backgroundColor: theme.colors.terminalBlack,
              border: `1px solid ${theme.colors.gridLine}`,
            }}
          >
            <p className="mb-3 text-base" style={{ color: theme.colors.electricPurple }}>
              # Existing solutions surveyed:
            </p>
            <div className="text-text-muted text-sm space-y-2 mb-5 lg:text-base">
              <p><span style={{ color: theme.colors.neonCyan }}>→</span> Home Assistant Voice PE</p>
              <p className="pl-5 text-xs lg:text-sm opacity-70">ESP32-based, limited display</p>
              <p><span style={{ color: theme.colors.neonCyan }}>→</span> ViewAssist</p>
              <p className="pl-5 text-xs lg:text-sm opacity-70">Hacky Termux setup, fragile</p>
              <p><span style={{ color: theme.colors.neonCyan }}>→</span> Willow</p>
              <p className="pl-5 text-xs lg:text-sm opacity-70">ESP32, no rich UI capability</p>
            </div>

            <p className="mb-3 text-base" style={{ color: theme.colors.coral }}>
              # Gap identified:
            </p>
            <p className="text-text-primary text-sm lg:text-base">
              Nobody combining <strong>Claude's intelligence</strong> with{' '}
              <strong>real Android hardware</strong> for a{' '}
              <span style={{ color: theme.colors.successGreen }}>privacy-first</span> assistant.
            </p>
          </div>
        </motion.div>

        {/* Column 3: Architecture Output */}
        <motion.div variants={staggerItem} className="flex flex-col min-h-0">
          <h3 className="font-display text-xl font-semibold text-text-primary mb-3 lg:text-2xl">
            Architecture Output
          </h3>
          <div
            className="p-5 rounded-xl font-mono leading-relaxed flex-1 overflow-hidden lg:text-lg"
            style={{
              backgroundColor: theme.colors.terminalBlack,
              border: `1px solid ${theme.colors.gridLine}`,
            }}
          >
            <pre className="text-xs lg:text-sm text-text-muted leading-tight whitespace-pre">
{`┌─────────────────────────────┐
│      HAVEN SERVER           │
│  ┌───────────────────────┐  │
│  │  Agent Orchestrator   │  │
│  │  (Claude + MCP)       │  │
│  └───────────────────────┘  │
│  ┌───────────────────────┐  │
│  │  Voice Pipeline       │  │
│  │  (Whisper + Piper)    │  │
│  └───────────────────────┘  │
└─────────────┬───────────────┘
              │ MQTT
   ┌──────────┴──────────┐
   ▼                     ▼
📱 Living Room      📺 Kitchen`}
            </pre>

            <div className="mt-4 pt-4 border-t border-grid-line">
              <p className="text-sm mb-2" style={{ color: theme.colors.electricPurple }}>
                Key decisions:
              </p>
              <div className="text-xs lg:text-sm space-y-1">
                <p><span style={{ color: theme.colors.successGreen }}>✓</span> Native Kotlin app</p>
                <p><span style={{ color: theme.colors.successGreen }}>✓</span> MCP-first skills</p>
                <p><span style={{ color: theme.colors.successGreen }}>✓</span> MQTT pub/sub</p>
                <p><span style={{ color: theme.colors.successGreen }}>✓</span> Local wake word</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom: Output stats bar */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="mt-4 p-4 rounded-xl flex items-center justify-between"
        style={{
          backgroundColor: theme.colors.surface,
          border: `1px solid ${theme.colors.gridLine}`,
        }}
      >
        <div className="flex items-center gap-4">
          <span className="font-mono text-text-muted text-sm">Outputs:</span>
          <span className="font-mono text-sm" style={{ color: theme.colors.neonCyan }}>
            ~/dev/haven/docs/plans/project-haven-plan.md
          </span>
          <span className="text-text-muted text-sm">+</span>
          <span className="font-mono text-sm" style={{ color: theme.colors.coral }}>
            10 image prompts
          </span>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-center">
            <span className="font-mono text-xl font-bold" style={{ color: theme.colors.electricPurple }}>
              2,400
            </span>
            <span className="text-text-muted text-sm ml-1">words</span>
          </div>
          <div className="text-center">
            <span className="font-mono text-xl font-bold" style={{ color: theme.colors.successGreen }}>
              8
            </span>
            <span className="text-text-muted text-sm ml-1">sections</span>
          </div>
          <div className="text-center">
            <span className="font-mono text-xl font-bold" style={{ color: theme.colors.electricYellow }}>
              1
            </span>
            <span className="text-text-muted text-sm ml-1">session</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
