import { motion } from 'motion/react';
import { Code, Server, Microphone } from 'iconoir-react';
import { PhaseHeader } from '@/components/PhaseHeader';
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
        className="shrink-0 mb-5"
      >
        <PhaseHeader
          phase={8}
          title="The Payoff"
          color={theme.colors.neonCyan}
          size="lg"
          rightSlot={(
            <div className="text-right">
              <p className="text-base text-text-muted">Implementation time</p>
              <p className="text-3xl font-display font-bold" style={{ color: theme.colors.neonCyan }}>
                ~1.5 hours
              </p>
            </div>
          )}
        />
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

        {/* Column 2: MCP Stack */}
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
              MCP Stack
            </h3>
          </div>
          <div className="space-y-4 flex-1">
            <div>
              <p className="font-mono text-lg" style={{ color: theme.colors.neonCyan }}>haven-mcp</p>
              <p className="text-base text-text-muted">Framework + @tool decorator</p>
            </div>
            <div>
              <p className="font-mono text-lg" style={{ color: theme.colors.coral }}>haven-core-mcp</p>
              <p className="text-base text-text-muted">8 core tools, device orchestration</p>
            </div>
            <div>
              <p className="font-mono text-lg" style={{ color: theme.colors.electricPurple }}>haven-mqtt</p>
              <p className="text-base text-text-muted">Async MQTT client + reconnection</p>
            </div>
          </div>
          <div className="mt-auto pt-4 border-t border-grid-line">
            <p className="text-base text-text-muted">MCP-first tooling for every agent</p>
          </div>
        </motion.div>

        {/* Column 3: Core Services */}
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
              Core Services
            </h3>
          </div>
          <div className="space-y-4 flex-1">
            <div>
              <p className="font-mono text-lg" style={{ color: theme.colors.coral }}>haven-server</p>
              <p className="text-base text-text-muted">FastAPI + Claude integration</p>
              <p className="text-sm text-text-muted mt-1">Auth, sessions, real-time WebSocket</p>
            </div>
            <div>
              <p className="font-mono text-lg" style={{ color: theme.colors.electricPurple }}>agent-orchestrator</p>
              <p className="text-base text-text-muted">Claude tool-use loop + routing</p>
              <p className="text-sm text-text-muted mt-1">Parallel agent coordination</p>
            </div>
            <div>
              <p className="font-mono text-lg" style={{ color: theme.colors.neonCyan }}>database layer</p>
              <p className="text-base text-text-muted">SQLAlchemy async + asyncpg</p>
              <p className="text-sm text-text-muted mt-1">Local-first data persistence</p>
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
          <span className="text-base text-text-muted">Core packages:</span>
          {['haven-mcp', 'haven-mqtt', 'haven-stt', 'haven-tts', 'haven-core-mcp'].map((pkg) => (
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
            <span className="font-mono text-3xl font-bold" style={{ color: theme.colors.neonCyan }}>4,860</span>
            <span className="text-lg text-text-muted">lines</span>
          </div>
          <div className="w-px h-6 bg-grid-line" />
          <div className="flex items-center gap-2">
            <span className="font-mono text-3xl font-bold" style={{ color: theme.colors.electricPurple }}>55+</span>
            <span className="text-lg text-text-muted">tests</span>
          </div>
          <div className="w-px h-6 bg-grid-line" />
          <div className="flex items-center gap-2">
            <span className="font-mono text-3xl font-bold" style={{ color: theme.colors.coral }}>9</span>
            <span className="text-lg text-text-muted">components</span>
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
              ],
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
