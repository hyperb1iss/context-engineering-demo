import { motion } from 'motion/react';
import { AgentSwarm } from '@/components/AgentSwarm';
import { ClaudeCodeMock } from '@/components/ClaudeCodeMock';
import { PhaseHeader } from '@/components/PhaseHeader';
import { StatCounter } from '@/components/StatCounter';
import { springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

const mockMessages = [
  {
    type: 'user' as const,
    content: 'spin up a bunch of subagents for mass data gathering...',
  },
  {
    type: 'assistant' as const,
    content: 'Spawning parallel research agents across all technology areas...',
    status: 'complete' as const,
  },
  {
    type: 'tool' as const,
    toolName: 'Task',
    content: 'Research faster-whisper STT',
  },
  {
    type: 'tool' as const,
    toolName: 'Task',
    content: 'Research Piper TTS',
  },
  {
    type: 'tool' as const,
    toolName: 'Task',
    content: 'Research openWakeWord',
  },
  {
    type: 'tool' as const,
    toolName: 'Task',
    content: 'Research Jetpack Compose',
  },
  {
    type: 'tool' as const,
    toolName: 'Task',
    content: 'Research Oboe audio',
  },
  {
    type: 'tool' as const,
    toolName: 'Task',
    content: '...15 more agents spawning',
  },
];

const tasks = [
  { id: 1, title: 'Research faster-whisper', status: 'completed' as const },
  { id: 2, title: 'Research Piper TTS', status: 'completed' as const },
  { id: 3, title: 'Research openWakeWord', status: 'completed' as const },
  { id: 4, title: 'Research MQTT architecture', status: 'in_progress' as const },
  { id: 5, title: 'Research Jetpack Compose', status: 'in_progress' as const },
  { id: 6, title: 'Research Home Assistant', status: 'pending' as const },
];

const waves = [
  { name: 'Foundation', count: 6, examples: 'conventions, MCP, MQTT' },
  { name: 'Voice Pipeline', count: 8, examples: 'Whisper, Piper, VAD' },
  { name: 'Platform', count: 6, examples: 'Compose, Oboe, Next.js' },
  { name: 'Infrastructure', count: '10+', examples: 'Docker, Postgres, Redis' },
];

export function SwarmSlide() {
  return (
    <div className="slide-content relative overflow-hidden pb-16">
      {/* Agent swarm background - full bleed */}
      <div className="absolute inset-0 opacity-55">
        <AgentSwarm isActive={true} />
      </div>

      {/* Flow line accent */}
      <motion.div
        className="pointer-events-none absolute left-[40%] top-1/2 h-[2px] w-[55%]"
        style={{
          background: `linear-gradient(90deg, transparent, ${theme.colors.neonCyan}60, ${theme.colors.electricPurple}60, transparent)`,
        }}
        animate={{ opacity: [0.2, 0.6, 0.2], scaleX: [0.9, 1.05, 0.9] }}
        transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
      />

      <div className="relative z-10 grid h-full grid-cols-2 gap-12 items-stretch">
        {/* Left: Claude spawning agents */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={springs.smooth}
          className="flex flex-col gap-6 h-full min-h-0"
        >
          <ClaudeCodeMock
            messages={mockMessages}
            tasks={tasks}
            projectPath="~/dev/haven"
            branch="main"
            model="Opus 4.5"
            tokens="45.2K"
            className="w-full flex-1 min-h-0"
            fontSize="base"
          />

          {/* Wave breakdown */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 gap-4"
          >
            {waves.map((wave) => (
              <motion.div
                key={wave.name}
                variants={staggerItem}
                className="rounded-xl border border-grid-line bg-terminal-black/80 p-4"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xl font-bold text-neon-cyan">{wave.count}</span>
                  <span className="font-display text-base text-text-primary">{wave.name}</span>
                </div>
                <p className="text-sm text-text-muted">{wave.examples}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Big stats and title */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-between items-end text-right h-full"
        >
          <motion.div variants={staggerItem}>
            <PhaseHeader
              phase={4}
              title="The Research Swarm"
              subtitle="Parallel agents gathering state-of-the-art intel"
              color={theme.colors.electricPurple}
              align="right"
              titleClassName="gradient-text text-glow-cyan text-6xl"
              subtitleClassName="text-2xl"
            />
          </motion.div>

          {/* Big stats */}
          <motion.div variants={staggerItem} className="space-y-8">
            <div className="text-right">
              <StatCounter value="20+" label="Parallel Agents" color="purple" />
            </div>
            <div className="text-right">
              <StatCounter value={80} label="Research Documents" color="cyan" />
            </div>
            <div className="text-right">
              <StatCounter value="175K" label="Lines of Research" color="coral" />
            </div>
          </motion.div>

          {/* Time callout */}
          <motion.div
            variants={staggerItem}
            className="rounded-2xl px-6 py-4 border"
            style={{
              borderColor: theme.colors.successGreen,
              backgroundColor: `${theme.colors.successGreen}10`,
            }}
          >
            <p className="font-mono text-lg">
              <span className="text-success-green">~60 minutes</span>
              <span className="text-text-muted"> → comprehensive research complete</span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default SwarmSlide;
