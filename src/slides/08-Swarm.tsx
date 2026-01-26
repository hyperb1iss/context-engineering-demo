import { motion } from 'motion/react';
import { AgentSwarm } from '@/components/AgentSwarm';
import { ClaudeCodeMock } from '@/components/ClaudeCodeMock';
import { PhaseHeader } from '@/components/PhaseHeader';
import { StatCounter } from '@/components/StatCounter';
import { springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

const swarmMessages = [
  {
    type: 'user' as const,
    content: `hey we're kicking off a new project! chekout @docs/plans/project-haven-plan.md !! read the whole thing!! then let's spin up a bunch of subagents to do the following:

1. plan out both the android app and the server
2. plan out the ui for the server - we can use next.js for the web ui. we'll need to have a nice repo structure for all of this.
3. go review my project conventions in ~/dev/conventions for the different languages we'll be using
4. research the sota for all elements of the project

your task right now is mass data gathering. create all the markdown files you want. use many many agents to create a large research and ideation swarm. get information about the LATEST versions of all the software we'll be using. be sure to research the latest for EVERY package since your knowledge isn't fully current. use the astral uv/ruff/ty skills for python stuff. ask me any questions to fill in any gaps.  

we can integrate with hass using it's mcp, but i wonder if a dedicated integration is better? you can research that too.

get all the deets and docs and we can make sense of it all afterwards`,
  },
  {
    type: 'assistant' as const,
    content: `Ooh, Project Haven! I love it - Claude with a body, MCP-native, privacy-first. Let's spin up the research swarm! 🌟

First, a quick question before I unleash the agents:`,
    status: 'complete' as const,
  },
  {
    type: 'user' as const,
    content:
      'User has answered your questions: "What\'s your target minimum Android API level / device tier for Haven Voice/Display apps?"="API 33+ (Android 13)", "Any preference on monorepo tooling for the multi-language setup (Python server, Kotlin client, Next.js web)?"="i\'m digging moonrepo lately. check out ~/dev/sibyl for my moon setup there. nicer for multi language projects". You can now continue with the user\'s answers in mind.',
  },
  {
    type: 'assistant' as const,
    content: 'Moonrepo! Nice choice for polyglot. Let me check your Sibyl setup and conventions, then unleash the research swarm.',
    status: 'complete' as const,
  },
  {
    type: 'assistant' as const,
    content: 'Excellent! Got the lay of the land. Now let me unleash the research swarm! I\'ll spin up agents in parallel for different domains.',
    status: 'complete' as const,
  },
  { type: 'tool' as const, toolName: 'Task', content: 'Research Moonrepo polyglot setup' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research faster-whisper STT latest' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research Piper TTS latest' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research openWakeWord latest' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research MCP protocol latest' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research Jetpack Compose latest' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research Oboe Android audio' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research MQTT for IoT' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research Home Assistant integration' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research Graphiti memory graph' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research Next.js 15 latest' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research local LLM fallback options' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research FastAPI patterns' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research LineageOS device support' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research Claude API tool use' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research Kotlin Coroutines/Flow' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research Neo4j for knowledge graph' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research audio codecs for MQTT' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research voice assistant UI patterns' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research Python async patterns' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research Redis caching patterns' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research PostgreSQL patterns' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research Docker Compose patterns' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research Silero VAD' },
  { type: 'tool' as const, toolName: 'Task', content: 'Research RNNoise for noise suppression' },
  { type: 'result' as const, content: 'Agent "Research faster-whisper STT latest" completed' },
  { type: 'result' as const, content: 'Agent "Research Piper TTS latest" completed' },
  { type: 'result' as const, content: 'Agent "Research LineageOS device support" completed' },
  { type: 'result' as const, content: 'Agent "Research Claude API tool use" completed' },
];

const swarmTasks = [
  { id: 2, title: 'Research faster-whisper STT latest', status: 'completed' as const },
  { id: 3, title: 'Research Piper TTS latest', status: 'completed' as const },
  { id: 6, title: 'Research Jetpack Compose latest', status: 'completed' as const },
  { id: 7, title: 'Research Oboe Android audio', status: 'completed' as const },
  { id: 8, title: 'Research MQTT for IoT', status: 'completed' as const },
  { id: 15, title: 'Research Claude API tool use', status: 'completed' as const },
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
            messages={swarmMessages}
            tasks={swarmTasks}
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
