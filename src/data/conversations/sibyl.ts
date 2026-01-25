/**
 * Sibyl knowledge graph and task tracking conversations
 */
import type { ConversationMessage } from './types';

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
    params: { file_path: '/home/bliss/dev/haven/apps/server/src/mcp/hub.py' }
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
    params: { taskId: '1', status: 'in_progress' }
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
