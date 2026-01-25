import { motion } from 'motion/react';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Phase 1: Brainstorming slide.
 * Shows the claude.ai extended thinking session that created the Haven plan.
 * Features the actual prompt and resulting architecture.
 */
export function BrainstormSlide() {
  const outputSections = [
    { name: 'Philosophy & Principles', lines: 120 },
    { name: 'System Architecture', lines: 280 },
    { name: 'MCP-First Design', lines: 190 },
    { name: 'Device Specs', lines: 150 },
    { name: 'Network Architecture', lines: 220 },
    { name: 'Technical Stack', lines: 180 },
    { name: 'Development Roadmap', lines: 200 },
    { name: 'Open Questions', lines: 120 },
  ];

  return (
    <div className="slide-content">
      {/* Header */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="shrink-0 mb-4">
        <div className="mb-3 flex items-center gap-3">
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
          <span className="font-mono text-sm uppercase tracking-widest text-text-muted">
            Phase One
          </span>
        </div>
        <h2 className="font-display text-5xl font-bold" style={{ color: theme.colors.electricPurple }}>
          Brainstorming
        </h2>
        <p className="text-xl text-text-muted mt-2">
          claude.ai with Extended Thinking mode
        </p>
      </motion.div>

      <div className="grid grid-cols-[1.2fr_1fr] gap-8 flex-1 min-h-0 overflow-hidden">
        {/* Left: The actual prompt and thinking */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col min-h-0 overflow-hidden"
        >
          {/* The initial prompt */}
          <motion.div variants={staggerItem} className="mb-4">
            <h3 className="font-display text-xl font-semibold text-text-primary mb-3">
              The Seed Prompt
            </h3>
            <div
              className="p-4 rounded-lg font-mono text-sm leading-relaxed overflow-y-auto max-h-[180px]"
              style={{
                backgroundColor: theme.colors.terminalBlack,
                border: `1px solid ${theme.colors.gridLine}`,
              }}
            >
              <p className="text-text-muted italic mb-3"># User message to claude.ai:</p>
              <p style={{ color: theme.colors.textPrimary }}>
                "I'm thinking of a project where we would use <span style={{ color: theme.colors.neonCyan }}>LineageOS</span> with
                phones to run an app as an open source replacement for Alexa using{' '}
                <span style={{ color: theme.colors.coral }}>Home Assistant</span> and{' '}
                <span style={{ color: theme.colors.electricPurple }}>Claude</span>. Voice activation with{' '}
                <span style={{ color: theme.colors.successGreen }}>no data sent anywhere while not engaged</span>.
                Super nice UI tightly integrated into HASS. Help me plan it out."
              </p>
            </div>
          </motion.div>

          {/* Claude's extended thinking */}
          <motion.div variants={staggerItem} className="flex-1 min-h-0 overflow-hidden">
            <h3 className="font-display text-xl font-semibold text-text-primary mb-3">
              Extended Thinking Output
            </h3>
            <div
              className="p-4 rounded-lg font-mono text-sm leading-relaxed overflow-y-auto h-full"
              style={{
                backgroundColor: theme.colors.terminalBlack,
                border: `1px solid ${theme.colors.gridLine}`,
              }}
            >
              <p className="mb-3" style={{ color: theme.colors.electricPurple }}>
                # Claude surveyed existing solutions...
              </p>
              <div className="mb-4 text-text-muted text-xs">
                <span className="text-neon-cyan">→</span> Home Assistant Voice PE (ESP32, limited)<br />
                <span className="text-neon-cyan">→</span> ViewAssist (hacky Termux setup)<br />
                <span className="text-neon-cyan">→</span> Willow (ESP32, no screen depth)<br />
                <span className="text-coral">✗</span> Nobody doing Claude + LineageOS + privacy-first
              </div>

              <p className="mb-3" style={{ color: theme.colors.electricPurple }}>
                # Then designed the architecture...
              </p>
              <pre className="text-xs text-text-muted mb-4">
{`┌─────────────────────────────────────┐
│         HAVEN SERVER                │
│  ┌─────────────────────────────┐   │
│  │   Agent Orchestrator        │   │
│  │   (Claude + MCP Tools)      │   │
│  └─────────────────────────────┘   │
│  ┌─────────────────────────────┐   │
│  │   Voice Pipeline            │   │
│  │   (faster-whisper + Piper)  │   │
│  └─────────────────────────────┘   │
└──────────────┬──────────────────────┘
               │ MQTT
    ┌──────────┴──────────┐
    ▼                     ▼
[Living Room]       [Kitchen]
   📱                  📺`}
              </pre>

              <p className="mb-2" style={{ color: theme.colors.electricPurple }}>
                # Key architectural decisions made:
              </p>
              <div className="text-xs space-y-1">
                <p><span style={{ color: theme.colors.successGreen }}>✓</span> Native Kotlin (not React Native)</p>
                <p><span style={{ color: theme.colors.successGreen }}>✓</span> MCP-first skill architecture</p>
                <p><span style={{ color: theme.colors.successGreen }}>✓</span> MQTT for device communication</p>
                <p><span style={{ color: theme.colors.successGreen }}>✓</span> HASS as source of truth for rooms</p>
                <p><span style={{ color: theme.colors.successGreen }}>✓</span> Hybrid Claude + HASS Assist routing</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Output stats and why this matters */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col min-h-0"
        >
          {/* Output artifact */}
          <motion.div
            variants={staggerItem}
            className="p-5 rounded-xl border mb-4"
            style={{
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.gridLine,
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-mono text-sm text-text-muted">
                Output: project-haven-plan.md
              </h3>
              <span
                className="font-mono text-2xl font-bold"
                style={{ color: theme.colors.electricPurple }}
              >
                2,400 words
              </span>
            </div>

            {/* Section breakdown */}
            <div className="space-y-2">
              {outputSections.map((section, index) => (
                <motion.div
                  key={section.name}
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <div
                    className="h-2 rounded-full"
                    style={{
                      width: `${(section.lines / 280) * 100}%`,
                      backgroundColor: theme.colors.electricPurple,
                      opacity: 0.3 + (index * 0.08),
                    }}
                  />
                  <span className="text-xs text-text-muted whitespace-nowrap">
                    {section.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Why claude.ai */}
          <motion.div variants={staggerItem} className="flex-1">
            <h3 className="font-display text-xl font-semibold text-text-primary mb-4">
              Why claude.ai for Brainstorming?
            </h3>

            <div className="space-y-3">
              {[
                {
                  icon: '🧠',
                  title: 'Extended Thinking',
                  desc: 'Deep reasoning about architecture, trade-offs, alternatives',
                },
                {
                  icon: '♾️',
                  title: 'Unlimited Context',
                  desc: 'Explore ideas freely without window limits',
                },
                {
                  icon: '🎯',
                  title: 'No Tool Distraction',
                  desc: 'Pure focus on ideation, no file operations',
                },
                {
                  icon: '📄',
                  title: 'Artifact Export',
                  desc: 'Download the full plan as markdown for handoff',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 p-3 rounded-lg"
                  style={{ backgroundColor: theme.colors.surface }}
                >
                  <span className="text-lg">{item.icon}</span>
                  <div>
                    <span className="font-semibold text-text-primary text-sm">{item.title}</span>
                    <p className="text-xs text-text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Key insight */}
          <motion.div
            variants={staggerItem}
            className="mt-4 p-4 rounded-lg border-l-4"
            style={{
              borderColor: theme.colors.electricPurple,
              backgroundColor: `${theme.colors.electricPurple}10`,
            }}
          >
            <p className="text-sm text-text-muted">
              <span className="font-semibold text-text-primary">The key insight:</span> Brainstorm
              on claude.ai, then <em>hand off</em> the artifact to Claude Code for implementation.
              Best of both worlds.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
