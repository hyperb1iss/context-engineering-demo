import { motion } from 'motion/react';
import { Folder, GitBranch } from 'iconoir-react';
import { PhaseHeader } from '@/components/PhaseHeader';
import { theme } from '@/lib/theme';
import { springs, snapIn } from '@/lib/animations';

/**
 * The Payoff - Phase 8
 * Shows Day 1 progress - what's been scaffolded, not finished.
 * Real file tree from ~/dev/haven
 */
export function PayoffSlide() {
  return (
    <div className="slide-content flex flex-col h-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full blur-[200px] opacity-15"
          style={{ backgroundColor: theme.colors.neonCyan }}
        />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="shrink-0 mb-4"
      >
        <PhaseHeader
          phase={8}
          title="The Payoff"
          color={theme.colors.neonCyan}
          size="lg"
          rightSlot={
            <div className="text-right">
              <p className="text-lg text-text-muted">Day 1 scaffolding</p>
              <p className="text-3xl font-display font-bold" style={{ color: theme.colors.electricYellow }}>
                Still building...
              </p>
            </div>
          }
        />
      </motion.div>

      {/* Main content - file tree + stats */}
      <div className="flex-1 grid grid-cols-5 gap-6 min-h-0 mb-4">
        {/* Left: File Tree (3 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="col-span-3 rounded-2xl p-5 overflow-hidden"
          style={{
            backgroundColor: theme.colors.terminalBlack,
            border: `1px solid ${theme.colors.gridLine}`,
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Folder width={24} height={24} color={theme.colors.neonCyan} strokeWidth={2} />
            <span className="font-mono text-lg" style={{ color: theme.colors.neonCyan }}>~/dev/haven</span>
          </div>

          <pre className="font-mono text-base leading-relaxed overflow-auto" style={{ color: theme.colors.textMuted }}>
{`├── apps/
│   ├── `}<span style={{ color: theme.colors.coral }}>server/</span>{`          `}<span style={{ color: theme.colors.textMuted }}>← FastAPI + Claude SDK</span>{`
│   │   └── src/haven/
│   │       ├── agent/       `}<span style={{ color: theme.colors.electricPurple }}>orchestrator, prompts</span>{`
│   │       ├── voice/       `}<span style={{ color: theme.colors.electricPurple }}>pipeline, state machine</span>{`
│   │       ├── auth/        `}<span style={{ color: theme.colors.textMuted }}>JWT + Argon2</span>{`
│   │       ├── devices/     `}<span style={{ color: theme.colors.textMuted }}>CRUD + control</span>{`
│   │       └── realtime/    `}<span style={{ color: theme.colors.textMuted }}>WebSocket</span>{`
│   ├── `}<span style={{ color: theme.colors.coral }}>web/</span>{`             `}<span style={{ color: theme.colors.textMuted }}>← Next.js 16 dashboard</span>{`
│   └── android/         `}<span style={{ color: theme.colors.textMuted }}>(stub)</span>{`
│
├── packages/python/
│   ├── `}<span style={{ color: theme.colors.neonCyan }}>haven-core</span>{`       `}<span style={{ color: theme.colors.textMuted }}>models, Result types</span>{`
│   ├── `}<span style={{ color: theme.colors.neonCyan }}>haven-mcp</span>{`        `}<span style={{ color: theme.colors.textMuted }}>framework + @tool</span>{`
│   ├── `}<span style={{ color: theme.colors.neonCyan }}>haven-mqtt</span>{`       `}<span style={{ color: theme.colors.textMuted }}>async client</span>{`
│   ├── `}<span style={{ color: theme.colors.neonCyan }}>haven-hass</span>{`       `}<span style={{ color: theme.colors.textMuted }}>Home Assistant WS</span>{`
│   ├── `}<span style={{ color: theme.colors.neonCyan }}>haven-redis</span>{`      `}<span style={{ color: theme.colors.textMuted }}>caching layer</span>{`
│   ├── `}<span style={{ color: theme.colors.neonCyan }}>haven-stt</span>{`        `}<span style={{ color: theme.colors.textMuted }}>faster-whisper</span>{`
│   ├── `}<span style={{ color: theme.colors.neonCyan }}>haven-tts</span>{`        `}<span style={{ color: theme.colors.textMuted }}>Piper synthesis</span>{`
│   └── `}<span style={{ color: theme.colors.neonCyan }}>haven-vad</span>{`        `}<span style={{ color: theme.colors.textMuted }}>voice activity</span>{`
│
├── mcp-servers/
│   ├── `}<span style={{ color: theme.colors.electricPurple }}>haven-core</span>{`       `}<span style={{ color: theme.colors.textMuted }}>rooms, devices, timers</span>{`
│   ├── `}<span style={{ color: theme.colors.electricPurple }}>haven-ha</span>{`         `}<span style={{ color: theme.colors.textMuted }}>Home Assistant bridge</span>{`
│   └── `}<span style={{ color: theme.colors.electricPurple }}>haven-memory</span>{`     `}<span style={{ color: theme.colors.textMuted }}>conversational memory</span>{`
│
└── docs/
    ├── plans/           `}<span style={{ color: theme.colors.successGreen }}>project-haven-plan.md</span>{`
    ├── research/        `}<span style={{ color: theme.colors.textMuted }}>deep dive outputs</span>{`
    └── specs/           `}<span style={{ color: theme.colors.textMuted }}>component specs</span>
          </pre>
        </motion.div>

        {/* Right: Stats (2 cols) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-2 flex flex-col gap-4"
        >
          {/* Momentum */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, ...springs.smooth }}
            whileHover={{ scale: 1.01 }}
            className="rounded-2xl p-6 card-hover cursor-default"
            style={{
              backgroundColor: `${theme.colors.neonCyan}10`,
              border: `1px solid ${theme.colors.neonCyan}30`,
            }}
          >
            <p className="font-mono text-xs uppercase tracking-widest text-text-muted">Momentum</p>
            <p className="font-display text-3xl text-text-primary mt-2">
              Production-grade scaffolding in a single day.
            </p>
            <div className="mt-4 flex items-center gap-4">
              <motion.span
                variants={snapIn}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.5 }}
                className="font-mono text-4xl font-bold"
                style={{ color: theme.colors.neonCyan }}
              >
                6h
              </motion.span>
              <span className="text-text-muted text-lg">from plan to foundation</span>
            </div>
          </motion.div>

          {/* Big stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, ...springs.smooth }}
            whileHover={{ scale: 1.01 }}
            className="rounded-2xl p-6 flex-1 card-hover cursor-default"
            style={{
              backgroundColor: theme.colors.surface,
              border: `1px solid ${theme.colors.neonCyan}30`,
            }}
          >
            <h3 className="font-display text-2xl font-semibold mb-4" style={{ color: theme.colors.neonCyan }}>
              Day 1 Numbers
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Lines of code', value: '37K', color: theme.colors.neonCyan, delay: 0.6 },
                { label: 'Source files', value: '171', color: theme.colors.electricPurple, delay: 0.7 },
                { label: 'Python packages', value: '8', color: theme.colors.coral, delay: 0.8 },
                { label: 'MCP servers', value: '3', color: theme.colors.successGreen, delay: 0.9 },
              ].map((stat) => (
                <div key={stat.label} className="flex items-baseline justify-between">
                  <span className="text-text-muted text-xl">{stat.label}</span>
                  <motion.span
                    variants={snapIn}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: stat.delay }}
                    className="font-mono text-5xl font-bold"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </motion.span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, ...springs.smooth }}
            whileHover={{ scale: 1.01 }}
            className="rounded-2xl p-6 card-hover cursor-default"
            style={{
              backgroundColor: `${theme.colors.electricYellow}10`,
              border: `1px solid ${theme.colors.electricYellow}30`,
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <GitBranch width={24} height={24} color={theme.colors.electricYellow} strokeWidth={2} />
              <span className="font-display text-2xl font-semibold" style={{ color: theme.colors.electricYellow }}>
                Status: In Progress
              </span>
            </div>
            <ul className="space-y-2 text-lg">
              {[
                { icon: '✓', color: theme.colors.successGreen, text: 'Core architecture scaffolded', muted: true },
                { icon: '✓', color: theme.colors.successGreen, text: 'MCP framework + servers', muted: true },
                { icon: '✓', color: theme.colors.successGreen, text: 'Voice pipeline design', muted: true },
                { icon: '→', color: theme.colors.electricYellow, text: 'Integration testing', muted: false },
                { icon: '→', color: theme.colors.electricYellow, text: 'Android client', muted: false },
              ].map((item, i) => (
                <motion.li
                  key={item.text}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.0 + i * 0.08, ...springs.snappy }}
                  className="flex items-center gap-2"
                >
                  <span style={{ color: item.color }}>{item.icon}</span>
                  <span className={item.muted ? 'text-text-muted' : 'text-text-primary'}>{item.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom message */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="shrink-0 text-center"
      >
        <p className="text-xl text-text-muted">
          <span style={{ color: theme.colors.electricPurple }} className="font-semibold">~8 hours of context engineering</span>
          {' → '}
          <span style={{ color: theme.colors.neonCyan }} className="font-semibold">solid foundation to build on</span>
        </p>
      </motion.div>
    </div>
  );
}

export default PayoffSlide;
