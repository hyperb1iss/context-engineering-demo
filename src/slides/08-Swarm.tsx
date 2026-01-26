import { motion } from 'motion/react';
import { AgentSwarm } from '@/components/AgentSwarm';
import { ConversationPlayer } from '@/components/ConversationPlayer';
import { PhaseHeader } from '@/components/PhaseHeader';
import { StatCounter } from '@/components/StatCounter';
import { useWidgetRegistration } from '@/hooks';
import { springs, staggerContainer, staggerItem } from '@/lib/animations';
import type { ConversationMessage } from '@/data/conversations';
import { theme } from '@/lib/theme';

const swarmConversation: ConversationMessage[] = [
  {
    type: 'user',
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
    type: 'assistant',
    content: `Ooh, Project Haven! I love it - Claude with a body, MCP-native, privacy-first. Let's spin up the research swarm! 🌟

First, a quick question before I unleash the agents:`,
  },
  {
    type: 'user',
    content:
      'User has answered your questions: "What\'s your target minimum Android API level / device tier for Haven Voice/Display apps?"="API 33+ (Android 13)", "Any preference on monorepo tooling for the multi-language setup (Python server, Kotlin client, Next.js web)?"="i\'m digging moonrepo lately. check out ~/dev/sibyl for my moon setup there. nicer for multi language projects". You can now continue with the user\'s answers in mind.',
  },
  {
    type: 'assistant',
    content: 'Moonrepo! Nice choice for polyglot. Let me check your Sibyl setup and conventions, then unleash the research swarm.',
  },
  {
    type: 'assistant',
    content: 'Excellent! Got the lay of the land. Now let me unleash the research swarm! I\'ll spin up agents in parallel for different domains.',
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmMoon',
    params: {
      description: 'Research Moonrepo polyglot setup',
      prompt: 'Research the latest moonrepo (moon.build) features and best practices for polyglot monorepos with Python + Kotlin + TypeScript.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmWhisper',
    params: {
      description: 'Research faster-whisper STT latest',
      prompt: 'Research faster-whisper (the STT/speech-to-text library) for Project Haven.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmPiper',
    params: {
      description: 'Research Piper TTS latest',
      prompt: 'Research Piper TTS for Project Haven - a local voice assistant.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmWake',
    params: {
      description: 'Research openWakeWord latest',
      prompt: 'Research openWakeWord for Project Haven wake word detection.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmMCP',
    params: {
      description: 'Research MCP protocol latest',
      prompt: 'Research Model Context Protocol (MCP) by Anthropic for Project Haven.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmCompose',
    params: {
      description: 'Research Jetpack Compose latest',
      prompt: 'Research Jetpack Compose for Project Haven Android apps (API 33+).',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmOboe',
    params: {
      description: 'Research Oboe Android audio',
      prompt: 'Research Oboe for low-latency Android audio in Project Haven.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmMQTT',
    params: {
      description: 'Research MQTT for IoT',
      prompt: 'Research MQTT for Project Haven\'s device communication.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmHASS',
    params: {
      description: 'Research Home Assistant integration',
      prompt: 'Research Home Assistant integration options for Project Haven.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmGraphiti',
    params: {
      description: 'Research Graphiti memory graph',
      prompt: 'Research Graphiti for Project Haven\'s long-term memory system.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmNext',
    params: {
      description: 'Research Next.js 15 latest',
      prompt: 'Research Next.js 15 for Project Haven\'s web admin UI.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmLLM',
    params: {
      description: 'Research local LLM fallback options',
      prompt: 'Research local LLM options for Project Haven offline fallback.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmFastAPI',
    params: {
      description: 'Research FastAPI patterns',
      prompt: 'Research FastAPI best practices for Project Haven server.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmLineage',
    params: {
      description: 'Research LineageOS device support',
      prompt: 'Research LineageOS for Project Haven devices.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmClaude',
    params: {
      description: 'Research Claude API tool use',
      prompt: 'Research Claude API tool use patterns for Project Haven.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmKotlin',
    params: {
      description: 'Research Kotlin Coroutines/Flow',
      prompt: 'Research Kotlin Coroutines and Flow for Project Haven Android app.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmNeo4j',
    params: {
      description: 'Research Neo4j for knowledge graph',
      prompt: 'Research Neo4j for Project Haven\'s Graphiti memory backend.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmAudio',
    params: {
      description: 'Research audio codecs for MQTT',
      prompt: 'Research audio codecs for streaming voice over MQTT in Project Haven.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmUI',
    params: {
      description: 'Research voice assistant UI patterns',
      prompt: 'Research UI/UX patterns for voice assistant displays.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmPython',
    params: {
      description: 'Research Python async patterns',
      prompt: 'Research Python async patterns for Project Haven server.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmRedis',
    params: {
      description: 'Research Redis caching patterns',
      prompt: 'Research Redis for Project Haven\'s caching and pub/sub needs.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmPostgres',
    params: {
      description: 'Research PostgreSQL patterns',
      prompt: 'Research PostgreSQL for Project Haven\'s persistent storage.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmDocker',
    params: {
      description: 'Research Docker Compose patterns',
      prompt: 'Research Docker Compose for Project Haven\'s deployment.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmVAD',
    params: {
      description: 'Research Silero VAD',
      prompt: 'Research Silero VAD for Project Haven\'s voice activity detection.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmRNNoise',
    params: {
      description: 'Research RNNoise for noise suppression',
      prompt: 'Research RNNoise for Project Haven\'s audio noise suppression.',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01SwarmWhisper',
    content: 'Agent "Research faster-whisper STT latest" completed',
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01SwarmPiper',
    content: 'Agent "Research Piper TTS latest" completed',
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01SwarmLineage',
    content: 'Agent "Research LineageOS device support" completed',
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01SwarmClaude',
    content: 'Agent "Research Claude API tool use" completed',
  },
];

const waves = [
  { name: 'Foundation', count: 6, examples: 'conventions, MCP, MQTT' },
  { name: 'Voice Pipeline', count: 8, examples: 'Whisper, Piper, VAD' },
  { name: 'Platform', count: 6, examples: 'Compose, Oboe, Next.js' },
  { name: 'Infrastructure', count: '10+', examples: 'Docker, Postgres, Redis' },
];

export function SwarmSlide() {
  const playerRef = useWidgetRegistration();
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

      <div className="relative z-10 grid h-full grid-cols-[1fr_1.05fr] gap-10 items-stretch">
        {/* Left: Claude spawning agents */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={springs.smooth}
          className="flex flex-col gap-6 h-full min-h-0"
        >
          <ConversationPlayer
            ref={playerRef}
            messages={swarmConversation}
            autoPlay={false}
            playbackSpeed={1200}
            showControls={true}
            projectPath="~/dev/haven"
            branch="main"
            model="Opus 4.5"
            className="w-full flex-1 min-h-0"
          />
        </motion.div>

        {/* Right: Big stats and title */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-between h-full gap-6"
        >
          <motion.div variants={staggerItem} className="self-end">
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

          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-6 items-center flex-1">
            {/* Wave breakdown */}
            <motion.div variants={staggerItem} className="space-y-8">
              {waves.map((wave) => (
                <motion.div key={wave.name} variants={staggerItem} className="space-y-2">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-5xl text-neon-cyan text-glow-cyan">
                      {wave.count}
                    </span>
                    <span className="font-display text-2xl uppercase tracking-[0.3em] text-text-primary">
                      {wave.name}
                    </span>
                  </div>
                  <p className="text-lg text-text-muted">{wave.examples}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Big stats */}
            <motion.div variants={staggerItem} className="space-y-8 text-right">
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
          </div>

          {/* Time callout */}
          <motion.div
            variants={staggerItem}
            className="text-right"
          >
            <div className="inline-flex flex-col items-end gap-1">
              <span className="inline-block font-mono text-3xl text-success-green text-glow-green">~60 minutes</span>
              <span className="text-sm uppercase tracking-[0.25em] text-text-muted">
                comprehensive research complete
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default SwarmSlide;
