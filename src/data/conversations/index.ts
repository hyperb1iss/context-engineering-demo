/**
 * Conversation data re-exports
 * Split into modules for better organization
 */

// Types
export type {
  ConversationMessage,
  UserMessage,
  AssistantMessage,
  ToolUseMessage,
  ToolResultMessage,
  AgentSpawnMessage,
} from './types';

// Handoff and project kickoff
export {
  handoffConversation,
  clarifyingQuestionsConversation,
  contextGatheringConversation,
  agentSpawnConversation,
  allResearchAgents,
} from './handoff';

// Research and documentation
export {
  mcpWebSearchConversation,
  context7ComposeConversation,
  context7DocsConversation,
} from './research';

// Error recovery and debugging
export {
  errorRecoveryConversation,
  testDebugConversation,
  dependencyConflictConversation,
} from './errors';

// Tool verification
export {
  agentBrowserConversation,
  codexMCPConversation,
  fullVerificationConversation,
} from './tools';

// Live steering and skills
export {
  liveSteeringConversation,
  skillInvocationConversation,
} from './steering';

// Sibyl knowledge graph
export {
  sibylContextConversation,
  sibylTaskTrackingConversation,
} from './sibyl';

// Noob mode - what NOT to do
export { noobConversation } from './noob';

// Convention snippets and stats (kept in main file for now)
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
  web: "apps/web"
  docs: "docs"
  core: "packages/python/sibyl-core"`,

  pythonTemplate: `[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"

[project]
name = "{{project-name}}"
version = "0.1.0"
requires-python = ">=3.11"

[tool.ruff]
line-length = 100
target-version = "py311"
src = ["src", "tests"]`
};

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
