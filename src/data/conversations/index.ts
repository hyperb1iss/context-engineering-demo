/**
 * Conversation data re-exports
 * Split into modules for better organization
 */

// Error recovery and debugging
export {
  dependencyConflictConversation,
  errorRecoveryConversation,
  testDebugConversation,
} from './errors';

// Handoff and project kickoff
export {
  agentSpawnConversation,
  allResearchAgents,
  clarifyingQuestionsConversation,
  contextGatheringConversation,
  handoffConversation,
  handoffPromptOnly,
  questionsConversation,
  swarmSpawnConversation,
} from './handoff';
// Noob mode - what NOT to do
export { noobConversation } from './noob';
// Research and documentation
export {
  context7ComposeConversation,
  context7DocsConversation,
  mcpWebSearchConversation,
} from './research';
// Sibyl knowledge graph
export {
  sibylContextConversation,
  sibylSkillConversation,
  sibylTaskTrackingConversation,
} from './sibyl';

// Live steering and skills
export {
  liveSteeringConversation,
  skillInvocationConversation,
} from './steering';
// Tool verification
export {
  agentBrowserConversation,
  codexMCPConversation,
  fullVerificationConversation,
} from './tools';
// Types
export type {
  AgentSpawnMessage,
  AssistantMessage,
  ConversationMessage,
  ToolResultMessage,
  ToolUseMessage,
  UserMessage,
} from './types';

// Validation workflows - agent-browser, Codex, and Ralph Loop
export {
  agentBrowserValidation,
  claudeMdBestPractices,
  codexCrossCheck,
  ralphLoopConversation,
} from './validation';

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
src = ["src", "tests"]`,
};

export const conversationStats = {
  // From case-study-agent-context-planning.md
  totalAgentsSpawned: 117,
  researchDocsCreated: 90,
  researchLinesOfCode: 175000,
  productionCode: 4860,
  testsWritten: 55,
  reworkCommits: 0,
  sessionTimeHours: 6,
  parallelAgentWaves: 17,
  backgroundAgents: 88,
  technologiesResearched: [
    'Moonrepo',
    'faster-whisper',
    'Piper TTS',
    'openWakeWord',
    'MCP',
    'Jetpack Compose',
    'Oboe',
    'MQTT',
    'Home Assistant',
    'Graphiti',
    'Neo4j',
    'Next.js 16',
    'FastAPI',
    'Kotlin Coroutines',
    'Claude API',
    'Silero VAD',
    'RNNoise',
    'Opus codec',
    'LineageOS',
    'shadcn/ui',
    'Biome',
    'Redis',
    'PostgreSQL 18',
    'Docker Compose',
    'librespot',
    'Wyoming protocol',
    'microG',
    'Accessibility Services',
    'Playwright',
    'CalDAV',
  ],
  contextSourcesUsed: [
    '~/dev/conventions (project conventions)',
    '~/dev/sibyl (moon.yml, workspace.yml, auth patterns)',
    '@docs/plans/project-haven-plan.md (1,459-line plan)',
    'claude.ai brainstorm session (extended thinking)',
  ],
  keyDecisions: [
    'Native Kotlin (not React Native)',
    'MQTT for device communication',
    'MCP-first architecture',
    'HASS as source of truth',
    'Hybrid Claude + HASS Assist voice routing',
  ],
  clarifyingQuestionsAsked: 2,
  userAnswers: {
    androidApiLevel: 'API 33+ (Android 13)',
    monorepoTool: 'Moonrepo (from ~/dev/sibyl)',
  },
};
