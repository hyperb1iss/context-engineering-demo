import { Folder, GitBranch } from 'iconoir-react';
import { motion } from 'motion/react';
import { PhaseHeader } from '@/components/PhaseHeader';
import { Starfield } from '@/components/Starfield';
import { snapIn, springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * The Payoff - Phase 8
 * Shows Day 1 progress - what's been scaffolded, not finished.
 * Real file tree from ~/dev/haven
 */
export function PayoffSlide() {
  return (
    <div className="slide-content flex flex-col h-full">
      {/* ═══ CELEBRATORY BACKGROUND ═══ */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Multiple gradient orbs for depth */}
        <motion.div
          className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full blur-[180px]"
          style={{ backgroundColor: theme.colors.neonCyan }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.2, 0.12] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[150px]"
          style={{ backgroundColor: theme.colors.electricPurple }}
          animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        <motion.div
          className="absolute top-1/2 right-1/3 w-[300px] h-[300px] rounded-full blur-[120px]"
          style={{ backgroundColor: theme.colors.successGreen }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        />

        {/* Starfield for celebration */}
        <Starfield count={40} className="opacity-50" />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="shrink-0 mb-4 relative z-10"
      >
        <PhaseHeader
          phase={8}
          title="The Payoff"
          subtitle="What a single day of context engineering actually produces"
          color={theme.colors.neonCyan}
          size="lg"
          rightSlot={
            <div className="text-right">
              <p className="text-lg text-text-muted">Day 1 scaffolding</p>
              <motion.p
                className="text-3xl font-display font-bold"
                style={{ color: theme.colors.electricYellow }}
                animate={{ opacity: [1, 0.7, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                Still building...
              </motion.p>
            </div>
          }
        />
      </motion.div>

      {/* Main content - file tree + stats */}
      <div className="flex-1 grid grid-cols-5 gap-6 min-h-0 mb-4 relative z-10">
        {/* Left: File Tree (3 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="col-span-3 rounded-2xl p-5 overflow-hidden"
          style={{
            backgroundColor: theme.colors.terminalBlack,
            border: `1px solid ${theme.colors.gridLine}`,
            boxShadow: `0 0 60px ${theme.colors.neonCyan}10`,
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Folder width={24} height={24} color={theme.colors.neonCyan} strokeWidth={2} />
            <span className="font-mono text-lg" style={{ color: theme.colors.neonCyan }}>
              ~/dev/haven
            </span>
          </div>

          <pre
            className="font-mono text-base leading-relaxed overflow-auto"
            style={{ color: theme.colors.textMuted }}
          >
            {`├── apps/
│   ├── `}
            <span style={{ color: theme.colors.coral }}>server/</span>
            {`          `}
            <span style={{ color: theme.colors.textMuted }}>← FastAPI + Claude SDK</span>
            {`
│   │   └── src/haven/
│   │       ├── agent/       `}
            <span style={{ color: theme.colors.electricPurple }}>orchestrator, prompts</span>
            {`
│   │       ├── voice/       `}
            <span style={{ color: theme.colors.electricPurple }}>pipeline, state machine</span>
            {`
│   │       ├── auth/        `}
            <span style={{ color: theme.colors.textMuted }}>JWT + Argon2</span>
            {`
│   │       ├── devices/     `}
            <span style={{ color: theme.colors.textMuted }}>CRUD + control</span>
            {`
│   │       ├── memory/      `}
            <span style={{ color: theme.colors.textMuted }}>conversation context</span>
            {`
│   │       ├── integrations/`}
            <span style={{ color: theme.colors.textMuted }}>HASS + external</span>
            {`
│   │       └── realtime/    `}
            <span style={{ color: theme.colors.textMuted }}>WebSocket</span>
            {`
│   ├── `}
            <span style={{ color: theme.colors.coral }}>web/</span>
            {`             `}
            <span style={{ color: theme.colors.textMuted }}>← Next.js dashboard</span>
            {`
│   └── `}
            <span style={{ color: theme.colors.coral }}>android/</span>
            {`         `}
            <span style={{ color: theme.colors.textMuted }}>← Kotlin + Jetpack Compose</span>
            {`
│
├── packages/python/
│   ├── `}
            <span style={{ color: theme.colors.neonCyan }}>haven-core</span>
            {`       `}
            <span style={{ color: theme.colors.textMuted }}>models, Result types</span>
            {`
│   ├── `}
            <span style={{ color: theme.colors.neonCyan }}>haven-mcp</span>
            {`        `}
            <span style={{ color: theme.colors.textMuted }}>framework + @tool</span>
            {`
│   ├── `}
            <span style={{ color: theme.colors.neonCyan }}>haven-mqtt</span>
            {`       `}
            <span style={{ color: theme.colors.textMuted }}>async client</span>
            {`
│   ├── `}
            <span style={{ color: theme.colors.neonCyan }}>haven-hass</span>
            {`       `}
            <span style={{ color: theme.colors.textMuted }}>Home Assistant WS</span>
            {`
│   ├── `}
            <span style={{ color: theme.colors.neonCyan }}>haven-redis</span>
            {`      `}
            <span style={{ color: theme.colors.textMuted }}>caching layer</span>
            {`
│   ├── `}
            <span style={{ color: theme.colors.neonCyan }}>haven-stt</span>
            {`        `}
            <span style={{ color: theme.colors.textMuted }}>faster-whisper</span>
            {`
│   ├── `}
            <span style={{ color: theme.colors.neonCyan }}>haven-tts</span>
            {`        `}
            <span style={{ color: theme.colors.textMuted }}>Piper synthesis</span>
            {`
│   └── `}
            <span style={{ color: theme.colors.neonCyan }}>haven-vad</span>
            {`        `}
            <span style={{ color: theme.colors.textMuted }}>voice activity</span>
            {`
│
├── mcp-servers/
│   ├── `}
            <span style={{ color: theme.colors.electricPurple }}>haven-core</span>
            {`       `}
            <span style={{ color: theme.colors.textMuted }}>rooms, devices, timers</span>
            {`
│   ├── `}
            <span style={{ color: theme.colors.electricPurple }}>haven-ha</span>
            {`         `}
            <span style={{ color: theme.colors.textMuted }}>Home Assistant bridge</span>
            {`
│   └── `}
            <span style={{ color: theme.colors.electricPurple }}>haven-memory</span>
            {`     `}
            <span style={{ color: theme.colors.textMuted }}>conversational memory</span>
            {`
│
├── docker/              `}
            <span style={{ color: theme.colors.textMuted }}>compose + mosquitto</span>
            {`
│
└── docs/
    ├── plans/           `}
            <span style={{ color: theme.colors.successGreen }}>project-haven-plan.md</span>
            {`
    ├── research/        `}
            <span style={{ color: theme.colors.textMuted }}>deep dive outputs</span>
            {`
    └── specs/           `}
            <span style={{ color: theme.colors.textMuted }}>component specs</span>
          </pre>
        </motion.div>

        {/* Right: Stats (2 cols) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-2 flex flex-col gap-4"
        >
          {/* Momentum - HERO CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, ...springs.smooth }}
            whileHover={{ scale: 1.02, boxShadow: `0 20px 60px ${theme.colors.neonCyan}30` }}
            className="rounded-2xl p-6 cursor-default relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${theme.colors.neonCyan}15, ${theme.colors.electricPurple}10)`,
              border: `2px solid ${theme.colors.neonCyan}40`,
              boxShadow: `0 0 40px ${theme.colors.neonCyan}20`,
            }}
          >
            {/* Glow orb inside card */}
            <div
              className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-40"
              style={{ backgroundColor: theme.colors.neonCyan }}
            />

            <p className="font-mono text-sm uppercase tracking-widest text-text-muted relative">
              Momentum
            </p>
            <p className="font-display text-3xl text-text-primary mt-2 relative">
              Production-grade scaffolding in a single day.
            </p>
            <div className="mt-5 flex items-baseline gap-4 relative">
              <motion.span
                variants={snapIn}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.5 }}
                className="font-display text-7xl font-black"
                style={{
                  background: `linear-gradient(135deg, ${theme.colors.neonCyan}, ${theme.colors.successGreen})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: `drop-shadow(0 0 20px ${theme.colors.neonCyan}60)`,
                }}
              >
                6h
              </motion.span>
              <span className="text-text-muted text-xl">from plan to foundation</span>
            </div>
          </motion.div>

          {/* Big stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, ...springs.smooth }}
            whileHover={{ scale: 1.01, boxShadow: `0 12px 40px ${theme.colors.electricPurple}20` }}
            className="rounded-2xl p-5 flex-1 cursor-default"
            style={{
              backgroundColor: theme.colors.surface,
              border: `1px solid ${theme.colors.neonCyan}30`,
            }}
          >
            <h3
              className="font-display text-2xl font-semibold mb-4"
              style={{ color: theme.colors.neonCyan }}
            >
              Day 1 Numbers
            </h3>
            <div className="space-y-3">
              {[
                { label: 'Lines of code', value: '47K', color: theme.colors.neonCyan, delay: 0.6 },
                {
                  label: 'Source files',
                  value: '200+',
                  color: theme.colors.electricPurple,
                  delay: 0.7,
                },
                { label: 'Python packages', value: '8', color: theme.colors.coral, delay: 0.8 },
                { label: 'MCP servers', value: '3', color: theme.colors.successGreen, delay: 0.9 },
              ].map(stat => (
                <div key={stat.label} className="flex items-baseline justify-between">
                  <span className="text-text-muted text-lg">{stat.label}</span>
                  <motion.span
                    variants={snapIn}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: stat.delay }}
                    className="font-mono text-4xl font-bold"
                    style={{
                      color: stat.color,
                      textShadow: `0 0 20px ${stat.color}50`,
                    }}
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
            whileHover={{ scale: 1.01, boxShadow: `0 12px 40px ${theme.colors.electricYellow}20` }}
            className="rounded-2xl p-5 cursor-default"
            style={{
              background: `linear-gradient(135deg, ${theme.colors.electricYellow}12, ${theme.colors.coral}08)`,
              border: `1px solid ${theme.colors.electricYellow}40`,
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <GitBranch
                  width={24}
                  height={24}
                  color={theme.colors.electricYellow}
                  strokeWidth={2}
                />
              </motion.div>
              <span
                className="font-display text-xl font-semibold"
                style={{ color: theme.colors.electricYellow }}
              >
                Status: In Progress
              </span>
            </div>
            <ul className="space-y-1.5 text-base">
              {[
                {
                  icon: '✓',
                  color: theme.colors.successGreen,
                  text: 'Core architecture scaffolded',
                  muted: true,
                },
                {
                  icon: '✓',
                  color: theme.colors.successGreen,
                  text: 'MCP framework + servers',
                  muted: true,
                },
                {
                  icon: '✓',
                  color: theme.colors.successGreen,
                  text: 'Voice pipeline design',
                  muted: true,
                },
                {
                  icon: '→',
                  color: theme.colors.electricYellow,
                  text: 'Integration testing',
                  muted: false,
                },
                {
                  icon: '→',
                  color: theme.colors.electricYellow,
                  text: 'Android client',
                  muted: false,
                },
              ].map((item, i) => (
                <motion.li
                  key={item.text}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.0 + i * 0.08, ...springs.snappy }}
                  className="flex items-center gap-2"
                >
                  <span style={{ color: item.color }}>{item.icon}</span>
                  <span className={item.muted ? 'text-text-muted' : 'text-text-primary'}>
                    {item.text}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom message - HERO TAGLINE */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="shrink-0 text-center relative z-10"
      >
        <p className="text-2xl">
          <motion.span
            style={{ color: theme.colors.electricPurple }}
            className="font-display font-bold"
            animate={{ opacity: [1, 0.8, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            ~6 hours of context engineering
          </motion.span>
          <span className="text-text-muted mx-3">→</span>
          <motion.span
            style={{ color: theme.colors.neonCyan }}
            className="font-display font-bold"
            animate={{ opacity: [1, 0.8, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          >
            solid foundation to build on
          </motion.span>
        </p>
      </motion.div>
    </div>
  );
}

export default PayoffSlide;
