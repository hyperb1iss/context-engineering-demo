import { motion } from 'motion/react';
import { Check, WarningTriangle } from 'iconoir-react';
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
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="shrink-0 mb-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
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
          <div>
            <h2 className="font-display text-4xl font-bold lg:text-5xl" style={{ color: theme.colors.electricPurple }}>
              Brainstorming
            </h2>
            <p className="text-xl text-text-muted">claude.ai · Extended Thinking + Web Research</p>
          </div>
        </div>
        <div
          className="px-4 py-2 rounded-lg font-mono text-base"
          style={{ backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.gridLine}` }}
        >
          <span className="text-text-muted">Output: </span>
          <span style={{ color: theme.colors.neonCyan }}>project-haven-plan.md</span>
        </div>
      </motion.div>

      {/* Main content - 3 columns */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-3 gap-6 flex-1"
      >
        {/* Column 1: The Seed Prompt */}
        <motion.div
          variants={staggerItem}
          className="rounded-xl p-6 font-mono text-lg leading-relaxed flex flex-col"
          style={{
            backgroundColor: theme.colors.terminalBlack,
            border: `1px solid ${theme.colors.gridLine}`,
          }}
        >
          <h3 className="font-display text-2xl font-semibold text-text-primary mb-4 font-sans">
            The Seed Prompt
          </h3>
          <div className="flex-1 text-lg">
            <p style={{ color: theme.colors.textPrimary }}>
              "I'm thinking of a project where we would use{' '}
              <span style={{ color: theme.colors.neonCyan }}>LineageOS</span> with whatever phones
              we have available to run an app as an open source replacement for Alexa using{' '}
              <span style={{ color: theme.colors.coral }}>Home Assistant</span> and{' '}
              <span style={{ color: theme.colors.electricPurple }}>Claude</span>.
            </p>
            <p className="mt-4" style={{ color: theme.colors.textPrimary }}>
              No Google apps. Just a super awesome, slim OS with Claude connected to HASS.
            </p>
            <p className="mt-4" style={{ color: theme.colors.textPrimary }}>
              Voice activation with{' '}
              <span style={{ color: theme.colors.successGreen }}>no data sent anywhere while not engaged</span>.
              Super nice UI tightly integrated into HASS.
            </p>
            <p className="mt-4" style={{ color: theme.colors.textPrimary }}>
              Help me plan it out. Is anyone building anything like this right now?"
            </p>
          </div>
        </motion.div>

        {/* Column 2: Research + Gap Analysis */}
        <motion.div
          variants={staggerItem}
          className="rounded-xl p-6 flex flex-col"
          style={{
            backgroundColor: theme.colors.terminalBlack,
            border: `1px solid ${theme.colors.gridLine}`,
          }}
        >
          <h3 className="font-display text-2xl font-semibold text-text-primary mb-4">
            Research <span className="text-text-muted font-normal">(12+ web searches)</span>
          </h3>

          <div className="space-y-4 text-lg flex-1">
            <div>
              <p className="font-semibold text-xl" style={{ color: theme.colors.electricPurple }}>Voice & Wake Word</p>
              <p className="text-text-muted">openWakeWord • Silero VAD • faster-whisper • Piper TTS</p>
            </div>

            <div>
              <p className="font-semibold text-xl" style={{ color: theme.colors.neonCyan }}>Agent & Protocol</p>
              <p className="text-text-muted">MCP (de facto standard) • Graphiti • MQTT • Wyoming</p>
            </div>

            <div>
              <p className="font-semibold text-xl" style={{ color: theme.colors.coral }}>Android & Automation</p>
              <p className="text-text-muted">LineageOS + microG • Accessibility Services</p>
            </div>

            <div className="pt-4 border-t border-grid-line">
              <p className="flex items-center gap-2 text-xl" style={{ color: theme.colors.errorRed }}>
                <WarningTriangle width={22} height={22} strokeWidth={2.5} />
                Gap Identified
              </p>
              <p className="text-text-muted mt-2">
                No solution combines: <span className="text-text-primary">privacy-first + agentic autonomy + browser automation</span>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Column 3: Architecture Evolution */}
        <motion.div
          variants={staggerItem}
          className="rounded-xl p-6 flex flex-col"
          style={{
            backgroundColor: theme.colors.terminalBlack,
            border: `1px solid ${theme.colors.gridLine}`,
          }}
        >
          <h3 className="font-display text-2xl font-semibold text-text-primary mb-4">
            Architecture Evolution
          </h3>

          <div className="text-lg space-y-3 mb-5">
            <p className="text-text-muted"><span style={{ color: theme.colors.coral }}>v1:</span> "Project Hearth" — server-centric</p>
            <p className="text-text-muted"><span style={{ color: theme.colors.coral }}>v2:</span> Renamed "Haven" — 2 syllables, optimal wake word</p>
            <p className="text-text-muted"><span style={{ color: theme.colors.coral }}>v3:</span> MCP-first — HA becomes optional plugin</p>
            <p className="text-text-primary font-semibold"><span style={{ color: theme.colors.neonCyan }}>v4:</span> Distributed agency model</p>
          </div>

          <p className="text-xl font-semibold mb-3" style={{ color: theme.colors.electricPurple }}>
            Key Decisions:
          </p>
          <div className="space-y-2 text-lg">
            <p className="flex items-center gap-3"><Check width={20} height={20} color={theme.colors.successGreen} strokeWidth={3} /> Centralized reasoning, distributed execution</p>
            <p className="flex items-center gap-3"><Check width={20} height={20} color={theme.colors.successGreen} strokeWidth={3} /> MCP-first plugin architecture</p>
            <p className="flex items-center gap-3"><Check width={20} height={20} color={theme.colors.successGreen} strokeWidth={3} /> Wake word on device (privacy)</p>
            <p className="flex items-center gap-3"><Check width={20} height={20} color={theme.colors.successGreen} strokeWidth={3} /> Browser automation on device</p>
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
            2,500+
          </span>
          <span className="text-text-muted text-xl ml-2">lines of spec</span>
        </div>
        <div className="text-center">
          <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.neonCyan }}>
            40+
          </span>
          <span className="text-text-muted text-xl ml-2">techs evaluated</span>
        </div>
        <div className="text-center">
          <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.coral }}>
            4
          </span>
          <span className="text-text-muted text-xl ml-2">iterations</span>
        </div>
        <div className="text-center">
          <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.successGreen }}>
            1
          </span>
          <span className="text-text-muted text-xl ml-2">session</span>
        </div>
      </motion.div>
    </div>
  );
}
