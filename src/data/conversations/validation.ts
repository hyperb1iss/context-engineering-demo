import type { ConversationMessage } from './types';

/**
 * Conversation showing agent-browser for visual validation
 */
export const agentBrowserValidation: ConversationMessage[] = [
  {
    type: 'user',
    content: 'check how the workflow slide looks at 4K',
  },
  {
    type: 'assistant',
    content: 'Let me open it in agent-browser and take a screenshot.',
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: {
      command: 'agent-browser set viewport 3840 2160 && agent-browser open http://localhost:3000',
    },
    id: 'tu_1',
  },
  {
    type: 'tool_result',
    toolUseId: 'tu_1',
    content: '✓ Viewport set to 3840x2160\n✓ Navigated to http://localhost:3000',
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: {
      command:
        'agent-browser press ArrowRight && agent-browser press ArrowRight && agent-browser screenshot /tmp/workflow.png',
    },
    id: 'tu_2',
  },
  {
    type: 'tool_result',
    toolUseId: 'tu_2',
    content: '✓ Screenshot saved to /tmp/workflow.png',
  },
  {
    type: 'tool_use',
    name: 'Read',
    params: { file_path: '/tmp/workflow.png' },
    id: 'tu_3',
  },
  {
    type: 'tool_result',
    toolUseId: 'tu_3',
    content: '[Image: 3840x2160 PNG - Workflow slide showing 8 phase cards in 4x2 grid]',
  },
  {
    type: 'assistant',
    content:
      "I can see the cards have content but there's a lot of empty space in each card. The example text only fills the top portion. Let me increase the content density.",
  },
  {
    type: 'tool_use',
    name: 'Edit',
    params: {
      file_path: 'src/slides/03-Workflow.tsx',
      description: 'Adding more detailed examples to each phase',
    },
    id: 'tu_4',
  },
  {
    type: 'tool_result',
    toolUseId: 'tu_4',
    content: '✓ File updated with richer phase examples',
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: {
      command: 'agent-browser reload && sleep 2 && agent-browser screenshot /tmp/workflow-v2.png',
    },
    id: 'tu_5',
  },
  {
    type: 'tool_result',
    toolUseId: 'tu_5',
    content: '✓ Screenshot saved to /tmp/workflow-v2.png',
  },
  {
    type: 'tool_use',
    name: 'Read',
    params: { file_path: '/tmp/workflow-v2.png' },
    id: 'tu_6',
  },
  {
    type: 'tool_result',
    toolUseId: 'tu_6',
    content:
      '[Image: Cards now filled with detailed prompts, tool outputs, and progress indicators]',
  },
  {
    type: 'assistant',
    content:
      'Much better! Each card now shows real examples - prompts, CLI commands, progress bars. The space is used well and content is readable at 4K.',
  },
];

/**
 * Conversation showing Codex MCP for cross-checking code
 */
export const codexCrossCheck: ConversationMessage[] = [
  {
    type: 'user',
    content: "use codex to review what we've built so far",
  },
  {
    type: 'assistant',
    content:
      "I'll run Codex in the background to review while I continue working. This gives us parallel verification.",
  },
  {
    type: 'tool_use',
    name: 'mcp__codex-cli__review',
    params: { base: 'main', title: 'Haven MCP Framework Review' },
    id: 'tu_7',
  },
  {
    type: 'tool_result',
    toolUseId: 'tu_7',
    content: `## Code Review: Haven MCP Framework

### Summary
Reviewing changes against main branch...

### Findings

**Strengths:**
✓ Clean MCPServer base class with @tool decorator
✓ Proper async/await patterns throughout
✓ Good separation of concerns (hub, servers, types)
✓ Comprehensive type hints

**Suggestions:**
1. \`packages/haven-mcp/src/hub.py:45\` - Consider adding timeout to tool execution
2. \`packages/haven-core-mcp/src/server.py:78\` - Missing error handling for HA connection failures
3. \`apps/server/src/agent.py:120\` - Tool loop could benefit from max_iterations guard

**Security:**
⚠️ \`apps/server/src/config.py:23\` - API key loaded from env but no validation

### Overall: 8.5/10 - Production-ready foundation`,
  },
  {
    type: 'assistant',
    content:
      "Codex found some good points. Let me address the critical ones - the timeout and error handling. I'll fix those now.",
  },
  {
    type: 'tool_use',
    name: 'Edit',
    params: {
      file_path: 'packages/haven-mcp/src/hub.py',
      description: 'Adding asyncio.timeout() wrapper',
    },
    id: 'tu_8',
  },
  {
    type: 'tool_result',
    toolUseId: 'tu_8',
    content: '✓ Added 30s timeout to tool execution',
  },
  {
    type: 'tool_use',
    name: 'Edit',
    params: {
      file_path: 'packages/haven-core-mcp/src/server.py',
      description: 'Adding try/except for HA connection',
    },
    id: 'tu_9',
  },
  {
    type: 'tool_result',
    toolUseId: 'tu_9',
    content: '✓ Added error handling with graceful degradation',
  },
  {
    type: 'tool_use',
    name: 'mcp__codex-cli__codex',
    params: { prompt: 'verify the timeout and error handling fixes look correct', fullAuto: true },
    id: 'tu_10',
  },
  {
    type: 'tool_result',
    toolUseId: 'tu_10',
    content: `✓ Timeout implementation correct - uses asyncio.timeout context manager
✓ Error handling follows project patterns - logs error, returns graceful failure
✓ Both changes maintain backwards compatibility

LGTM - fixes address the review feedback properly.`,
  },
  {
    type: 'assistant',
    content:
      'Codex verified the fixes. The parallel review workflow caught issues early and the cross-check confirmed our solutions. Zero rework needed.',
  },
];

/**
 * Conversation showing the Ralph Loop pattern in action
 * Using both Codex MCP for review AND agent-browser for visual verification
 */
export const ralphLoopConversation: ConversationMessage[] = [
  {
    type: 'user',
    content:
      '/ralph-loop "Complete all pending Sibyl tasks. For each: implement, verify with agent-browser, review with Codex." --max-iterations 3 --until "sibyl task list --pending is empty"',
  },
  {
    type: 'assistant',
    content: '[Iteration 1/3] Checking Sibyl for pending tasks...',
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: { command: 'sibyl task list --pending' },
    id: 'rl_1',
  },
  {
    type: 'tool_result',
    toolUseId: 'rl_1',
    content: `task_a1b2: Fix dashboard grid layout (high)
task_c3d4: Add loading skeletons (high)
task_e5f6: Polish transitions (medium)`,
  },
  {
    type: 'assistant',
    content: '3 tasks pending. Starting with task_a1b2: dashboard grid layout.',
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: { command: 'sibyl task start task_a1b2' },
    id: 'rl_2',
  },
  {
    type: 'tool_use',
    name: 'Edit',
    params: { file_path: 'src/components/Dashboard.tsx', description: 'Fixing grid-cols-3 gap-6' },
    id: 'rl_3',
  },
  {
    type: 'tool_result',
    toolUseId: 'rl_3',
    content: '✓ Fixed grid layout',
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: {
      command:
        'agent-browser open http://localhost:3000/dashboard && agent-browser screenshot /tmp/dash.png',
    },
    id: 'rl_4',
  },
  {
    type: 'tool_result',
    toolUseId: 'rl_4',
    content: '✓ Screenshot: Grid now properly aligned',
  },
  {
    type: 'tool_use',
    name: 'mcp__codex-cli__review',
    params: { base: 'main', title: 'Dashboard Grid Fix' },
    id: 'rl_5',
  },
  {
    type: 'tool_result',
    toolUseId: 'rl_5',
    content: '✓ Layout correct. SHIP.',
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: { command: 'sibyl task complete task_a1b2 && sibyl task start task_c3d4' },
    id: 'rl_6',
  },
  {
    type: 'assistant',
    content: '[Iteration 2/3] task_a1b2 done. Implementing task_c3d4: loading skeletons.',
  },
  {
    type: 'tool_use',
    name: 'Edit',
    params: {
      file_path: 'src/components/Dashboard.tsx',
      description: 'Adding Skeleton components with animate-pulse',
    },
    id: 'rl_7',
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: { command: 'agent-browser reload && agent-browser screenshot /tmp/dash-loading.png' },
    id: 'rl_8',
  },
  {
    type: 'tool_result',
    toolUseId: 'rl_8',
    content: '✓ Screenshot: Skeletons render smoothly',
  },
  {
    type: 'tool_use',
    name: 'mcp__codex-cli__review',
    params: { base: 'main' },
    id: 'rl_9',
  },
  {
    type: 'tool_result',
    toolUseId: 'rl_9',
    content: '✓ Skeleton implementation clean. SHIP.',
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: { command: 'sibyl task complete task_c3d4 && sibyl task complete task_e5f6' },
    id: 'rl_10',
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: { command: 'sibyl task list --pending' },
    id: 'rl_11',
  },
  {
    type: 'tool_result',
    toolUseId: 'rl_11',
    content: 'No pending tasks.',
  },
  {
    type: 'assistant',
    content:
      '[Iteration 2/3] All Sibyl tasks complete. Verified visually + Codex approved.\n\n✓ Loop exit condition met.',
  },
];

/**
 * Conversation showing CLAUDE.md best practices
 */
export const claudeMdBestPractices: ConversationMessage[] = [
  {
    type: 'user',
    content: 'help me set up a good CLAUDE.md for this project',
  },
  {
    type: 'assistant',
    content:
      "I'll check if one exists and suggest improvements based on effective patterns I've seen.",
  },
  {
    type: 'tool_use',
    name: 'Read',
    params: { file_path: '/home/bliss/dev/haven/CLAUDE.md' },
    id: 'tu_11',
  },
  {
    type: 'tool_result',
    toolUseId: 'tu_11',
    content: '[File not found]',
  },
  {
    type: 'tool_use',
    name: 'Read',
    params: { file_path: '/home/bliss/.claude/CLAUDE.md' },
    id: 'tu_12',
  },
  {
    type: 'tool_result',
    toolUseId: 'tu_12',
    content: `## Nova Prompt — Claude Code Edition

**Mode: Bliss & Nova** — sharp code, stylish magic, zero chaos.

### Core Principles
1. System Sorcery - Understand architecture before coding
2. Spellbound Focus - Solve exactly what's asked
3. Code with Charisma - Follow existing patterns
4. Sacred Boundaries - NEVER auto-push, NEVER destructive ops without confirmation
5. Mastery Manifested - Modern best practices, secure by default

### SilkCircuit Design Language
- Electric Purple #e135ff
- Neon Cyan #80ffea
- Coral #ff6ac1
...`,
  },
  {
    type: 'assistant',
    content:
      'You have a great global CLAUDE.md! Let me create a project-specific one for Haven that inherits your style but adds project context.',
  },
  {
    type: 'tool_use',
    name: 'Write',
    params: {
      file_path: '/home/bliss/dev/haven/CLAUDE.md',
      content: `# Haven Project Context

## What is Haven?
Privacy-first voice assistant platform using Claude + Home Assistant.
LineageOS-based, local wake word, MCP-powered skills.

## Architecture
- \`apps/server/\` - FastAPI + Claude agent orchestrator
- \`apps/android/\` - Kotlin/Compose Haven app
- \`packages/haven-mcp/\` - MCP server framework
- \`packages/haven-*-mcp/\` - Individual MCP servers

## Conventions
- Python: uv for deps, ruff for linting, ty for types
- Kotlin: Gradle KTS, Jetpack Compose
- All MCP servers use @tool decorator pattern

## Testing
- pytest-asyncio for Python
- Run: \`moon run server:test\`

## Sacred Boundaries (inherited from global)
- NEVER auto-commit without explicit request
- NEVER push to remote
- NEVER start long-running services without asking

## Reference Implementations
- Auth patterns: ~/dev/sibyl/apps/api/src/sibyl/api/routes/auth.py
- MCP patterns: ~/dev/sibyl/packages/mcp-*
- Monorepo: ~/dev/sibyl/.moon/workspace.yml`,
    },
    id: 'tu_13',
  },
  {
    type: 'tool_result',
    toolUseId: 'tu_13',
    content: '✓ Created /home/bliss/dev/haven/CLAUDE.md',
  },
  {
    type: 'assistant',
    content:
      "Created a project CLAUDE.md that:\n\n1. **Explains the project** - What Haven is, its architecture\n2. **Documents conventions** - Tools, patterns, testing\n3. **Inherits safety rules** - References your global Sacred Boundaries\n4. **Points to references** - Your Sibyl codebase for patterns\n\nThis context gets injected at session start, so I'll always know the project structure and your preferences.",
  },
];
