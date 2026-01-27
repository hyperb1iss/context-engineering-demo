/**
 * Research and documentation lookup conversations
 */
import type { ConversationMessage } from './types';

export const mcpWebSearchConversation: ConversationMessage[] = [
  {
    type: 'user',
    content: `Research the latest MCP (Model Context Protocol) features for Project Haven. We need to understand how to build a custom MCP server for home automation.`,
  },
  {
    type: 'tool_use',
    name: 'WebSearch',
    id: 'toolu_01MCPSearch001',
    params: { query: 'anthropic model context protocol MCP 2025 latest features' },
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
   Native MCP server for Home Assistant enables Claude to control smart home devices...`,
  },
  {
    type: 'tool_use',
    name: 'mcp__plugin_context7_context7__resolve-library-id',
    id: 'toolu_01MCPResolve',
    params: {
      libraryName: 'mcp python sdk',
      query: 'How to build a Model Context Protocol server in Python',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01MCPResolve',
    content: `Resolved library: /anthropic/mcp-python-sdk
Description: Official Python SDK for the Model Context Protocol
Documentation coverage: 847 code snippets
Benchmark Score: 94`,
  },
  {
    type: 'tool_use',
    name: 'mcp__plugin_context7_context7__query-docs',
    id: 'toolu_01MCPDocs',
    params: {
      libraryId: '/anthropic/mcp-python-sdk',
      query: 'How to create MCP server with custom tools and streaming responses',
    },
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
- Resource subscriptions for real-time state changes`,
  },
  {
    type: 'assistant',
    content: `Found the latest MCP patterns. The Python SDK supports streaming responses and has great Home Assistant integration examples. Writing research doc now.`,
  },
];

export const context7ComposeConversation: ConversationMessage[] = [
  {
    type: 'user',
    content: `Build an audio waveform visualizer for the Haven Voice app using Jetpack Compose. Research the latest Compose animation and Canvas APIs.`,
  },
  {
    type: 'tool_use',
    name: 'mcp__plugin_context7_context7__resolve-library-id',
    id: 'toolu_01ComposeResolve',
    params: {
      libraryName: 'jetpack compose',
      query: 'Canvas drawing and animations for audio waveform visualization',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01ComposeResolve',
    content: `Resolved library: /androidx/compose
Description: Modern Android UI toolkit for building native interfaces
Documentation coverage: 2,341 code snippets
Benchmark Score: 97`,
  },
  {
    type: 'tool_use',
    name: 'mcp__plugin_context7_context7__query-docs',
    id: 'toolu_01ComposeDocs',
    params: {
      libraryId: '/androidx/compose',
      query: 'Canvas drawing with animations for real-time audio visualization waveform',
    },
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

For smooth real-time updates, collect audio amplitudes in a Flow and use \`collectAsState()\`.`,
  },
  {
    type: 'assistant',
    content: `Got the Compose Canvas patterns. Using Kotlin Flows for streaming amplitude data. The waveform will animate smoothly using infiniteTransition.`,
  },
];

export const context7DocsConversation: ConversationMessage[] = [
  {
    type: 'user',
    content: `Set up the Python backend with the latest FastAPI patterns. Need WebSocket support for real-time audio.`,
  },
  {
    type: 'tool_use',
    name: 'mcp__plugin_context7_context7__resolve-library-id',
    id: 'toolu_01C7Resolve',
    params: { libraryName: 'fastapi', query: 'WebSocket with streaming audio binary data' },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01C7Resolve',
    content: `Resolved library: /tiangolo/fastapi
Description: Modern, fast web framework for building APIs with Python
Documentation coverage: 1,567 code snippets
Benchmark Score: 96`,
  },
  {
    type: 'tool_use',
    name: 'mcp__plugin_context7_context7__query-docs',
    id: 'toolu_01C7Query',
    params: {
      libraryId: '/tiangolo/fastapi',
      query: 'WebSocket streaming binary audio data with async background tasks',
    },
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
            audio_chunk = await websocket.receive_bytes()
            transcription = await asyncio.to_thread(transcribe_audio, audio_chunk)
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
- Handle disconnect gracefully`,
  },
  {
    type: 'assistant',
    content: `Got the latest FastAPI WebSocket patterns from Context7. Using asyncio.to_thread() for the CPU-bound transcription is key for not blocking the event loop. Let me implement this.`,
  },
];
