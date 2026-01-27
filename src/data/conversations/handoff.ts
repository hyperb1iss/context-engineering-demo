/**
 * Handoff and clarifying questions conversations
 * Split into slices for use across multiple slides
 */

// Handoff log excerpted from ~/.claude/projects/-home-bliss-dev-haven/29c90938-a9fc-4acd-9b11-038cdc7cb253.jsonl.
import handoffFull from './handoff-full.json';
import type { AgentSpawnMessage, ConversationMessage } from './types';

export const handoffConversation: ConversationMessage[] = handoffFull as ConversationMessage[];

/**
 * Slide 7 (Handoff): Just the user's initial handoff prompt
 */
export const handoffPromptOnly: ConversationMessage[] = [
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
];

/**
 * Slide 8 (Questions): "Ooh, Project Haven!" through "Excellent! Got the lay of the land"
 */
export const questionsConversation: ConversationMessage[] = [
  {
    type: 'assistant',
    content: `Ooh, Project Haven! I love it - Claude with a body, MCP-native, privacy-first. Let's spin up the research swarm!

First, a quick question before I unleash the agents:`,
  },
  {
    type: 'tool_use',
    name: 'AskUserQuestion',
    id: 'toolu_01UVEN4tRjGp9cciBpDP3jvL',
    params: {
      questions: [
        {
          question:
            "What's your target minimum Android API level / device tier for Haven Voice/Display apps?",
          header: 'Android Target',
          options: [
            {
              label: 'API 28+ (Android 9)',
              description: "Broad compatibility, matches the plan's LineageOS 21+ recommendation",
            },
            {
              label: 'API 30+ (Android 11)',
              description: 'More modern APIs, better audio/privacy features',
            },
            {
              label: 'API 33+ (Android 13)',
              description: 'Latest features, limits to newer devices',
            },
          ],
          multiSelect: false,
        },
        {
          question:
            'Any preference on monorepo tooling for the multi-language setup (Python server, Kotlin client, Next.js web)?',
          header: 'Monorepo Tool',
          options: [
            { label: 'Nx (Recommended)', description: 'Powerful, good polyglot support, caching' },
            {
              label: 'Turborepo',
              description: 'Simpler, Vercel-backed, great for JS but less polyglot',
            },
            {
              label: 'Just scripts/Make',
              description: 'Simple, no extra tooling, manual orchestration',
            },
            { label: 'Pants/Bazel', description: 'Enterprise-grade, steep learning curve' },
          ],
          multiSelect: false,
        },
      ],
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01UVEN4tRjGp9cciBpDP3jvL',
    content: `User has answered your questions: "What's your target minimum Android API level / device tier for Haven Voice/Display apps?"="API 33+ (Android 13)", "Any preference on monorepo tooling for the multi-language setup (Python server, Kotlin client, Next.js web)?"="i'm digging moonrepo lately. check out ~/dev/sibyl for my moon setup there. nicer for multi language projects". You can now continue with the user's answers in mind.`,
  },
  {
    type: 'assistant',
    content: `Moonrepo! Nice choice for polyglot. Let me check your Sibyl setup and conventions, then unleash the research swarm.`,
  },
  {
    type: 'assistant',
    content: `Excellent! Got the lay of the land. Now let me unleash the research swarm! I'll spin up agents in parallel for different domains.`,
  },
];

/**
 * Slide 9 (Swarm): Starting with "Excellent!" through all agent spawns
 */
export const swarmSpawnConversation: ConversationMessage[] = [
  {
    type: 'assistant',
    content: `Excellent! Got the lay of the land. Now let me unleash the research swarm! I'll spin up agents in parallel for different domains.`,
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmMoon',
    params: {
      description: 'Research Moonrepo polyglot setup',
      prompt:
        'Research the latest moonrepo (moon.build) features and best practices for polyglot monorepos with Python + Kotlin + TypeScript.',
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
      prompt: "Research MQTT for Project Haven's device communication.",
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
      prompt: "Research Graphiti for Project Haven's long-term memory system.",
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmNext',
    params: {
      description: 'Research Next.js 15 latest',
      prompt: "Research Next.js 15 for Project Haven's web admin UI.",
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
      prompt: "Research Neo4j for Project Haven's Graphiti memory backend.",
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
      prompt: "Research Redis for Project Haven's caching and pub/sub needs.",
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmPostgres',
    params: {
      description: 'Research PostgreSQL patterns',
      prompt: "Research PostgreSQL for Project Haven's persistent storage.",
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmDocker',
    params: {
      description: 'Research Docker Compose patterns',
      prompt: "Research Docker Compose for Project Haven's deployment.",
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmVAD',
    params: {
      description: 'Research Silero VAD',
      prompt: "Research Silero VAD for Project Haven's voice activity detection.",
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_01SwarmRNNoise',
    params: {
      description: 'Research RNNoise for noise suppression',
      prompt: "Research RNNoise for Project Haven's audio noise suppression.",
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

export const clarifyingQuestionsConversation: ConversationMessage[] = [
  {
    type: 'assistant',
    content: `Ooh, Project Haven! I love it - Claude with a body, MCP-native, privacy-first. Let's spin up the research swarm!

First, a quick question before I unleash the agents:`,
  },
  {
    type: 'tool_use',
    name: 'AskUserQuestion',
    id: 'toolu_01UVEN4tRjGp9cciBpDP3jvL',
    params: {
      questions: [
        {
          question:
            "What's your target minimum Android API level / device tier for Haven Voice/Display apps?",
          header: 'Android Target',
          options: [
            {
              label: 'API 28+ (Android 9)',
              description: "Broad compatibility, matches the plan's LineageOS 21+ recommendation",
            },
            {
              label: 'API 30+ (Android 11)',
              description: 'More modern APIs, better audio/privacy features',
            },
            {
              label: 'API 33+ (Android 13)',
              description: 'Latest features, limits to newer devices',
            },
          ],
          multiSelect: false,
        },
        {
          question:
            'Any preference on monorepo tooling for the multi-language setup (Python server, Kotlin client, Next.js web)?',
          header: 'Monorepo Tool',
          options: [
            { label: 'Nx (Recommended)', description: 'Powerful, good polyglot support, caching' },
            {
              label: 'Turborepo',
              description: 'Simpler, Vercel-backed, great for JS but less polyglot',
            },
            {
              label: 'Just scripts/Make',
              description: 'Simple, no extra tooling, manual orchestration',
            },
            { label: 'Pants/Bazel', description: 'Enterprise-grade, steep learning curve' },
          ],
          multiSelect: false,
        },
      ],
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01UVEN4tRjGp9cciBpDP3jvL',
    content: `User has answered your questions: "What's your target minimum Android API level / device tier for Haven Voice/Display apps?"="API 33+ (Android 13)", "Any preference on monorepo tooling for the multi-language setup (Python server, Kotlin client, Next.js web)?"="i'm digging moonrepo lately. check out ~/dev/sibyl for my moon setup there. nicer for multi language projects". You can now continue with the user's answers in mind.`,
  },
  {
    type: 'assistant',
    content: `Moonrepo! Nice choice for polyglot. Let me check your Sibyl setup and conventions, then unleash the research swarm.`,
  },
];

export const contextGatheringConversation: ConversationMessage[] = [
  {
    type: 'tool_use',
    name: 'Glob',
    params: { pattern: '**/*', path: '/home/bliss/dev/conventions' },
  },
  {
    type: 'tool_use',
    name: 'Glob',
    params: { pattern: '**/*.{yml,yaml,toml,json}', path: '/home/bliss/dev/sibyl' },
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: {
      command: 'mkdir -p /home/bliss/dev/haven/docs/research',
      description: 'Create research directory for collected docs',
    },
  },
  {
    type: 'assistant',
    content: `Now let me read the key config files and conventions, then spin up the research swarm.`,
  },
  {
    type: 'tool_use',
    name: 'Read',
    params: { file_path: '/home/bliss/dev/sibyl/.moon/workspace.yml' },
  },
  {
    type: 'tool_use',
    name: 'Read',
    params: { file_path: '/home/bliss/dev/sibyl/.moon/toolchain.yml' },
  },
  {
    type: 'tool_use',
    name: 'Read',
    params: { file_path: '/home/bliss/dev/conventions/docs/OVERVIEW.md' },
  },
];

export const agentSpawnConversation: ConversationMessage[] = [
  {
    type: 'assistant',
    content: `Excellent! Got the lay of the land. Now let me unleash the research swarm! I'll spin up agents in parallel for different domains.`,
  },
  {
    type: 'agent_spawn',
    description: 'Research Moonrepo polyglot setup',
    prompt: `Research the latest moonrepo (moon.build) features and best practices for polyglot monorepos with Python + Kotlin + TypeScript.`,
  },
  {
    type: 'agent_spawn',
    description: 'Research faster-whisper STT latest',
    prompt: `Research faster-whisper (the STT/speech-to-text library) for Project Haven.`,
  },
  {
    type: 'agent_spawn',
    description: 'Research Piper TTS latest',
    prompt: `Research Piper TTS for Project Haven - a local voice assistant.`,
  },
  {
    type: 'agent_spawn',
    description: 'Research openWakeWord latest',
    prompt: `Research openWakeWord for Project Haven wake word detection.`,
  },
  {
    type: 'agent_spawn',
    description: 'Research MCP protocol latest',
    prompt: `Research Model Context Protocol (MCP) by Anthropic for Project Haven.`,
  },
  {
    type: 'agent_spawn',
    description: 'Research Jetpack Compose latest',
    prompt: `Research Jetpack Compose for Project Haven Android apps (API 33+).`,
  },
];

export const allResearchAgents: AgentSpawnMessage[] = [
  {
    type: 'agent_spawn',
    description: 'Research Moonrepo polyglot setup',
    prompt: 'Polyglot monorepo with Python + Kotlin + TypeScript using moon.build',
  },
  {
    type: 'agent_spawn',
    description: 'Research faster-whisper STT latest',
    prompt: 'Speech-to-text with faster-whisper for low-latency voice',
  },
  {
    type: 'agent_spawn',
    description: 'Research Piper TTS latest',
    prompt: 'Local text-to-speech with Piper for responsive voice output',
  },
  {
    type: 'agent_spawn',
    description: 'Research openWakeWord latest',
    prompt: 'Wake word detection for hands-free activation',
  },
  {
    type: 'agent_spawn',
    description: 'Research MCP protocol latest',
    prompt: 'Model Context Protocol for tool integration',
  },
  {
    type: 'agent_spawn',
    description: 'Research Jetpack Compose latest',
    prompt: 'Modern Android UI toolkit for voice assistant displays',
  },
  {
    type: 'agent_spawn',
    description: 'Research Oboe Android audio',
    prompt: 'Low-latency audio capture and playback on Android',
  },
  {
    type: 'agent_spawn',
    description: 'Research MQTT for IoT',
    prompt: 'Message protocol for device communication',
  },
  {
    type: 'agent_spawn',
    description: 'Research Home Assistant integration',
    prompt: 'Smart home integration via MCP or direct API',
  },
  {
    type: 'agent_spawn',
    description: 'Research Graphiti memory graph',
    prompt: 'Long-term conversational memory with knowledge graphs',
  },
  {
    type: 'agent_spawn',
    description: 'Research Next.js 15 latest',
    prompt: 'Web admin UI framework with server components',
  },
  {
    type: 'agent_spawn',
    description: 'Research local LLM fallback options',
    prompt: 'Offline AI with Phi-4, Llama 3.2, Gemma for edge devices',
  },
  {
    type: 'agent_spawn',
    description: 'Research FastAPI patterns',
    prompt: 'Python server framework for voice assistant backend',
  },
  {
    type: 'agent_spawn',
    description: 'Research LineageOS device support',
    prompt: 'Privacy-focused Android for dedicated devices',
  },
  {
    type: 'agent_spawn',
    description: 'Research Claude API tool use',
    prompt: 'Agentic patterns with Claude for tool-using assistants',
  },
  {
    type: 'agent_spawn',
    description: 'Research Kotlin Coroutines/Flow',
    prompt: 'Async patterns for Android audio streaming',
  },
  {
    type: 'agent_spawn',
    description: 'Research Neo4j for knowledge graph',
    prompt: 'Graph database for Graphiti memory backend',
  },
  {
    type: 'agent_spawn',
    description: 'Research audio codecs for MQTT',
    prompt: 'Opus codec for real-time voice streaming',
  },
  {
    type: 'agent_spawn',
    description: 'Research voice assistant UI patterns',
    prompt: 'UX patterns for voice-first displays',
  },
  {
    type: 'agent_spawn',
    description: 'Research Python async patterns',
    prompt: 'AsyncIO best practices for concurrent voice processing',
  },
  {
    type: 'agent_spawn',
    description: 'Research Redis caching patterns',
    prompt: 'State caching and pub/sub for real-time updates',
  },
  {
    type: 'agent_spawn',
    description: 'Research PostgreSQL patterns',
    prompt: 'Persistent storage with async drivers',
  },
  {
    type: 'agent_spawn',
    description: 'Research Docker Compose patterns',
    prompt: 'Multi-service orchestration for edge deployment',
  },
  {
    type: 'agent_spawn',
    description: 'Research Silero VAD',
    prompt: 'Voice activity detection for speech endpoints',
  },
  {
    type: 'agent_spawn',
    description: 'Research RNNoise for noise suppression',
    prompt: 'Real-time audio noise reduction',
  },
  {
    type: 'agent_spawn',
    description: 'Research librespot for Spotify',
    prompt: 'Spotify Connect integration for music playback',
  },
  {
    type: 'agent_spawn',
    description: 'Research shadcn/ui for Next.js',
    prompt: 'UI components for web admin dashboard',
  },
  {
    type: 'agent_spawn',
    description: 'Research Android foreground services',
    prompt: 'Always-on voice listener service patterns',
  },
  {
    type: 'agent_spawn',
    description: 'Research Wyoming protocol',
    prompt: 'Voice assistant interoperability with Home Assistant',
  },
  {
    type: 'agent_spawn',
    description: 'Research Biome linting',
    prompt: 'Fast TypeScript linting and formatting',
  },
];
