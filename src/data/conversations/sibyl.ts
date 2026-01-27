/**
 * Sibyl knowledge graph and task tracking conversations
 */
import type { ConversationMessage } from './types';

/**
 * Main Sibyl demo - user asks to use sibyl, Claude invokes the skill
 */
export const sibylSkillConversation: ConversationMessage[] = [
  {
    type: 'tool_use',
    name: 'SessionStart:hook',
    id: 'toolu_hook_sibyl',
    params: { event: 'SessionStart', source: 'sibyl-context-hook' },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_hook_sibyl',
    content: `<system-reminder>
Sibyl connected. New project detected: haven

**Relevant patterns from other projects:**
• MCP tool caching: cache schemas not results (40% faster)
• Parallel agents: assign file ownership to prevent conflicts

**No existing tasks.** Run /sibyl to initialize.
</system-reminder>`,
  },
  {
    type: 'user',
    content: `use sibyl to track all our work, then let's rip! work in parallel streams. be sure that subagents are mindful of each others work and commit only their own work as they proceed. lint/test/typecheck as you go. cross check all work with the codex mcp server and agent-browser`,
  },
  {
    type: 'assistant',
    content: `New project - Sibyl found relevant patterns from past work. Let me set up the project structure with epics and tasks.`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_sibyl_epic',
    params: { command: 'sibyl epic create "Server Infrastructure" "Voice System" "Client Apps"' },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_sibyl_epic',
    content: `✓ Created 3 epics:
  epic_001   Server Infrastructure
  epic_002   Voice System
  epic_003   Client Apps`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_sibyl_tasks',
    params: {
      command:
        'sibyl task add --epic epic_001 "MCP server framework" "Claude SDK integration" "API endpoints" && sibyl task add --epic epic_002 "Voice pipeline" "Wake word detection" && sibyl task add --epic epic_003 "Android display app" "Web dashboard"',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_sibyl_tasks',
    content: `✓ Created 7 tasks across 3 epics:

Server Infrastructure:
  task_3d17d9   MCP server framework        critical
  task_dde1d9   Claude SDK integration      critical
  task_a8f2c1   API endpoints               high

Voice System:
  task_f72b34   Voice pipeline              critical
  task_b91e42   Wake word detection         high

Client Apps:
  task_c91b27   Android display app         critical
  task_e4d8f3   Web dashboard               high`,
  },
  {
    type: 'assistant',
    content: `Project structured. Now launching parallel agents - each owns their files and commits independently.`,
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_agent_mcp',
    params: {
      description: 'MCP framework',
      prompt: 'Build MCP server. Own: apps/server/src/mcp/*. Ruff/mypy as you go.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_agent_voice',
    params: {
      description: 'Voice pipeline',
      prompt: 'Implement VAD + Whisper. Own: packages/haven-voice/*. Pytest after changes.',
    },
  },
  {
    type: 'tool_use',
    name: 'Task',
    id: 'toolu_agent_android',
    params: {
      description: 'Android app',
      prompt: 'Build Compose UI. Own: apps/android/*. Ktlint check.',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_agent_mcp',
    content: `Async agent launched successfully.\noutput_file: ~/.claude/agents/mcp-framework.txt`,
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_agent_voice',
    content: `Async agent launched successfully.\noutput_file: ~/.claude/agents/voice-pipeline.txt`,
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_agent_android',
    content: `Async agent launched successfully.\noutput_file: ~/.claude/agents/android-app.txt`,
  },
  {
    type: 'assistant',
    content: `3 parallel streams running. I'll handle Claude SDK integration and orchestrate. Marking tasks in-progress.`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_sibyl_start_all',
    params: { command: 'sibyl task start task_3d17d9 task_f72b34 task_c91b27 task_dde1d9' },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_sibyl_start_all',
    content: `✓ 4 tasks → doing
  Agents assigned. Sibyl tracking all streams.`,
  },
  {
    type: 'assistant',
    content: `All streams active. Codex will review completions, agent-browser will verify UI. Let's build.`,
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_agent_mcp',
    content: `Agent complete. MCP server framework implemented with tool routing, health checks, and hot-reload. All tests passing. Committed: 847 lines.`,
  },
  {
    type: 'assistant',
    content: `MCP framework done. Completing task with learnings so future sessions can find this.`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_sibyl_complete_mcp',
    params: {
      command:
        'sibyl task complete task_3d17d9 --hours 1.2 --learnings "MCP tool caching: cache schemas not results for 40% speedup. Health checks need 5s timeout for slow servers."',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_sibyl_complete_mcp',
    content: `✓ Completed: MCP server framework
  Time: 1.2h | Episode created → searchable`,
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_agent_voice',
    content: `Agent complete. Voice pipeline with Silero VAD + faster-whisper. Latency: 180ms. Pytest passing. Committed: 612 lines.`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_sibyl_complete_voice',
    params: {
      command:
        'sibyl task complete task_f72b34 --hours 1.5 --learnings "Silero VAD threshold 0.5 optimal for home environment. Chunk size 512 samples balances latency vs accuracy."',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_sibyl_complete_voice',
    content: `✓ Completed: Voice pipeline
  Time: 1.5h | Episode created → searchable`,
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_agent_android',
    content: `Agent complete. Compose UI with voice panel, device grid, room selector. Ktlint clean. Committed: 923 lines.`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_sibyl_complete_android',
    params: {
      command:
        'sibyl task complete task_c91b27 --hours 1.8 --learnings "Compose LaunchedEffect for audio capture lifecycle. Remember to release AudioRecord in onDispose."',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_sibyl_complete_android',
    content: `✓ Completed: Android display app
  Time: 1.8h | Episode created → searchable`,
  },
  {
    type: 'assistant',
    content: `All 3 streams complete. Learnings captured - next session will find these patterns instantly. Running final cross-check with Codex.`,
  },
];

/**
 * Shows the automatic context injection from Sibyl's knowledge graph.
 * This is persistent memory that survives across sessions - injected by SessionStart hook.
 */
export const sibylContextConversation: ConversationMessage[] = [
  {
    type: 'tool_use',
    name: 'SessionStart:hook',
    id: 'hook_sibyl_inject',
    params: { event: 'SessionStart', source: 'sibyl-context-hook' },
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
</system-reminder>`,
  },
  {
    type: 'user',
    content: `continue with the mcp server hub task`,
  },
  {
    type: 'assistant',
    content: `Got it! Sibyl shows I was working on the MCP server hub with dynamic registration. Let me pick up where I left off - the voice pipeline pattern gives me the context I need.`,
  },
  {
    type: 'tool_use',
    name: 'Read',
    id: 'toolu_01Sibyl1',
    params: { file_path: '/home/bliss/dev/haven/apps/server/src/mcp/hub.py' },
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
        # TODO: Implement hot-reload on server changes`,
  },
  {
    type: 'assistant',
    content: `Found my TODO markers. The pattern from Sibyl mentioned health checks - let me implement that next using the approach I documented.`,
  },
  {
    type: 'tool_use',
    name: 'Edit',
    id: 'toolu_01Sibyl2',
    params: {
      file_path: '/home/bliss/dev/haven/apps/server/src/mcp/hub.py',
      old_string: '# TODO: Add health check registration',
      new_string: `await self._register_health_check(name, server)`,
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Sibyl2',
    content: 'File updated successfully',
  },
  {
    type: 'assistant',
    content: `Sibyl's persistent context let me resume instantly - no need to re-explain the architecture or find the files. The knowledge graph remembered the patterns and my progress.`,
  },
];

export const sibylTaskTrackingConversation: ConversationMessage[] = [
  {
    type: 'user',
    content: `let's implement the display app features. we need: 1) weather widget 2) calendar integration 3) music controls`,
  },
  {
    type: 'tool_use',
    name: 'TaskCreate',
    id: 'toolu_01Task1',
    params: {
      subject: 'Implement weather widget for Display app',
      description:
        'Create weather widget showing current conditions and forecast using OpenWeatherMap API',
      activeForm: 'Implementing weather widget',
    },
  },
  {
    type: 'tool_use',
    name: 'TaskCreate',
    id: 'toolu_01Task2',
    params: {
      subject: 'Add calendar integration',
      description: 'Integrate with Google Calendar API to show upcoming events on the display',
      activeForm: 'Adding calendar integration',
    },
  },
  {
    type: 'tool_use',
    name: 'TaskCreate',
    id: 'toolu_01Task3',
    params: {
      subject: 'Build music control panel',
      description: 'Create music controls with Spotify/librespot integration for playback control',
      activeForm: 'Building music controls',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Task1',
    content: 'Task created: #1 Implement weather widget for Display app',
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Task2',
    content: 'Task created: #2 Add calendar integration',
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Task3',
    content: 'Task created: #3 Build music control panel',
  },
  {
    type: 'assistant',
    content: `Created 3 tasks. Starting with the weather widget.`,
  },
  {
    type: 'tool_use',
    name: 'TaskUpdate',
    id: 'toolu_01Task4',
    params: { taskId: '1', status: 'in_progress' },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Task4',
    content: 'Task #1 status: in_progress',
  },
  {
    type: 'assistant',
    content: `Working on weather widget now. I'll update progress as I go.`,
  },
];
