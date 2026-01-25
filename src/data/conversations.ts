/**
 * Real conversation data extracted from the Haven project
 * Demonstrates context engineering in action with Claude Code
 */

// ============================================================================
// Types
// ============================================================================

export interface UserMessage {
  type: 'user';
  content: string;
}

export interface AssistantMessage {
  type: 'assistant';
  content: string;
}

export interface ToolUseMessage {
  type: 'tool_use';
  name: string;
  params: Record<string, unknown>;
  id?: string;
}

export interface ToolResultMessage {
  type: 'tool_result';
  toolUseId: string;
  content: string;
  isError?: boolean;
}

export interface AgentSpawnMessage {
  type: 'agent_spawn';
  description: string;
  prompt: string;
}

export type ConversationMessage =
  | UserMessage
  | AssistantMessage
  | ToolUseMessage
  | ToolResultMessage
  | AgentSpawnMessage;

// ============================================================================
// 1. The Handoff Prompt - Kicking off Project Haven
// ============================================================================

export const handoffConversation: ConversationMessage[] = [
  {
    type: 'user',
    content: `hey we're kicking off a new project! chekout @docs/plans/project-haven-plan.md !! read the whole thing!! then let's spin up a bunch of subagents to do the following:

1. plan out both the android app and the server
2. plan out the ui for the server - we can use next.js for the web ui. we'll need to have a nice repo structure for all of this.
3. go review my project conventions in ~/dev/conventions for the different languages we'll be using
4. research the sota for all elements of the project

your task right now is mass data gathering. create all the markdown files you want. use many many agents to create a large research and ideation swarm. get information about the LATEST versions of all the software we'll be using. be sure to research the latest for EVERY package since your knowledge isn't fully current. use the astral uv/ruff/ty skills for python stuff. ask me any questions to fill in any gaps.

we can integrate with hass using it's mcp, but i wonder if a dedicated integration is better? you can research that too.

get all the deets and docs and we can make sense of it all afterwards`
  },
  {
    type: 'assistant',
    content: `Ooh, Project Haven! I love it - Claude with a body, MCP-native, privacy-first. Let's spin up the research swarm!

First, a quick question before I unleash the agents:`
  }
];

// ============================================================================
// 2. Clarifying Questions - AskUserQuestion in action
// ============================================================================

export const clarifyingQuestionsConversation: ConversationMessage[] = [
  {
    type: 'tool_use',
    name: 'AskUserQuestion',
    id: 'toolu_01UVEN4tRjGp9cciBpDP3jvL',
    params: {
      questions: [
        {
          question: "What's your target minimum Android API level / device tier for Haven Voice/Display apps?",
          header: "Android Target",
          options: [
            {
              label: "API 28+ (Android 9)",
              description: "Broad compatibility, matches the plan's LineageOS 21+ recommendation"
            },
            {
              label: "API 30+ (Android 11)",
              description: "More modern APIs, better audio/privacy features"
            },
            {
              label: "API 33+ (Android 13)",
              description: "Latest features, limits to newer devices"
            }
          ],
          multiSelect: false
        },
        {
          question: "Any preference on monorepo tooling for the multi-language setup (Python server, Kotlin client, Next.js web)?",
          header: "Monorepo Tool",
          options: [
            {
              label: "Nx (Recommended)",
              description: "Powerful, good polyglot support, caching"
            },
            {
              label: "Turborepo",
              description: "Simpler, Vercel-backed, great for JS but less polyglot"
            },
            {
              label: "Just scripts/Make",
              description: "Simple, no extra tooling, manual orchestration"
            },
            {
              label: "Pants/Bazel",
              description: "Enterprise-grade, steep learning curve"
            }
          ],
          multiSelect: false
        }
      ]
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01UVEN4tRjGp9cciBpDP3jvL',
    content: `User has answered your questions: "What's your target minimum Android API level / device tier for Haven Voice/Display apps?"="API 33+ (Android 13)", "Any preference on monorepo tooling for the multi-language setup (Python server, Kotlin client, Next.js web)?"="i'm digging moonrepo lately. check out ~/dev/sibyl for my moon setup there. nicer for multi language projects". You can now continue with the user's answers in mind.`
  },
  {
    type: 'assistant',
    content: `Moonrepo! Nice choice for polyglot. Let me check your Sibyl setup and conventions, then unleash the research swarm.`
  }
];

// ============================================================================
// 3. Context Gathering - Reading conventions and existing setups
// ============================================================================

export const contextGatheringConversation: ConversationMessage[] = [
  {
    type: 'tool_use',
    name: 'Glob',
    params: {
      pattern: '**/*',
      path: '/home/bliss/dev/conventions'
    }
  },
  {
    type: 'tool_use',
    name: 'Glob',
    params: {
      pattern: '**/*.{yml,yaml,toml,json}',
      path: '/home/bliss/dev/sibyl'
    }
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: {
      command: 'mkdir -p /home/bliss/dev/haven/docs/research',
      description: 'Create research directory for collected docs'
    }
  },
  {
    type: 'assistant',
    content: `Now let me read the key config files and conventions, then spin up the research swarm.`
  },
  {
    type: 'tool_use',
    name: 'Read',
    params: { file_path: '/home/bliss/dev/sibyl/.moon/workspace.yml' }
  },
  {
    type: 'tool_use',
    name: 'Read',
    params: { file_path: '/home/bliss/dev/sibyl/.moon/toolchain.yml' }
  },
  {
    type: 'tool_use',
    name: 'Read',
    params: { file_path: '/home/bliss/dev/conventions/docs/OVERVIEW.md' }
  },
  {
    type: 'tool_use',
    name: 'Read',
    params: { file_path: '/home/bliss/dev/conventions/docs/TOOLING.md' }
  },
  {
    type: 'tool_use',
    name: 'Read',
    params: { file_path: '/home/bliss/dev/conventions/docs/MONOREPOS.md' }
  },
  {
    type: 'tool_use',
    name: 'Read',
    params: { file_path: '/home/bliss/dev/conventions/python/pyproject.toml.template' }
  }
];

// ============================================================================
// 4. Agent Spawning - The Research Swarm
// ============================================================================

export const agentSpawnConversation: ConversationMessage[] = [
  {
    type: 'assistant',
    content: `Excellent! Got the lay of the land. Now let me unleash the research swarm! I'll spin up agents in parallel for different domains.`
  },
  {
    type: 'agent_spawn',
    description: 'Research Moonrepo polyglot setup',
    prompt: `Research the latest moonrepo (moon.build) features and best practices for polyglot monorepos with Python + Kotlin + TypeScript.

Create a comprehensive research doc at /home/bliss/dev/haven/docs/research/moonrepo-setup.md covering:
1. Latest moonrepo version and features (search web for "moonrepo 2025" or "moon monorepo 2025")
2. How to set up Python projects with uv (NOT pip)
3. How to set up Kotlin/Android projects with Gradle
4. How to set up TypeScript/Next.js projects with pnpm
5. Workspace configuration patterns
6. Task orchestration across languages
7. CI/CD integration patterns
8. Any gotchas or best practices

Include code examples for moon.yml, workspace.yml, and toolchain.yml configurations.`
  },
  {
    type: 'agent_spawn',
    description: 'Research faster-whisper STT latest',
    prompt: `Research faster-whisper (the STT/speech-to-text library) for Project Haven.

Create a comprehensive research doc at /home/bliss/dev/haven/docs/research/faster-whisper.md covering:
1. Latest version and features (search "faster-whisper 2025" or "faster-whisper latest")
2. Performance benchmarks - CPU vs GPU
3. Streaming transcription capabilities
4. Model sizes and accuracy tradeoffs (tiny, base, small, medium, large-v3)
5. Integration with Python (async patterns)
6. Memory and compute requirements
7. Real-time factor (RTF) benchmarks
8. VAD (Voice Activity Detection) integration
9. Best practices for low-latency voice assistants
10. Comparison with whisper.cpp, whisperX, etc.

Include Python code examples for streaming transcription.`
  },
  {
    type: 'agent_spawn',
    description: 'Research Piper TTS latest',
    prompt: `Research Piper TTS for Project Haven - a local voice assistant.

Create a comprehensive research doc at /home/bliss/dev/haven/docs/research/piper-tts.md covering:
1. Latest Piper version and features (search "piper tts 2025" or "piper-tts latest")
2. Available voice models (quality tiers, languages)
3. Streaming audio generation capabilities
4. Performance - latency and throughput
5. Python integration patterns
6. Model training for custom voices
7. ONNX runtime optimization
8. Comparison with other local TTS (Coqui, StyleTTS, XTTS)
9. Best practices for responsive voice assistants
10. Voice quality vs speed tradeoffs

Include Python code examples for streaming TTS.`
  },
  {
    type: 'agent_spawn',
    description: 'Research openWakeWord latest',
    prompt: `Research openWakeWord for Project Haven wake word detection.

Create a comprehensive research doc at /home/bliss/dev/haven/docs/research/openwakeword.md covering:
1. Latest openWakeWord version and features (search "openwakeword 2025")
2. Pre-trained wake word models available
3. Custom wake word training process
4. Performance on mobile ARM processors (Android)
5. False positive/negative rates
6. Integration patterns (Python, Android/Kotlin)
7. microWakeWord for ESP32 comparison
8. Silero VAD integration for speech endpoint detection
9. Model size and memory requirements
10. Comparison with other wake word engines (Porcupine, Snowboy alternatives)

Include code examples for both Python and Kotlin/Android integration.`
  },
  {
    type: 'agent_spawn',
    description: 'Research MCP protocol latest',
    prompt: `Research Model Context Protocol (MCP) by Anthropic for Project Haven.

Create a comprehensive research doc at /home/bliss/dev/haven/docs/research/mcp-protocol.md covering:
1. Latest MCP specification and features (search "anthropic mcp 2025" or "model context protocol latest")
2. MCP server architecture and lifecycle
3. Tool definition schema and patterns
4. Resource and prompt templates
5. Transport mechanisms (stdio, HTTP/SSE)
6. Python SDK (mcp package) usage
7. Building custom MCP servers
8. MCP hub/router patterns for multiple servers
9. Best practices for tool-use agents
10. Security considerations
11. Existing MCP servers in the ecosystem (Home Assistant MCP, etc.)

Include Python code examples for building MCP servers and clients.`
  },
  {
    type: 'agent_spawn',
    description: 'Research Jetpack Compose latest',
    prompt: `Research Jetpack Compose for Project Haven Android apps (API 33+).

Create a comprehensive research doc at /home/bliss/dev/haven/docs/research/jetpack-compose.md covering:
1. Latest Compose version and features (search "jetpack compose 2025" or "compose multiplatform 2025")
2. Compose for tablets and large screens
3. Material 3 / Material You theming
4. Navigation patterns (Compose Navigation)
5. State management (StateFlow, remember, ViewModel)
6. Custom composables for voice assistants (waveforms, etc.)
7. Performance optimization
8. Testing composables
9. Compose + Kotlin Coroutines best practices
10. Accessibility (TalkBack, etc.)
11. Koin dependency injection with Compose

Include Kotlin code examples for a voice assistant UI.`
  }
];

// ============================================================================
// 5. Full Agent List - All 30+ research agents spawned
// ============================================================================

export const allResearchAgents: AgentSpawnMessage[] = [
  {
    type: 'agent_spawn',
    description: 'Research Moonrepo polyglot setup',
    prompt: 'Polyglot monorepo with Python + Kotlin + TypeScript using moon.build'
  },
  {
    type: 'agent_spawn',
    description: 'Research faster-whisper STT latest',
    prompt: 'Speech-to-text with faster-whisper for low-latency voice'
  },
  {
    type: 'agent_spawn',
    description: 'Research Piper TTS latest',
    prompt: 'Local text-to-speech with Piper for responsive voice output'
  },
  {
    type: 'agent_spawn',
    description: 'Research openWakeWord latest',
    prompt: 'Wake word detection for hands-free activation'
  },
  {
    type: 'agent_spawn',
    description: 'Research MCP protocol latest',
    prompt: 'Model Context Protocol for tool integration'
  },
  {
    type: 'agent_spawn',
    description: 'Research Jetpack Compose latest',
    prompt: 'Modern Android UI toolkit for voice assistant displays'
  },
  {
    type: 'agent_spawn',
    description: 'Research Oboe Android audio',
    prompt: 'Low-latency audio capture and playback on Android'
  },
  {
    type: 'agent_spawn',
    description: 'Research MQTT for IoT',
    prompt: 'Message protocol for device communication'
  },
  {
    type: 'agent_spawn',
    description: 'Research Home Assistant integration',
    prompt: 'Smart home integration via MCP or direct API'
  },
  {
    type: 'agent_spawn',
    description: 'Research Graphiti memory graph',
    prompt: 'Long-term conversational memory with knowledge graphs'
  },
  {
    type: 'agent_spawn',
    description: 'Research Next.js 15 latest',
    prompt: 'Web admin UI framework with server components'
  },
  {
    type: 'agent_spawn',
    description: 'Research local LLM fallback options',
    prompt: 'Offline AI with Phi-4, Llama 3.2, Gemma for edge devices'
  },
  {
    type: 'agent_spawn',
    description: 'Research FastAPI patterns',
    prompt: 'Python server framework for voice assistant backend'
  },
  {
    type: 'agent_spawn',
    description: 'Research LineageOS device support',
    prompt: 'Privacy-focused Android for dedicated devices'
  },
  {
    type: 'agent_spawn',
    description: 'Research Claude API tool use',
    prompt: 'Agentic patterns with Claude for tool-using assistants'
  },
  {
    type: 'agent_spawn',
    description: 'Research Kotlin Coroutines/Flow',
    prompt: 'Async patterns for Android audio streaming'
  },
  {
    type: 'agent_spawn',
    description: 'Research Neo4j for knowledge graph',
    prompt: 'Graph database for Graphiti memory backend'
  },
  {
    type: 'agent_spawn',
    description: 'Research audio codecs for MQTT',
    prompt: 'Opus codec for real-time voice streaming'
  },
  {
    type: 'agent_spawn',
    description: 'Research voice assistant UI patterns',
    prompt: 'UX patterns for voice-first displays'
  },
  {
    type: 'agent_spawn',
    description: 'Research Python async patterns',
    prompt: 'AsyncIO best practices for concurrent voice processing'
  },
  {
    type: 'agent_spawn',
    description: 'Research Redis caching patterns',
    prompt: 'State caching and pub/sub for real-time updates'
  },
  {
    type: 'agent_spawn',
    description: 'Research PostgreSQL patterns',
    prompt: 'Persistent storage with async drivers'
  },
  {
    type: 'agent_spawn',
    description: 'Research Docker Compose patterns',
    prompt: 'Multi-service orchestration for edge deployment'
  },
  {
    type: 'agent_spawn',
    description: 'Research Silero VAD',
    prompt: 'Voice activity detection for speech endpoints'
  },
  {
    type: 'agent_spawn',
    description: 'Research RNNoise for noise suppression',
    prompt: 'Real-time audio noise reduction'
  },
  {
    type: 'agent_spawn',
    description: 'Research librespot for Spotify',
    prompt: 'Spotify Connect integration for music playback'
  },
  {
    type: 'agent_spawn',
    description: 'Research shadcn/ui for Next.js',
    prompt: 'UI components for web admin dashboard'
  },
  {
    type: 'agent_spawn',
    description: 'Research Android foreground services',
    prompt: 'Always-on voice listener service patterns'
  },
  {
    type: 'agent_spawn',
    description: 'Research Wyoming protocol',
    prompt: 'Voice assistant interoperability with Home Assistant'
  },
  {
    type: 'agent_spawn',
    description: 'Research Biome linting',
    prompt: 'Fast TypeScript linting and formatting'
  }
];

// ============================================================================
// 6. Subagent Example - How agents research and write
// ============================================================================

export const subagentBiomeConversation: ConversationMessage[] = [
  {
    type: 'user',
    content: `Research Biome for Project Haven's TypeScript/Next.js linting and formatting.

Create a comprehensive research doc at /home/bliss/dev/haven/docs/research/biome-linting.md covering:
1. Latest Biome version and features (search "biome 2025" or "biomejs 2025")
2. Configuration for Next.js projects
3. Migration from ESLint/Prettier
4. Rule categories and strictness levels
5. Integration with VS Code/editors
6. CI/CD integration
7. Performance benchmarks vs ESLint
8. Monorepo configuration
9. Custom rules
10. Import sorting configuration

Include biome.json examples for a Next.js project.`
  },
  {
    type: 'tool_use',
    name: 'WebSearch',
    params: { query: 'biomejs 2025 latest version features' }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_013ZCWgb1jAN8p3rxpkjCKZh',
    content: 'Permission to use WebSearch has been auto-denied (prompts unavailable).',
    isError: true
  },
  {
    type: 'tool_use',
    name: 'WebFetch',
    params: {
      url: 'https://biomejs.dev/',
      prompt: 'Extract the latest Biome version, key features, and main capabilities from the homepage'
    }
  },
  {
    type: 'tool_use',
    name: 'WebFetch',
    params: {
      url: 'https://biomejs.dev/guides/getting-started/',
      prompt: 'Extract installation instructions, basic setup, and getting started information'
    }
  }
];

// ============================================================================
// 7. Progress Update - Agent swarm status
// ============================================================================

export const swarmProgressConversation: ConversationMessage[] = [
  {
    type: 'assistant',
    content: `20 agents deployed! Let me spin up more to cover additional areas and invoke the Python tooling skills.`
  },
  {
    type: 'assistant',
    content: `Good, I've got the uv patterns. Now let me spin up more research agents to cover additional areas while reading more convention files.`
  }
];

// ============================================================================
// 8. Convention Snippets - What the agent learned from user's setup
// ============================================================================

export const conventionSnippets = {
  tooling: `# Development Tooling

## Required Tools

### Package Managers
| Language | Tool      | Why                                                 |
| -------- | --------- | --------------------------------------------------- |
| Python   | **uv**    | 10-100x faster than pip, lockfiles, venv management |
| Node.js  | **pnpm**  | Fast, disk-efficient, strict by default             |
| Rust     | **cargo** | Standard, no alternatives needed                    |

### Linting & Formatting
| Language   | Lint       | Format      | Why                                      |
| ---------- | ---------- | ----------- | ---------------------------------------- |
| TypeScript | **Biome**  | **Biome**   | Single tool, 10-100x faster than ESLint  |
| Python     | **Ruff**   | **Ruff**    | Single tool, replaces black/isort/flake8 |
| Rust       | **Clippy** | **rustfmt** | Standard, comprehensive                  |`,

  moonWorkspace: `# https://moonrepo.dev/docs/config/workspace
$schema: "./cache/schemas/workspace.json"

vcs:
  manager: git
  defaultBranch: main

projects:
  root: "."
  api: "apps/api"
  cli: "apps/cli"
  e2e: "apps/e2e"
  web: "apps/web"
  docs: "docs"
  core: "packages/python/sibyl-core"
  hooks: "hooks"
  skills: "skills"
  infra: "infra"`,

  pythonTemplate: `[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"

[project]
name = "{{project-name}}"
version = "0.1.0"
description = "{{description}}"
requires-python = ">=3.11"

[tool.ruff]
line-length = 100
target-version = "py311"
src = ["src", "tests"]

[tool.ruff.lint]
select = [
    "E", "W", "F", "I", "C", "B", "N", "UP", "RUF",
    "PT", "SIM", "ASYNC", "BLE", "DTZ", "G", "ICN",
    "PGH", "PIE", "PL", "RET", "RSE", "S", "SLF",
    "TRY", "COM", "ERA", "T20", "ARG"
]`
};

// ============================================================================
// 9. Summary Statistics
// ============================================================================

export const conversationStats = {
  totalAgentsSpawned: 30,
  researchDocsCreated: 30,
  technologiesResearched: [
    'Moonrepo', 'faster-whisper', 'Piper TTS', 'openWakeWord',
    'MCP', 'Jetpack Compose', 'Oboe', 'MQTT', 'Home Assistant',
    'Graphiti', 'Neo4j', 'Next.js 15', 'FastAPI', 'Kotlin Coroutines',
    'Claude API', 'Silero VAD', 'RNNoise', 'Opus codec',
    'LineageOS', 'shadcn/ui', 'Biome', 'Redis', 'PostgreSQL',
    'Docker Compose', 'librespot', 'Wyoming protocol'
  ],
  contextSourcesUsed: [
    '~/dev/conventions (project conventions)',
    '~/dev/sibyl (moon.yml, workspace.yml)',
    '@docs/plans/project-haven-plan.md (project spec)'
  ],
  clarifyingQuestionsAsked: 2,
  userAnswers: {
    androidApiLevel: 'API 33+ (Android 13)',
    monorepoTool: 'Moonrepo (from ~/dev/sibyl)'
  }
};

// ============================================================================
// 10. MCP Web Search Research - Deep Documentation Dive
// ============================================================================

export const mcpWebSearchConversation: ConversationMessage[] = [
  {
    type: 'user',
    content: `Research the latest MCP (Model Context Protocol) features for Project Haven. We need to understand how to build a custom MCP server for home automation.`
  },
  {
    type: 'tool_use',
    name: 'WebSearch',
    id: 'toolu_01MCPSearch001',
    params: { query: 'anthropic model context protocol MCP 2025 latest features' }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01MCPSearch001',
    content: `Search Results:
1. "MCP 1.2 Released - New Streaming Support" - modelcontextprotocol.io
   Anthropic releases MCP 1.2 with streaming tool responses, improved resource subscriptions...
2. "Building MCP Servers with Python" - docs.anthropic.com
   Complete guide to building Model Context Protocol servers using the official Python SDK...
3. "MCP Home Assistant Integration" - community.home-assistant.io
   Native MCP server for Home Assistant enables Claude to control smart home devices...`
  },
  {
    type: 'tool_use',
    name: 'mcp__plugin_context7_context7__resolve-library-id',
    id: 'toolu_01MCPResolve',
    params: {
      libraryName: 'mcp python sdk',
      query: 'How to build a Model Context Protocol server in Python'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01MCPResolve',
    content: `Resolved library: /anthropic/mcp-python-sdk
Description: Official Python SDK for the Model Context Protocol
Documentation coverage: 847 code snippets
Benchmark Score: 94`
  },
  {
    type: 'tool_use',
    name: 'mcp__plugin_context7_context7__query-docs',
    id: 'toolu_01MCPDocs',
    params: {
      libraryId: '/anthropic/mcp-python-sdk',
      query: 'How to create MCP server with custom tools and streaming responses'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01MCPDocs',
    content: `# Building an MCP Server

\`\`\`python
from mcp.server import Server
from mcp.types import Tool, TextContent

server = Server("haven-home")

@server.tool()
async def control_lights(room: str, state: bool) -> TextContent:
    """Control smart lights in a room."""
    await hass.services.call("light", "turn_on" if state else "turn_off",
                             {"entity_id": f"light.{room}"})
    return TextContent(text=f"Lights in {room} turned {'on' if state else 'off'}")
\`\`\`

Key features in MCP 1.2:
- Streaming tool responses with progress updates
- Resource subscriptions for real-time state changes`
  },
  {
    type: 'assistant',
    content: `Found the latest MCP patterns. The Python SDK supports streaming responses and has great Home Assistant integration examples. Writing research doc now.`
  }
];

// ============================================================================
// 11. Context7 Documentation Lookup - Jetpack Compose Audio Visualizer
// ============================================================================

export const context7ComposeConversation: ConversationMessage[] = [
  {
    type: 'user',
    content: `Build an audio waveform visualizer for the Haven Voice app using Jetpack Compose. Research the latest Compose animation and Canvas APIs.`
  },
  {
    type: 'tool_use',
    name: 'mcp__plugin_context7_context7__resolve-library-id',
    id: 'toolu_01ComposeResolve',
    params: {
      libraryName: 'jetpack compose',
      query: 'Canvas drawing and animations for audio waveform visualization'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01ComposeResolve',
    content: `Resolved library: /androidx/compose
Description: Modern Android UI toolkit for building native interfaces
Documentation coverage: 2,341 code snippets
Benchmark Score: 97`
  },
  {
    type: 'tool_use',
    name: 'mcp__plugin_context7_context7__query-docs',
    id: 'toolu_01ComposeDocs',
    params: {
      libraryId: '/androidx/compose',
      query: 'Canvas drawing with animations for real-time audio visualization waveform'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01ComposeDocs',
    content: `# Canvas in Compose

\`\`\`kotlin
@Composable
fun AudioWaveform(
    amplitudes: List<Float>,
    modifier: Modifier = Modifier
) {
    val infiniteTransition = rememberInfiniteTransition()
    val phase by infiniteTransition.animateFloat(
        initialValue = 0f,
        targetValue = 2f * PI.toFloat(),
        animationSpec = infiniteRepeatable(
            animation = tween(1000, easing = LinearEasing)
        )
    )

    Canvas(modifier = modifier.fillMaxWidth().height(100.dp)) {
        amplitudes.forEachIndexed { index, amplitude ->
            val barHeight = amplitude * size.height * 0.8f
            drawRoundRect(
                color = Color(0xFF80FFEA),
                topLeft = Offset(index * barWidth, (size.height - barHeight) / 2),
                size = Size(barWidth * 0.8f, barHeight),
                cornerRadius = CornerRadius(4.dp.toPx())
            )
        }
    }
}
\`\`\`

For smooth real-time updates, collect audio amplitudes in a Flow and use \`collectAsState()\`.`
  },
  {
    type: 'assistant',
    content: `Got the Compose Canvas patterns. Using Kotlin Flows for streaming amplitude data. The waveform will animate smoothly using infiniteTransition.`
  }
];

// ============================================================================
// 12. Error Recovery Loop - Build Failure → Fix → Validate
// ============================================================================

export const errorRecoveryConversation: ConversationMessage[] = [
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01BuildFail',
    params: {
      command: 'pnpm build',
      description: 'Build the Next.js project'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01BuildFail',
    content: `> haven-web@0.1.0 build
> next build

   ▲ Next.js 15.1.0

   Creating an optimized production build ...
 ✓ Compiled successfully
   Linting and checking validity of types  ...

./src/components/VoicePanel.tsx:47:23
Type error: Argument of type 'string | undefined' is not assignable to parameter of type 'string'.

  45 |   const handleCommand = async (transcript: string) => {
  46 |     setIsProcessing(true);
> 47 |     const result = await processVoiceCommand(transcript);
     |                       ^
  48 |     setResponse(result);
  49 |   };

error Command failed with exit code 1.`,
    isError: true
  },
  {
    type: 'assistant',
    content: `Type error - transcript could be undefined. Let me fix the type narrowing.`
  },
  {
    type: 'tool_use',
    name: 'Edit',
    id: 'toolu_01TypeFix',
    params: {
      file_path: '/home/bliss/dev/haven/apps/web/src/components/VoicePanel.tsx',
      old_string: 'const handleCommand = async (transcript: string) => {',
      new_string: 'const handleCommand = async (transcript: string | undefined) => {\n    if (!transcript) return;'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01TypeFix',
    content: 'File updated successfully'
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01BuildRetry',
    params: {
      command: 'pnpm build',
      description: 'Retry build after type fix'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01BuildRetry',
    content: `> haven-web@0.1.0 build
> next build

   ▲ Next.js 15.1.0

 ✓ Compiled successfully
 ✓ Linting and checking validity of types
 ✓ Collecting page data
 ✓ Generating static pages (8/8)
 ✓ Collecting build traces
 ✓ Finalizing page optimization

Route (app)                              Size     First Load JS
┌ ○ /                                    5.2 kB        89.2 kB
├ ○ /dashboard                           12.1 kB       96.1 kB
└ ○ /settings                            3.8 kB        87.8 kB

✓ Build completed successfully`
  },
  {
    type: 'assistant',
    content: `Build passes now. The type guard ensures we don't call processVoiceCommand with undefined.`
  }
];

// ============================================================================
// 13. Test Failure → Debug → Fix Cycle
// ============================================================================

export const testDebugConversation: ConversationMessage[] = [
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01TestFail',
    params: {
      command: 'pnpm test',
      description: 'Run pytest for haven-server'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01TestFail',
    content: `======================== test session starts =========================
platform linux -- Python 3.12.0, pytest-8.0.0
collected 24 items

tests/test_voice.py::test_transcription_streaming PASSED
tests/test_voice.py::test_vad_detection PASSED
tests/test_mcp.py::test_tool_registration PASSED
tests/test_mcp.py::test_control_lights FAILED

================================ FAILURES ================================
__________________ test_control_lights __________________

    async def test_control_lights():
        result = await control_lights("living_room", True)
>       assert result.text == "Lights in living_room turned on"
E       AssertionError: assert "Lights in living room turned on" == "Lights in living_room turned on"
E         - Lights in living room turned on
E         + Lights in living_room turned on

tests/test_mcp.py:42: AssertionError
=================== 1 failed, 3 passed in 0.54s ===================`,
    isError: true
  },
  {
    type: 'assistant',
    content: `Ah, the room name is being humanized (underscores removed). Either we update the function to preserve underscores, or update the test expectation. Let me check the function.`
  },
  {
    type: 'tool_use',
    name: 'Read',
    id: 'toolu_01ReadMCP',
    params: {
      file_path: '/home/bliss/dev/haven/apps/server/src/mcp/tools.py'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01ReadMCP',
    content: `@server.tool()
async def control_lights(room: str, state: bool) -> TextContent:
    """Control smart lights in a room."""
    room_display = room.replace("_", " ")  # Humanize for response
    await hass.services.call("light", "turn_on" if state else "turn_off",
                             {"entity_id": f"light.{room}"})
    return TextContent(text=f"Lights in {room_display} turned {'on' if state else 'off'}")`
  },
  {
    type: 'assistant',
    content: `The function intentionally humanizes the room name for user-friendly responses. The test expectation is wrong - updating the test.`
  },
  {
    type: 'tool_use',
    name: 'Edit',
    id: 'toolu_01FixTest',
    params: {
      file_path: '/home/bliss/dev/haven/apps/server/tests/test_mcp.py',
      old_string: 'assert result.text == "Lights in living_room turned on"',
      new_string: 'assert result.text == "Lights in living room turned on"  # Room names are humanized'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01FixTest',
    content: 'File updated successfully'
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01TestRetry',
    params: {
      command: 'pnpm test',
      description: 'Re-run tests after fix'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01TestRetry',
    content: `======================== test session starts =========================
collected 24 items

tests/test_voice.py::test_transcription_streaming PASSED
tests/test_voice.py::test_vad_detection PASSED
tests/test_mcp.py::test_tool_registration PASSED
tests/test_mcp.py::test_control_lights PASSED

=================== 4 passed in 0.51s ===================`
  },
  {
    type: 'assistant',
    content: `All tests passing. The humanization behavior is intentional - "living room" reads better than "living_room" in voice responses.`
  }
];

// ============================================================================
// 14. Dependency Conflict Resolution
// ============================================================================

export const dependencyConflictConversation: ConversationMessage[] = [
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01DepConflict',
    params: {
      command: 'uv add fastapi[standard]',
      description: 'Add FastAPI with standard extras'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01DepConflict',
    content: `error: Cannot install fastapi[standard] because it conflicts with existing requirements
  × Because fastapi[standard]>=0.115 requires starlette>=0.40 and the project requires starlette==0.38.0, fastapi[standard] is incompatible.
  × And because the project depends on fastapi[standard], the project is unsatisfiable.
hint: starlette==0.38.0 is pinned in pyproject.toml`,
    isError: true
  },
  {
    type: 'assistant',
    content: `Version conflict with starlette. The pinned version is too old for the new FastAPI. Let me check what's depending on 0.38.0.`
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01CheckDeps',
    params: {
      command: 'uv tree | grep starlette',
      description: 'Check starlette dependency tree'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01CheckDeps',
    content: `├── starlette v0.38.0 (pinned)
│   └── anyio v4.2.0
└── fastapi v0.110.0
    └── starlette v0.38.0 (conflict!)`
  },
  {
    type: 'assistant',
    content: `The starlette pin is outdated. Removing the explicit pin and letting FastAPI manage the version.`
  },
  {
    type: 'tool_use',
    name: 'Edit',
    id: 'toolu_01RemovePin',
    params: {
      file_path: '/home/bliss/dev/haven/apps/server/pyproject.toml',
      old_string: '    "starlette==0.38.0",',
      new_string: '    # starlette version managed by FastAPI'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01RemovePin',
    content: 'File updated successfully'
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01RetryDep',
    params: {
      command: 'uv add fastapi[standard] && uv sync',
      description: 'Retry FastAPI installation'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01RetryDep',
    content: `Resolved 47 packages in 1.2s
  + fastapi 0.115.6
  + starlette 0.41.2
  + uvicorn 0.34.0
  + httptools 0.6.4
  + python-multipart 0.0.18
Installed 12 packages in 0.8s`
  },
  {
    type: 'assistant',
    content: `Dependencies resolved. FastAPI 0.115.6 installed with starlette 0.41.2. The explicit pin was from an older template.`
  }
];

// ============================================================================
// 15. Agent Browser - Visual Verification of UI
// ============================================================================

export const agentBrowserConversation: ConversationMessage[] = [
  {
    type: 'assistant',
    content: `The dashboard components are complete. Let me verify the UI in the browser.`
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Browser1',
    params: {
      command: 'agent-browser open http://localhost:3000/dashboard',
      description: 'Open dashboard in headless browser'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Browser1',
    content: `✓ Navigated to http://localhost:3000/dashboard
Page title: Haven Dashboard
Viewport: 1920x1080`
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Browser2',
    params: {
      command: 'agent-browser snapshot -i',
      description: 'Get interactive elements snapshot'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Browser2',
    content: `Interactive elements:
@e1 button "Start Listening" [aria-label="Activate voice assistant"]
@e2 input[type="text"] placeholder="Search devices..."
@e3 button "Living Room" [data-room="living_room"]
@e4 button "Bedroom" [data-room="bedroom"]
@e5 toggle "Dark Mode" [checked]
@e6 link "Settings" href="/settings"`
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Browser3',
    params: {
      command: 'agent-browser click @e1',
      description: 'Click the Start Listening button'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Browser3',
    content: `✓ Clicked @e1 (button "Start Listening")
Button text changed to "Listening..."
Waveform animation visible`
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Browser4',
    params: {
      command: 'agent-browser screenshot dashboard-listening.png',
      description: 'Capture screenshot of listening state'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Browser4',
    content: `✓ Screenshot saved to dashboard-listening.png (1920x1080)`
  },
  {
    type: 'assistant',
    content: `UI verified! The voice activation works correctly - button state changes and waveform animation plays. Screenshot captured for documentation.`
  }
];

// ============================================================================
// 16. Codex MCP - Cross-Checking Implementation
// ============================================================================

export const codexMCPConversation: ConversationMessage[] = [
  {
    type: 'assistant',
    content: `Before committing, let me have Codex review the MCP server implementation for any issues I might have missed.`
  },
  {
    type: 'tool_use',
    name: 'mcp__codex-cli__review',
    id: 'toolu_01Codex1',
    params: {
      base: 'main',
      title: 'Review MCP server implementation',
      prompt: 'Review the haven-core MCP server changes focusing on: 1) Security of tool definitions 2) Error handling patterns 3) Async patterns correctness 4) Home Assistant integration'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Codex1',
    content: `## Code Review: MCP Server Implementation

### ✅ Strengths
- Tool definitions have proper parameter validation
- Async/await patterns are correctly implemented
- Home Assistant entity IDs are properly sanitized

### ⚠️ Suggestions
1. **Rate Limiting** (tools.py:45)
   Consider adding rate limits to prevent command flooding:
   \`\`\`python
   @server.tool(rate_limit="10/minute")
   async def control_lights(...)
   \`\`\`

2. **Error Recovery** (tools.py:78)
   The HASS connection error should retry with backoff:
   \`\`\`python
   @retry(stop=stop_after_attempt(3), wait=wait_exponential())
   async def call_hass_service(...)
   \`\`\`

3. **Timeout Handling** (tools.py:92)
   Add explicit timeout for HASS calls to prevent hanging.

### Summary
Overall solid implementation. The suggestions are enhancements, not blockers.
Review: **APPROVE with suggestions**`
  },
  {
    type: 'assistant',
    content: `Good catches from Codex. Let me add rate limiting and retry logic before committing.`
  },
  {
    type: 'tool_use',
    name: 'Edit',
    id: 'toolu_01CodexFix',
    params: {
      file_path: '/home/bliss/dev/haven/apps/server/src/mcp/tools.py',
      old_string: '@server.tool()\nasync def control_lights',
      new_string: '@server.tool(rate_limit="10/minute")\n@retry(stop=stop_after_attempt(3), wait=wait_exponential(multiplier=1, min=1, max=10))\nasync def control_lights'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01CodexFix',
    content: 'File updated successfully'
  },
  {
    type: 'assistant',
    content: `Added rate limiting and retry logic. The cross-check caught potential reliability issues that would've caused problems in production.`
  }
];

// ============================================================================
// 17. Context7 - Latest Documentation Lookup
// ============================================================================

export const context7DocsConversation: ConversationMessage[] = [
  {
    type: 'user',
    content: `Set up the Python backend with the latest FastAPI patterns. Need WebSocket support for real-time audio.`
  },
  {
    type: 'tool_use',
    name: 'mcp__plugin_context7_context7__resolve-library-id',
    id: 'toolu_01C7Resolve',
    params: {
      libraryName: 'fastapi',
      query: 'WebSocket with streaming audio binary data'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01C7Resolve',
    content: `Resolved library: /tiangolo/fastapi
Description: Modern, fast web framework for building APIs with Python
Documentation coverage: 1,567 code snippets
Benchmark Score: 96`
  },
  {
    type: 'tool_use',
    name: 'mcp__plugin_context7_context7__query-docs',
    id: 'toolu_01C7Query',
    params: {
      libraryId: '/tiangolo/fastapi',
      query: 'WebSocket streaming binary audio data with async background tasks'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01C7Query',
    content: `# FastAPI WebSocket Streaming

\`\`\`python
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
import asyncio

app = FastAPI()

@app.websocket("/ws/audio")
async def audio_stream(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            # Receive binary audio chunks
            audio_chunk = await websocket.receive_bytes()

            # Process with faster-whisper (non-blocking)
            transcription = await asyncio.to_thread(
                transcribe_audio, audio_chunk
            )

            # Send transcription back
            await websocket.send_json({
                "type": "transcription",
                "text": transcription,
                "is_final": True
            })
    except WebSocketDisconnect:
        print("Client disconnected")
\`\`\`

**Key patterns:**
- Use \`receive_bytes()\` for binary audio
- Use \`asyncio.to_thread()\` for CPU-bound inference
- Handle disconnect gracefully`
  },
  {
    type: 'assistant',
    content: `Got the latest FastAPI WebSocket patterns from Context7. Using asyncio.to_thread() for the CPU-bound transcription is key for not blocking the event loop. Let me implement this.`
  },
  {
    type: 'tool_use',
    name: 'Write',
    id: 'toolu_01C7Write',
    params: {
      file_path: '/home/bliss/dev/haven/apps/server/src/routes/audio.py',
      content: `"""Real-time audio streaming with WebSocket."""
from fastapi import APIRouter, WebSocket, WebSocketDisconnect
import asyncio
from ..services.transcription import transcribe_audio

router = APIRouter()

@router.websocket("/ws/audio")
async def audio_stream(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            audio_chunk = await websocket.receive_bytes()
            transcription = await asyncio.to_thread(transcribe_audio, audio_chunk)
            await websocket.send_json({
                "type": "transcription",
                "text": transcription,
                "is_final": True
            })
    except WebSocketDisconnect:
        pass  # Client disconnected gracefully`
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01C7Write',
    content: 'File created successfully'
  },
  {
    type: 'assistant',
    content: `Audio WebSocket route created using Context7's recommended patterns. The async threading ensures transcription doesn't block other connections.`
  }
];

// ============================================================================
// 18. Tool Verification Flow - Full Development Cycle
// ============================================================================

export const fullVerificationConversation: ConversationMessage[] = [
  {
    type: 'assistant',
    content: `Implementation complete. Let me verify everything works end-to-end.`
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Verify1',
    params: {
      command: 'pnpm validate',
      description: 'Run typecheck and lint'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Verify1',
    content: `✓ Typecheck passed (0 errors)
✓ Lint passed (0 warnings)
Checked 127 files in 1.2s`
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Verify2',
    params: {
      command: 'pnpm test',
      description: 'Run test suite'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Verify2',
    content: `Test Suites: 8 passed, 8 total
Tests:       47 passed, 47 total
Snapshots:   12 passed, 12 total
Time:        4.2s`
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Verify3',
    params: {
      command: 'agent-browser open http://localhost:3000 && agent-browser screenshot final-ui.png',
      description: 'Visual verification of final UI'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Verify3',
    content: `✓ Screenshot saved: final-ui.png
UI renders correctly with all components visible`
  },
  {
    type: 'tool_use',
    name: 'mcp__codex-cli__review',
    id: 'toolu_01Verify4',
    params: {
      uncommitted: true,
      title: 'Final review before commit'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Verify4',
    content: `## Pre-Commit Review

Files changed: 23
Lines added: 847
Lines removed: 112

### Review Summary
✅ All changes follow project conventions
✅ No security issues detected
✅ Tests cover new functionality
✅ Types are properly defined

**APPROVED** - Ready to commit`
  },
  {
    type: 'assistant',
    content: `All verification passes:
- ✓ Types check
- ✓ Lint clean
- ✓ 47 tests passing
- ✓ UI verified visually
- ✓ Codex approved

Ready to commit!`
  }
];

// ============================================================================
// 19. Live Steering - Real-time Direction from User
// ============================================================================

/**
 * Shows how a user can steer the agent mid-task with quick interjections.
 * This is the magic of collaborative coding - not "fire and forget" but active co-piloting.
 */
export const liveSteeringConversation: ConversationMessage[] = [
  {
    type: 'user',
    content: `build the voice panel component for the dashboard`
  },
  {
    type: 'assistant',
    content: `I'll create a VoicePanel component with waveform visualization and controls. Let me start with the structure.`
  },
  {
    type: 'tool_use',
    name: 'Write',
    id: 'toolu_01Steer1',
    params: {
      file_path: 'src/components/VoicePanel.tsx',
      content: '// VoicePanel component...'
    }
  },
  {
    type: 'user',
    content: `oh actually use motion for the animations not css`
  },
  {
    type: 'assistant',
    content: `Good call - Motion will give us much smoother spring physics for the waveform. Updating to use motion/react.`
  },
  {
    type: 'tool_use',
    name: 'Edit',
    id: 'toolu_01Steer2',
    params: {
      file_path: 'src/components/VoicePanel.tsx',
      old_string: 'import React from',
      new_string: "import { motion, AnimatePresence } from 'motion/react';\nimport React from"
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Steer2',
    content: 'File updated successfully'
  },
  {
    type: 'user',
    content: `also add a pulsing indicator when it's listening`
  },
  {
    type: 'assistant',
    content: `Adding a pulsing dot with motion's animate prop for the listening state.`
  },
  {
    type: 'tool_use',
    name: 'Edit',
    id: 'toolu_01Steer3',
    params: {
      file_path: 'src/components/VoicePanel.tsx',
      old_string: '{isListening && <span>Listening</span>}',
      new_string: `{isListening && (
        <motion.div
          className="w-3 h-3 rounded-full bg-neon-cyan"
          animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      )}`
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Steer3',
    content: 'File updated successfully'
  },
  {
    type: 'user',
    content: `love it. make the waveform bars neon cyan with a glow effect`
  },
  {
    type: 'assistant',
    content: `Adding the SilkCircuit neon cyan with a subtle box-shadow glow.`
  },
  {
    type: 'tool_use',
    name: 'Edit',
    id: 'toolu_01Steer4',
    params: {
      file_path: 'src/components/VoicePanel.tsx',
      old_string: 'className="waveform-bar"',
      new_string: 'className="waveform-bar bg-neon-cyan" style={{ boxShadow: "0 0 10px #80ffea40" }}'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Steer4',
    content: 'File updated successfully'
  },
  {
    type: 'user',
    content: `perfect. verify it with agent-browser`
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Steer5',
    params: {
      command: 'agent-browser open http://localhost:3000 && agent-browser snapshot -i',
      description: 'Verify VoicePanel in browser'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Steer5',
    content: `Interactive elements:
@e1 button "Start Listening" [class contains "neon-cyan"]
@e2 div.waveform [12 bars visible, animated]
Pulsing indicator: not visible (listening=false)`
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Steer6',
    params: {
      command: 'agent-browser click @e1 && sleep 1 && agent-browser screenshot voice-panel-listening.png',
      description: 'Activate listening and capture'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Steer6',
    content: `✓ Clicked @e1
✓ Pulsing indicator now visible
✓ Waveform animating with glow effect
✓ Screenshot saved: voice-panel-listening.png`
  },
  {
    type: 'assistant',
    content: `VoicePanel verified. The neon cyan waveform has the glow effect, pulsing indicator works. Screenshot captured. Want me to continue with the rest of the dashboard?`
  },
  {
    type: 'user',
    content: `yes but hold on let me check the screenshot first`
  },
  {
    type: 'assistant',
    content: `Take your time! I'll wait for your feedback before continuing.`
  }
];

// ============================================================================
// 20. Skill Invocation - Using Built-in Skills
// ============================================================================

export const skillInvocationConversation: ConversationMessage[] = [
  {
    type: 'user',
    content: `/commit`
  },
  {
    type: 'tool_use',
    name: 'Skill',
    id: 'toolu_01Skill1',
    params: {
      skill: 'commit'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Skill1',
    content: 'Skill loaded: commit'
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Skill2',
    params: {
      command: 'git status && git diff --staged',
      description: 'Check staged changes'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Skill2',
    content: `On branch feature/voice-panel
Changes to be committed:
  new file:   src/components/VoicePanel.tsx
  modified:   src/pages/Dashboard.tsx
  new file:   src/hooks/useVoiceInput.ts

3 files changed, 247 insertions(+)`
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Skill3',
    params: {
      command: 'git log --oneline -5',
      description: 'Check recent commit style'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Skill3',
    content: `a1b2c3d feat(dashboard): add room selector component
e4f5g6h fix(voice): handle microphone permission denial
i7j8k9l feat(core): implement MCP tool registry
m0n1o2p chore(deps): update motion to v12.29.0`
  },
  {
    type: 'assistant',
    content: `Creating commit with conventional format matching your project style.`
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Skill4',
    params: {
      command: `git commit -m "$(cat <<'EOF'
feat(voice): add VoicePanel component with waveform visualization

- Add animated waveform using motion/react spring physics
- Implement pulsing listening indicator
- Add neon cyan glow effect matching SilkCircuit design
- Create useVoiceInput hook for microphone handling

Co-Authored-By: Claude <noreply@anthropic.com>
EOF
)"`,
      description: 'Create commit with conventional message'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Skill4',
    content: `[feature/voice-panel p3q4r5s] feat(voice): add VoicePanel component with waveform visualization
 3 files changed, 247 insertions(+)
 create mode 100644 src/components/VoicePanel.tsx
 create mode 100644 src/hooks/useVoiceInput.ts`
  },
  {
    type: 'assistant',
    content: `Committed! The message follows your conventional commit format with a descriptive body. Ready to push or continue working?`
  }
];

// ============================================================================
// 21. Sibyl Context Injection - Knowledge Graph Memory
// ============================================================================

/**
 * Shows the automatic context injection from Sibyl's knowledge graph.
 * This is persistent memory that survives across sessions - injected by SessionStart hook.
 */
export const sibylContextConversation: ConversationMessage[] = [
  {
    type: 'tool_use',
    name: 'SessionStart:hook',
    id: 'hook_sibyl_inject',
    params: { event: 'SessionStart', source: 'sibyl-context-hook' }
  },
  {
    type: 'tool_result',
    toolUseId: 'hook_sibyl_inject',
    content: `<system-reminder>
SessionStart hook additional context:

**Sibyl Context:** _Sibyl is your knowledge graph. Run \`/sibyl\` for full CLI instructions._

**Relevant Knowledge Found:**

• **MCP servers** (topic)
  Central hub built to aggregate tools from MCP servers with prefixed naming (server-name.tool-name). Supports tool discovery, routing via dict lookup, dynamic server registration, hot-reload, and health checks.

• **haven-core MCP server** (topic)
  Implemented haven-core MCP server with 8 core tools: getcurrenttime, getroomcontext, settimer, sendnotification, getdevicestates, controldevice. Includes room-aware context injection using @tool decorator.

• **Voice pipeline architecture** (pattern)
  Audio flow: Oboe capture → Opus encoding → MQTT publish → Server decode → VAD → faster-whisper → Claude → TTS → MQTT → playback. Latency target: <500ms end-to-end.

**Recent Tasks:**
- [ ] IN_PROGRESS: Implement MCP server hub with dynamic registration
- [x] COMPLETED: Add WebSocket audio streaming to FastAPI
- [x] COMPLETED: Create VoicePanel component with waveform
</system-reminder>`
  },
  {
    type: 'user',
    content: `continue with the mcp server hub task`
  },
  {
    type: 'assistant',
    content: `Got it! Sibyl shows I was working on the MCP server hub with dynamic registration. Let me pick up where I left off - the voice pipeline pattern gives me the context I need.`
  },
  {
    type: 'tool_use',
    name: 'Read',
    id: 'toolu_01Sibyl1',
    params: {
      file_path: '/home/bliss/dev/haven/apps/server/src/mcp/hub.py'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Sibyl1',
    content: `"""MCP Server Hub - Dynamic server aggregation."""
from typing import Dict, Any
from mcp import Server

class MCPHub:
    def __init__(self):
        self.servers: Dict[str, Server] = {}
        self._tools_cache: Dict[str, callable] = {}

    async def register(self, name: str, server: Server):
        """Register an MCP server with prefixed tool names."""
        self.servers[name] = server
        for tool in await server.list_tools():
            prefixed = f"{name}.{tool.name}"
            self._tools_cache[prefixed] = tool
        # TODO: Add health check registration
        # TODO: Implement hot-reload on server changes`
  },
  {
    type: 'assistant',
    content: `Found my TODO markers. The pattern from Sibyl mentioned health checks - let me implement that next using the approach I documented.`
  },
  {
    type: 'tool_use',
    name: 'Edit',
    id: 'toolu_01Sibyl2',
    params: {
      file_path: '/home/bliss/dev/haven/apps/server/src/mcp/hub.py',
      old_string: '# TODO: Add health check registration',
      new_string: `await self._register_health_check(name, server)`
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Sibyl2',
    content: 'File updated successfully'
  },
  {
    type: 'assistant',
    content: `Sibyl's persistent context let me resume instantly - no need to re-explain the architecture or find the files. The knowledge graph remembered the patterns and my progress.`
  }
];

// ============================================================================
// 22. Sibyl Task Tracking - In-Session Memory
// ============================================================================

export const sibylTaskTrackingConversation: ConversationMessage[] = [
  {
    type: 'user',
    content: `let's implement the display app features. we need: 1) weather widget 2) calendar integration 3) music controls`
  },
  {
    type: 'tool_use',
    name: 'TaskCreate',
    id: 'toolu_01Task1',
    params: {
      subject: 'Implement weather widget for Display app',
      description: 'Create weather widget showing current conditions and forecast using OpenWeatherMap API',
      activeForm: 'Implementing weather widget'
    }
  },
  {
    type: 'tool_use',
    name: 'TaskCreate',
    id: 'toolu_01Task2',
    params: {
      subject: 'Add calendar integration',
      description: 'Integrate with Google Calendar API to show upcoming events on the display',
      activeForm: 'Adding calendar integration'
    }
  },
  {
    type: 'tool_use',
    name: 'TaskCreate',
    id: 'toolu_01Task3',
    params: {
      subject: 'Build music control panel',
      description: 'Create music controls with Spotify/librespot integration for playback control',
      activeForm: 'Building music controls'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Task1',
    content: 'Task created: #1 Implement weather widget for Display app'
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Task2',
    content: 'Task created: #2 Add calendar integration'
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Task3',
    content: 'Task created: #3 Build music control panel'
  },
  {
    type: 'assistant',
    content: `Created 3 tasks. Starting with the weather widget.`
  },
  {
    type: 'tool_use',
    name: 'TaskUpdate',
    id: 'toolu_01Task4',
    params: {
      taskId: '1',
      status: 'in_progress'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Task4',
    content: 'Task #1 status: in_progress'
  },
  {
    type: 'assistant',
    content: `Working on weather widget now. I'll update progress as I go.`
  }
];

// ============================================================================
// 23. NOOB MODE - What NOT to do (for comedic effect)
// ============================================================================

/**
 * A hilarious example of BAD prompting practices.
 * Every developer has done at least half of these. We've all been there.
 */
export const noobConversation: ConversationMessage[] = [
  {
    type: 'user',
    content: 'make the app'
  },
  {
    type: 'assistant',
    content: `I'd be happy to help you build an app! To get started, I need some context:

1. What kind of app are you building? (web, mobile, CLI, etc.)
2. What language/framework would you like to use?
3. What should the app do?
4. Do you have an existing codebase I should look at?`
  },
  {
    type: 'user',
    content: 'you know, THE app. the one i told you about'
  },
  {
    type: 'assistant',
    content: `I don't have any previous context about your app - each conversation starts fresh. Could you describe what you're building? Even a brief summary would help me understand what you need.`
  },
  {
    type: 'user',
    content: 'ugh fine. its like uber but for dogs. just make it'
  },
  {
    type: 'assistant',
    content: `A dog-walking/transport service app - fun idea! Let me ask a few clarifying questions:

1. Should I start with the mobile app, web dashboard, or backend API?
2. What's your preferred tech stack?
3. Are you starting from scratch or do you have existing code?`
  },
  {
    type: 'user',
    content: 'idk just pick something. use the good one'
  },
  {
    type: 'tool_use',
    name: 'Glob',
    params: {
      pattern: '**/*.{ts,js,py,go}',
      path: '/home/user/projects/dog-app'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01noob001',
    content: 'No files found matching pattern',
    isError: true
  },
  {
    type: 'assistant',
    content: `I don't see any existing code. Should I scaffold a new project? I'll need to know:
- Frontend framework (React, Vue, Svelte?)
- Backend (Node, Python, Go?)
- Database preference?`
  },
  {
    type: 'user',
    content: 'just do react or whatever. make it look nice like that app my friend showed me'
  },
  {
    type: 'assistant',
    content: `I'll set up a React project with a nice UI. I don't know which app your friend showed you, but I can use a modern design system. Let me create a basic structure:`
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: {
      command: 'npm create vite@latest dog-uber --template react-ts',
      description: 'Create new Vite React TypeScript project'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01noob002',
    content: `Scaffolding project in /home/user/projects/dog-uber...

Done. Now run:
  cd dog-uber
  npm install
  npm run dev`
  },
  {
    type: 'user',
    content: 'no not that framework use the other one'
  },
  {
    type: 'assistant',
    content: `Which framework would you prefer? Some popular options:
- **Next.js** - React with SSR, great for full-stack
- **Remix** - Modern React framework
- **Vue/Nuxt** - Alternative to React ecosystem
- **Svelte/SvelteKit** - Lighter weight, less boilerplate`
  },
  {
    type: 'user',
    content: 'the one everyone uses. you should know this'
  },
  {
    type: 'assistant',
    content: `Next.js is currently the most popular React framework. Let me set that up instead:`
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: {
      command: 'npx create-next-app@latest dog-uber-next --typescript --tailwind --app',
      description: 'Create Next.js app with TypeScript and Tailwind'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01noob003',
    content: `Creating a new Next.js app in /home/user/projects/dog-uber-next.

Using npm.

Initializing project with template: app-tw

Installing dependencies:
- react
- react-dom
- next

Installing devDependencies:
- typescript
- @types/node
- @types/react
- tailwindcss
- postcss

Success! Created dog-uber-next at /home/user/projects/dog-uber-next`
  },
  {
    type: 'user',
    content: 'ok add the login thing'
  },
  {
    type: 'assistant',
    content: `I'll add authentication. What login method do you need?
- Email/password
- Social logins (Google, Apple, Facebook)
- Phone number/SMS
- Magic links

And which auth provider - NextAuth.js, Clerk, Auth0, Supabase Auth?`
  },
  {
    type: 'user',
    content: 'all of them. and make it secure. also the database'
  },
  {
    type: 'assistant',
    content: `I'll set up NextAuth.js with multiple providers and add a database. For the database, I'll use Prisma with PostgreSQL - a solid choice for this kind of app.`
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: {
      command: 'cd /home/user/projects/dog-uber-next && npm install next-auth @prisma/client && npx prisma init',
      description: 'Install NextAuth and Prisma'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01noob004',
    content: `added 24 packages in 3s

✔ Your Prisma schema was created at prisma/schema.prisma
✔ You can now open it in your favorite editor.

Next steps:
1. Set the DATABASE_URL in the .env file
2. Set the provider of the datasource block to match your database
3. Run prisma db push to push the schema`
  },
  {
    type: 'user',
    content: 'it doesnt work'
  },
  {
    type: 'assistant',
    content: `Could you share more details about what's not working?
- What error message are you seeing?
- What command did you run?
- What did you expect to happen?`
  },
  {
    type: 'user',
    content: 'theres an error. fix it'
  },
  {
    type: 'assistant',
    content: `I can't see your screen or terminal. Could you paste the error message here? That will help me diagnose the issue.`
  },
  {
    type: 'user',
    content: 'idk something about env. this is taking forever btw'
  },
  {
    type: 'assistant',
    content: `Ah, you likely need to set up your environment variables. The DATABASE_URL needs to be configured in your .env file. Let me check:`
  },
  {
    type: 'tool_use',
    name: 'Read',
    params: {
      file_path: '/home/user/projects/dog-uber-next/.env'
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01noob005',
    content: `DATABASE_URL="postgresql://johndoe:randompassword@localhost:5432/mydb?schema=public"`
  },
  {
    type: 'assistant',
    content: `The .env file has a placeholder DATABASE_URL. You'll need to either:
1. Set up a local PostgreSQL database, or
2. Use a cloud database (Supabase, Neon, PlanetScale)

Which would you prefer?`
  },
  {
    type: 'user',
    content: 'just make it work locally. also i changed my mind i want it to be for cats not dogs'
  },
  {
    type: 'assistant',
    content: `Got it - cat transport app now! I'll update the naming and set up a local database. Do you have PostgreSQL installed locally, or should I use SQLite for development?`
  },
  {
    type: 'user',
    content: 'why are you asking so many questions just build it. my friend said claude can build entire apps in like 5 minutes'
  },
  {
    type: 'assistant',
    content: `I want to build you something that actually works for your needs, which requires understanding what those needs are. I'm not trying to be difficult - the questions I'm asking are ones you'll need to answer eventually anyway.

Let me make some reasonable defaults and proceed:
- SQLite for local dev (no setup required)
- Email + Google login
- Basic cat/owner/ride data models

Does that work for you?`
  },
  {
    type: 'user',
    content: 'fine whatever. also add AI to it'
  },
  {
    type: 'assistant',
    content: `What AI features did you have in mind?
- Cat breed detection from photos?
- Smart ride matching/routing?
- Chatbot for customer support?
- Something else?`
  },
  {
    type: 'user',
    content: 'all of it. make it use gpt. actually no use claude. wait can it use both? make it use the best one'
  },
  {
    type: 'tool_use',
    name: 'Write',
    params: {
      file_path: '/home/user/projects/dog-uber-next/REQUIREMENTS.md',
      content: `# Cat-Uber Requirements (Best Effort Interpretation)

## Overview
- Uber-like app but for cats (previously dogs)
- Should "look nice" (design TBD)
- Needs to "just work"

## Features Requested
- [ ] Authentication - "all of them"
- [ ] Database - "the database"
- [ ] AI features - "all of it"
- [ ] LLM integration - "use the best one"

## Open Questions
1. What does a ride look like?
2. What's the business model?
3. Who are the users?
4. Mobile app or web only?

## Notes
- Requirements gathered through conversation
- Many assumptions made due to limited context`
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01noob006',
    content: 'File written successfully'
  },
  {
    type: 'assistant',
    content: `I've created a requirements doc to capture what we've discussed. I'd strongly recommend we align on these open questions before building more.`
  },
  {
    type: 'user',
    content: 'i said build it not write documents. you keep stalling. just MAKE. THE. APP.'
  },
  {
    type: 'assistant',
    content: `Alright, building with the defaults. Here we go:`
  },
  {
    type: 'tool_use',
    name: 'Write',
    params: {
      file_path: '/home/user/projects/dog-uber-next/prisma/schema.prisma',
      content: `datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}

model User {
  id    String @id @default(cuid())
  email String @unique
  name  String?
  cats  Cat[]
}

model Cat {
  id      String @id @default(cuid())
  name    String
  breed   String?
  owner   User   @relation(fields: [ownerId], references: [id])
  ownerId String
}`
    }
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01noob007',
    content: 'File written successfully'
  },
  {
    type: 'user',
    content: 'wait i want it to be a website not an app. and use python instead. actually forget it this is useless'
  }
];
