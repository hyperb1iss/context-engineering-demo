import { motion } from 'motion/react';
import { AgentSwarm } from '@/components/AgentSwarm';
import { ClaudeCodeMock } from '@/components/ClaudeCodeMock';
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
    <div className="slide-content relative overflow-hidden">
      {/* Agent swarm background - full bleed */}
      <div className="absolute inset-0 opacity-40">
        <AgentSwarm isActive={true} />
      </div>

      <div className="relative z-10 slide-columns h-full">
        {/* Left: Claude spawning agents */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={springs.smooth}
          className="flex flex-col gap-6"
        >
          <ClaudeCodeMock
            messages={mockMessages}
            tasks={tasks}
            projectPath="~/dev/haven"
            branch="main"
            model="Opus 4.5"
            tokens="45.2K"
            className="w-full"
          />

          {/* Wave breakdown */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 gap-3"
          >
            {waves.map((wave) => (
              <motion.div
                key={wave.name}
                variants={staggerItem}
                className="rounded-lg border border-grid-line bg-terminal-black/80 p-3"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-lg font-bold text-neon-cyan">{wave.count}</span>
                  <span className="font-display text-sm text-text-primary">{wave.name}</span>
                </div>
                <p className="text-xs text-text-muted">{wave.examples}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Big stats and title */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center items-end text-right"
        >
          <motion.div variants={staggerItem}>
            <div className="mb-2 flex items-center justify-end gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full font-mono font-bold"
                style={{
                  backgroundColor: `${theme.colors.electricPurple}20`,
                  color: theme.colors.electricPurple,
                  boxShadow: `0 0 20px ${theme.colors.electricPurple}40`,
                }}
              >
                4
              </span>
              <span className="font-mono text-sm uppercase tracking-widest text-text-muted">
                Phase Four
              </span>
            </div>
            <h2 className="slide-title gradient-text text-glow-cyan">The Research Swarm</h2>
            <p className="slide-subtitle">Parallel agents gathering state-of-the-art intel</p>
          </motion.div>

          {/* Big stats */}
          <motion.div variants={staggerItem} className="mt-12 space-y-8">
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
            className="mt-8 rounded-lg px-6 py-3 border"
            style={{
              borderColor: theme.colors.successGreen,
              backgroundColor: `${theme.colors.successGreen}10`,
            }}
          >
            <p className="font-mono">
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
