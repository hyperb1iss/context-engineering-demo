import { motion } from 'motion/react';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Phase 1: Brainstorming slide.
 * Shows the claude.ai extended thinking session that created the Haven plan.
 * Optimized for 4K fullscreen presentation.
 */
export function BrainstormSlide() {
  const outputSections = [
    { name: 'Philosophy & Principles', lines: 120 },
    { name: 'System Architecture', lines: 280 },
    { name: 'MCP-First Design', lines: 190 },
    { name: 'Device Specs', lines: 150 },
    { name: 'Network Architecture', lines: 220 },
    { name: 'Technical Stack', lines: 180 },
  ];

  return (
    <div className="slide-content flex flex-col h-full">
      {/* Header */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="shrink-0 mb-6">
        <div className="mb-3 flex items-center gap-4">
          <span
            className="flex h-14 w-14 items-center justify-center rounded-full font-mono text-2xl font-bold"
            style={{
              backgroundColor: `${theme.colors.electricPurple}20`,
              color: theme.colors.electricPurple,
              boxShadow: `0 0 30px ${theme.colors.electricPurple}40`,
            }}
          >
            1
          </span>
          <span className="font-mono text-lg uppercase tracking-widest text-text-muted">
            Phase One
          </span>
        </div>
        <h2 className="font-display text-6xl font-bold lg:text-7xl" style={{ color: theme.colors.electricPurple }}>
          Brainstorming
        </h2>
        <p className="text-2xl text-text-muted mt-2 lg:text-3xl">
          claude.ai with Extended Thinking mode
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-12 flex-1 min-h-0">
        {/* Left: The actual prompt and thinking */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col min-h-0"
        >
          {/* The initial prompt */}
          <motion.div variants={staggerItem} className="mb-6">
            <h3 className="font-display text-2xl font-semibold text-text-primary mb-4 lg:text-3xl">
              The Seed Prompt
            </h3>
            <div
              className="p-6 rounded-xl font-mono text-lg leading-relaxed lg:text-xl"
              style={{
                backgroundColor: theme.colors.terminalBlack,
                border: `1px solid ${theme.colors.gridLine}`,
              }}
            >
              <p className="text-text-muted italic mb-4"># User message to claude.ai:</p>
              <p style={{ color: theme.colors.textPrimary }}>
                "I'm thinking of a project using <span style={{ color: theme.colors.neonCyan }}>LineageOS</span> phones
                as an open source replacement for Alexa with{' '}
                <span style={{ color: theme.colors.coral }}>Home Assistant</span> and{' '}
                <span style={{ color: theme.colors.electricPurple }}>Claude</span>. Voice activation with{' '}
                <span style={{ color: theme.colors.successGreen }}>no data sent while not engaged</span>.
                Help me plan it out."
              </p>
            </div>
          </motion.div>

          {/* Claude's extended thinking - condensed view */}
          <motion.div variants={staggerItem} className="flex-1 min-h-0">
            <h3 className="font-display text-2xl font-semibold text-text-primary mb-4 lg:text-3xl">
              Extended Thinking Output
            </h3>
            <div
              className="p-6 rounded-xl font-mono leading-relaxed h-full overflow-hidden"
              style={{
                backgroundColor: theme.colors.terminalBlack,
                border: `1px solid ${theme.colors.gridLine}`,
              }}
            >
              <p className="mb-4 text-lg lg:text-xl" style={{ color: theme.colors.electricPurple }}>
                # Claude surveyed existing solutions...
              </p>
              <div className="mb-6 text-text-muted text-base lg:text-lg space-y-1">
                <p><span style={{ color: theme.colors.neonCyan }}>→</span> Home Assistant Voice PE (ESP32, limited)</p>
                <p><span style={{ color: theme.colors.neonCyan }}>→</span> ViewAssist (hacky Termux setup)</p>
                <p><span style={{ color: theme.colors.neonCyan }}>→</span> Willow (ESP32, no screen depth)</p>
                <p><span style={{ color: theme.colors.coral }}>✗</span> Nobody doing Claude + LineageOS + privacy-first</p>
              </div>

              <p className="mb-4 text-lg lg:text-xl" style={{ color: theme.colors.electricPurple }}>
                # Then designed the architecture...
              </p>
              <pre className="text-sm lg:text-base text-text-muted mb-6 leading-tight">
{`┌───────────────────────────────────────┐
│         HAVEN SERVER                  │
│  ┌─────────────────────────────────┐  │
│  │   Agent Orchestrator            │  │
│  │   (Claude + MCP Tools)          │  │
│  └─────────────────────────────────┘  │
│  ┌─────────────────────────────────┐  │
│  │   Voice Pipeline                │  │
│  │   (faster-whisper + Piper)      │  │
│  └─────────────────────────────────┘  │
└──────────────────┬────────────────────┘
                   │ MQTT
    ┌──────────────┴──────────────┐
    ▼                             ▼
 [Living Room] 📱           [Kitchen] 📺`}
              </pre>

              <p className="mb-3 text-lg lg:text-xl" style={{ color: theme.colors.electricPurple }}>
                # Key decisions made:
              </p>
              <div className="text-base lg:text-lg space-y-2">
                <p><span style={{ color: theme.colors.successGreen }}>✓</span> Native Kotlin (not React Native)</p>
                <p><span style={{ color: theme.colors.successGreen }}>✓</span> MCP-first skill architecture</p>
                <p><span style={{ color: theme.colors.successGreen }}>✓</span> MQTT for device communication</p>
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
            className="p-6 rounded-xl border mb-6"
            style={{
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.gridLine,
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-mono text-lg text-text-muted lg:text-xl">
                Output: project-haven-plan.md
              </h3>
              <span
                className="font-mono text-3xl font-bold lg:text-4xl"
                style={{ color: theme.colors.electricPurple }}
              >
                2,400 words
              </span>
            </div>

            {/* Section breakdown */}
            <div className="space-y-3">
              {outputSections.map((section, index) => (
                <motion.div
                  key={section.name}
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                  className="flex items-center gap-4"
                >
                  <div
                    className="h-3 rounded-full"
                    style={{
                      width: `${(section.lines / 280) * 100}%`,
                      backgroundColor: theme.colors.electricPurple,
                      opacity: 0.3 + (index * 0.1),
                    }}
                  />
                  <span className="text-base text-text-muted whitespace-nowrap lg:text-lg">
                    {section.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Why claude.ai */}
          <motion.div variants={staggerItem} className="flex-1">
            <h3 className="font-display text-2xl font-semibold text-text-primary mb-5 lg:text-3xl">
              Why claude.ai for Brainstorming?
            </h3>

            <div className="space-y-4">
              {[
                {
                  icon: '🧠',
                  title: 'Extended Thinking',
                  desc: 'Deep reasoning about architecture and trade-offs',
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
                  className="flex items-start gap-4 p-4 rounded-xl"
                  style={{ backgroundColor: theme.colors.surface }}
                >
                  <span className="text-3xl lg:text-4xl">{item.icon}</span>
                  <div>
                    <span className="font-semibold text-text-primary text-lg lg:text-xl">{item.title}</span>
                    <p className="text-base text-text-muted lg:text-lg">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Key insight */}
          <motion.div
            variants={staggerItem}
            className="mt-6 p-5 rounded-xl border-l-4"
            style={{
              borderColor: theme.colors.electricPurple,
              backgroundColor: `${theme.colors.electricPurple}10`,
            }}
          >
            <p className="text-lg text-text-muted lg:text-xl">
              <span className="font-semibold text-text-primary">The key insight:</span> Brainstorm
              on claude.ai, then <em>hand off</em> the artifact to Claude Code for implementation.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
