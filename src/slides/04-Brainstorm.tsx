import { motion } from 'motion/react';
import { Search, Check } from 'iconoir-react';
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
            <p className="text-lg text-text-muted">claude.ai · Extended Thinking + Research</p>
          </div>
        </div>
        <div
          className="px-4 py-2 rounded-lg font-mono text-sm"
          style={{ backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.gridLine}` }}
        >
          <span className="text-text-muted">Output: </span>
          <span style={{ color: theme.colors.neonCyan }}>~/dev/haven/docs/plans/project-haven-plan.md</span>
        </div>
      </motion.div>

      {/* Main content - 3 columns, fill height */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-3 gap-5 flex-1"
      >
        {/* Column 1: The Seed Prompt */}
        <motion.div
          variants={staggerItem}
          className="rounded-xl p-5 font-mono text-sm leading-relaxed flex flex-col"
          style={{
            backgroundColor: theme.colors.terminalBlack,
            border: `1px solid ${theme.colors.gridLine}`,
          }}
        >
          <h3 className="font-display text-lg font-semibold text-text-primary mb-4 font-sans">
            The Seed Prompt
          </h3>
          <div className="flex-1">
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

        {/* Column 2: Research */}
        <motion.div
          variants={staggerItem}
          className="rounded-xl p-5 font-mono text-sm leading-relaxed flex flex-col"
          style={{
            backgroundColor: theme.colors.terminalBlack,
            border: `1px solid ${theme.colors.gridLine}`,
          }}
        >
          <h3 className="font-display text-lg font-semibold text-text-primary mb-4 font-sans">
            Research <span className="text-text-muted font-normal">(8 web searches)</span>
          </h3>
          <div className="flex-1">
            <div className="mb-4 space-y-2">
              <p className="flex items-center gap-2" style={{ color: theme.colors.neonCyan }}>
                <Search width={14} height={14} strokeWidth={2.5} /> "open source Alexa replacement privacy self-hosted 2024"
              </p>
              <p className="flex items-center gap-2" style={{ color: theme.colors.neonCyan }}>
                <Search width={14} height={14} strokeWidth={2.5} /> "OVOS Open Voice OS" <span className="text-text-muted text-xs">(Mycroft died)</span>
              </p>
              <p className="flex items-center gap-2" style={{ color: theme.colors.neonCyan }}>
                <Search width={14} height={14} strokeWidth={2.5} /> "Home Assistant voice assistant ESP32"
              </p>
              <p className="flex items-center gap-2" style={{ color: theme.colors.neonCyan }}>
                <Search width={14} height={14} strokeWidth={2.5} /> "Wyoming protocol satellite"
              </p>
            </div>

            <p className="mb-3" style={{ color: theme.colors.electricPurple }}>
              # The Landscape Today:
            </p>
            <div className="text-text-muted space-y-2 mb-5">
              <p>→ <strong>Home Assistant Voice PE</strong> — ESP32, limited display</p>
              <p>→ <strong>OVOS</strong> — Mycroft fork, complex setup</p>
              <p>→ <strong>Willow</strong> — ESP32, no rich screen</p>
              <p>→ <strong>ViewAssist</strong> — Termux hack, fragile</p>
            </div>

            <p className="mb-2" style={{ color: theme.colors.successGreen }}>
              # The Gap:
            </p>
            <p className="text-text-primary">
              "Nobody is doing <em>exactly</em> this. The pieces exist, but haven't been combined
              into a <strong>LineageOS + Claude + privacy-first</strong> appliance."
            </p>
          </div>
        </motion.div>

        {/* Column 3: Architecture Output */}
        <motion.div
          variants={staggerItem}
          className="rounded-xl p-5 font-mono text-sm leading-relaxed flex flex-col"
          style={{
            backgroundColor: theme.colors.terminalBlack,
            border: `1px solid ${theme.colors.gridLine}`,
          }}
        >
          <h3 className="font-display text-lg font-semibold text-text-primary mb-4 font-sans">
            Architecture Output
          </h3>
          <div className="flex-1">
            <pre className="text-xs text-text-muted leading-snug whitespace-pre mb-5">
{`┌─────────────────────────────────┐
│         HAVEN SERVER            │
│  ┌───────────────────────────┐  │
│  │    Agent Orchestrator     │  │
│  │    (Claude + MCP Tools)   │  │
│  └───────────────────────────┘  │
│  ┌───────────────────────────┐  │
│  │    Voice Pipeline         │  │
│  │    (Whisper → Piper)      │  │
│  └───────────────────────────┘  │
└───────────────┬─────────────────┘
                │ MQTT
     ┌──────────┴──────────┐
     ▼                     ▼
 📱 Living Room       📺 Kitchen`}
            </pre>

            <p className="mb-3" style={{ color: theme.colors.electricPurple }}>
              # Key Decisions:
            </p>
            <div className="space-y-2">
              <p className="flex items-center gap-2"><Check width={14} height={14} color={theme.colors.successGreen} strokeWidth={3} /> Native Kotlin app (not React Native)</p>
              <p className="flex items-center gap-2"><Check width={14} height={14} color={theme.colors.successGreen} strokeWidth={3} /> MCP-first skill architecture</p>
              <p className="flex items-center gap-2"><Check width={14} height={14} color={theme.colors.successGreen} strokeWidth={3} /> MQTT for device pub/sub</p>
              <p className="flex items-center gap-2"><Check width={14} height={14} color={theme.colors.successGreen} strokeWidth={3} /> Local wake word (openWakeWord)</p>
              <p className="flex items-center gap-2"><Check width={14} height={14} color={theme.colors.successGreen} strokeWidth={3} /> HASS as room/device source of truth</p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom stats */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="mt-4 flex items-center justify-center gap-12"
      >
        <div className="text-center">
          <span className="font-mono text-3xl font-bold" style={{ color: theme.colors.electricPurple }}>
            2,400
          </span>
          <span className="text-text-muted text-sm ml-2">words</span>
        </div>
        <div className="text-center">
          <span className="font-mono text-3xl font-bold" style={{ color: theme.colors.neonCyan }}>
            8
          </span>
          <span className="text-text-muted text-sm ml-2">sections</span>
        </div>
        <div className="text-center">
          <span className="font-mono text-3xl font-bold" style={{ color: theme.colors.coral }}>
            10
          </span>
          <span className="text-text-muted text-sm ml-2">image prompts</span>
        </div>
        <div className="text-center">
          <span className="font-mono text-3xl font-bold" style={{ color: theme.colors.successGreen }}>
            1
          </span>
          <span className="text-text-muted text-sm ml-2">session</span>
        </div>
      </motion.div>
    </div>
  );
}
