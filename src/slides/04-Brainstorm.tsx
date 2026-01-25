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
            className="p-5 rounded-xl font-mono text-base leading-relaxed flex-1 lg:text-lg"
            style={{
              backgroundColor: theme.colors.terminalBlack,
              border: `1px solid ${theme.colors.gridLine}`,
            }}
          >
            <p className="text-text-muted italic mb-3 text-sm"># User message:</p>
            <p style={{ color: theme.colors.textPrimary }}>
              "I'm thinking of a project using{' '}
              <span style={{ color: theme.colors.neonCyan }}>LineageOS</span> phones
              as an open source replacement for Alexa with{' '}
              <span style={{ color: theme.colors.coral }}>Home Assistant</span> and{' '}
              <span style={{ color: theme.colors.electricPurple }}>Claude</span>.
            </p>
            <p className="mt-3" style={{ color: theme.colors.textPrimary }}>
              Voice activation with{' '}
              <span style={{ color: theme.colors.successGreen }}>no data sent while not engaged</span>.
            </p>
            <p className="mt-3" style={{ color: theme.colors.textPrimary }}>
              Help me plan it out."
            </p>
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
          <span className="font-mono text-text-muted">Outputs:</span>
          <span className="font-mono" style={{ color: theme.colors.neonCyan }}>
            project-haven-plan.md
          </span>
          <span className="text-text-muted">+</span>
          <span className="font-mono" style={{ color: theme.colors.coral }}>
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
