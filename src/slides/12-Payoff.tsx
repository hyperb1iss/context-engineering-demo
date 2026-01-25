import { motion } from 'motion/react';
import { Code, Server, Microphone } from 'iconoir-react';
import { theme } from '@/lib/theme';

/**
 * The Payoff - Phase 8
 * Shows what ACTUALLY got built - concrete deliverables, not abstract numbers.
 */
export function PayoffSlide() {
  return (
    <div className="slide-content flex flex-col h-full overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full blur-[150px] opacity-20"
          style={{ backgroundColor: theme.colors.neonCyan }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full blur-[150px] opacity-20"
          style={{ backgroundColor: theme.colors.successGreen }}
        />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="shrink-0 mb-5 flex items-center justify-between"
      >
        <div className="flex items-center gap-5">
          <span
            className="flex h-14 w-14 items-center justify-center rounded-2xl font-mono text-2xl font-bold"
            style={{
              backgroundColor: `${theme.colors.neonCyan}20`,
              color: theme.colors.neonCyan,
              boxShadow: `0 0 40px ${theme.colors.neonCyan}30`,
            }}
          >
            8
          </span>
          <div>
            <p className="font-mono text-base uppercase tracking-[0.2em] mb-1" style={{ color: theme.colors.neonCyan }}>
              Phase Eight
            </p>
            <h2 className="font-display text-5xl font-bold text-text-primary">
              The Payoff
            </h2>
          </div>
        </div>
        <div className="text-right">
          <p className="text-base text-text-muted">Implementation time</p>
          <p className="text-3xl font-display font-bold" style={{ color: theme.colors.neonCyan }}>
            ~3.5 hours
          </p>
        </div>
      </motion.div>

      {/* Main content - what got built */}
      <div className="flex-1 grid grid-cols-3 gap-5 min-h-0">
        {/* Column 1: Voice Pipeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl p-5 flex flex-col"
          style={{
            backgroundColor: theme.colors.surface,
            border: `1px solid ${theme.colors.electricPurple}40`,
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Microphone width={28} height={28} color={theme.colors.electricPurple} strokeWidth={2} />
            <h3 className="font-display text-2xl font-semibold" style={{ color: theme.colors.electricPurple }}>
              Voice Pipeline
            </h3>
          </div>
          <div className="space-y-3 text-lg">
            <div className="flex items-center gap-3">
              <span className="font-mono text-base px-2 py-1 rounded" style={{ backgroundColor: theme.colors.terminalBlack, color: theme.colors.neonCyan }}>haven-stt</span>
              <span className="text-text-muted">faster-whisper</span>
            </div>
            <div className="text-text-muted text-center">↓</div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-base px-2 py-1 rounded" style={{ backgroundColor: theme.colors.terminalBlack, color: theme.colors.electricPurple }}>orchestrator</span>
              <span className="text-text-muted">Claude agent</span>
            </div>
            <div className="text-text-muted text-center">↓</div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-base px-2 py-1 rounded" style={{ backgroundColor: theme.colors.terminalBlack, color: theme.colors.coral }}>haven-tts</span>
              <span className="text-text-muted">Piper synthesis</span>
            </div>
          </div>
          <div className="mt-auto pt-4 border-t border-grid-line">
            <p className="text-base text-text-muted">State machine: IDLE → LISTENING → PROCESSING → SPEAKING</p>
          </div>
        </motion.div>

        {/* Column 2: MCP Servers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl p-5 flex flex-col"
          style={{
            backgroundColor: theme.colors.surface,
            border: `1px solid ${theme.colors.neonCyan}40`,
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Server width={28} height={28} color={theme.colors.neonCyan} strokeWidth={2} />
            <h3 className="font-display text-2xl font-semibold" style={{ color: theme.colors.neonCyan }}>
              3 MCP Servers
            </h3>
          </div>
          <div className="space-y-4 flex-1">
            <div>
              <p className="font-mono text-lg" style={{ color: theme.colors.neonCyan }}>haven-core-mcp</p>
              <p className="text-base text-text-muted">Rooms, devices, timers, announcements</p>
            </div>
            <div>
              <p className="font-mono text-lg" style={{ color: theme.colors.coral }}>haven-ha-mcp</p>
              <p className="text-base text-text-muted">Home Assistant with entity caching</p>
            </div>
            <div>
              <p className="font-mono text-lg" style={{ color: theme.colors.electricPurple }}>haven-memory-mcp</p>
              <p className="text-base text-text-muted">Conversational memory + search</p>
            </div>
          </div>
          <div className="mt-auto pt-4 border-t border-grid-line">
            <p className="text-base text-text-muted">Built on <span style={{ color: theme.colors.neonCyan }}>haven-mcp</span> framework</p>
          </div>
        </motion.div>

        {/* Column 3: Apps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl p-5 flex flex-col"
          style={{
            backgroundColor: theme.colors.surface,
            border: `1px solid ${theme.colors.coral}40`,
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Code width={28} height={28} color={theme.colors.coral} strokeWidth={2} />
            <h3 className="font-display text-2xl font-semibold" style={{ color: theme.colors.coral }}>
              Full-Stack Apps
            </h3>
          </div>
          <div className="space-y-4 flex-1">
            <div>
              <p className="font-mono text-lg" style={{ color: theme.colors.coral }}>apps/web</p>
              <p className="text-base text-text-muted">Next.js 16 + React 19 dashboard</p>
              <p className="text-sm text-text-muted mt-1">Device controls, automation builder</p>
            </div>
            <div>
              <p className="font-mono text-lg" style={{ color: theme.colors.electricPurple }}>apps/server</p>
              <p className="text-base text-text-muted">FastAPI + Claude SDK backend</p>
              <p className="text-sm text-text-muted mt-1">Auth, sessions, real-time WebSocket</p>
            </div>
          </div>
          <div className="mt-auto pt-4 border-t border-grid-line">
            <p className="text-base text-text-muted">Monorepo: pnpm + uv + moonrepo</p>
          </div>
        </motion.div>
      </div>

      {/* Bottom row: Python packages + stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="shrink-0 mt-5 mb-4"
      >
        {/* Python packages strip */}
        <div className="flex items-center gap-3 mb-4 flex-wrap justify-center">
          <span className="text-base text-text-muted">7 Python packages:</span>
          {['haven-core', 'haven-mcp', 'haven-mqtt', 'haven-redis', 'haven-hass', 'haven-stt', 'haven-tts'].map((pkg) => (
            <span
              key={pkg}
              className="font-mono text-sm px-2 py-1 rounded"
              style={{ backgroundColor: theme.colors.terminalBlack, color: theme.colors.successGreen }}
            >
              {pkg}
            </span>
          ))}
        </div>

        {/* Final stats line */}
        <div className="flex items-center justify-center gap-10">
          <div className="flex items-center gap-2">
            <span className="font-mono text-3xl font-bold" style={{ color: theme.colors.neonCyan }}>35K+</span>
            <span className="text-lg text-text-muted">lines</span>
          </div>
          <div className="w-px h-6 bg-grid-line" />
          <div className="flex items-center gap-2">
            <span className="font-mono text-3xl font-bold" style={{ color: theme.colors.electricPurple }}>166</span>
            <span className="text-lg text-text-muted">files</span>
          </div>
          <div className="w-px h-6 bg-grid-line" />
          <motion.div
            className="flex items-center gap-2 px-4 py-2 rounded-lg"
            style={{
              backgroundColor: `${theme.colors.successGreen}15`,
              border: `1px solid ${theme.colors.successGreen}40`,
            }}
            animate={{
              boxShadow: [
                `0 0 10px ${theme.colors.successGreen}20`,
                `0 0 30px ${theme.colors.successGreen}40`,
                `0 0 10px ${theme.colors.successGreen}20`,
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="font-mono text-3xl font-bold" style={{ color: theme.colors.successGreen }}>ZERO</span>
            <span className="text-lg" style={{ color: theme.colors.successGreen }}>rework</span>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default PayoffSlide;
