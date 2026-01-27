/**
 * Error recovery and debugging conversations
 */
import type { ConversationMessage } from './types';

export const errorRecoveryConversation: ConversationMessage[] = [
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01BuildFail',
    params: { command: 'pnpm build', description: 'Build the Next.js project' },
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
    isError: true,
  },
  {
    type: 'assistant',
    content: `Type error - transcript could be undefined. Let me fix the type narrowing.`,
  },
  {
    type: 'tool_use',
    name: 'Edit',
    id: 'toolu_01TypeFix',
    params: {
      file_path: '/home/bliss/dev/haven/apps/web/src/components/VoicePanel.tsx',
      old_string: 'const handleCommand = async (transcript: string) => {',
      new_string:
        'const handleCommand = async (transcript: string | undefined) => {\n    if (!transcript) return;',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01TypeFix',
    content: 'File updated successfully',
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01BuildRetry',
    params: { command: 'pnpm build', description: 'Retry build after type fix' },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01BuildRetry',
    content: `> haven-web@0.1.0 build
> next build

   ▲ Next.js 15.1.0

 ✓ Compiled successfully
 ✓ Linting and checking validity of types
 ✓ Generating static pages (8/8)

✓ Build completed successfully`,
  },
  {
    type: 'assistant',
    content: `Build passes now. The type guard ensures we don't call processVoiceCommand with undefined.`,
  },
];

export const testDebugConversation: ConversationMessage[] = [
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01TestFail',
    params: { command: 'pnpm test', description: 'Run pytest for haven-server' },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01TestFail',
    content: `======================== test session starts =========================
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

tests/test_mcp.py:42: AssertionError
=================== 1 failed, 3 passed in 0.54s ===================`,
    isError: true,
  },
  {
    type: 'assistant',
    content: `Ah, the room name is being humanized (underscores removed). Let me check the function.`,
  },
  {
    type: 'tool_use',
    name: 'Read',
    id: 'toolu_01ReadMCP',
    params: { file_path: '/home/bliss/dev/haven/apps/server/src/mcp/tools.py' },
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
    return TextContent(text=f"Lights in {room_display} turned {'on' if state else 'off'}")`,
  },
  {
    type: 'assistant',
    content: `The function intentionally humanizes the room name. The test expectation is wrong - updating the test.`,
  },
  {
    type: 'tool_use',
    name: 'Edit',
    id: 'toolu_01FixTest',
    params: {
      file_path: '/home/bliss/dev/haven/apps/server/tests/test_mcp.py',
      old_string: 'assert result.text == "Lights in living_room turned on"',
      new_string:
        'assert result.text == "Lights in living room turned on"  # Room names are humanized',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01FixTest',
    content: 'File updated successfully',
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01TestRetry',
    params: { command: 'pnpm test', description: 'Re-run tests after fix' },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01TestRetry',
    content: `=================== 4 passed in 0.51s ===================`,
  },
  {
    type: 'assistant',
    content: `All tests passing. The humanization behavior is intentional - "living room" reads better than "living_room" in voice responses.`,
  },
];

export const dependencyConflictConversation: ConversationMessage[] = [
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01DepConflict',
    params: {
      command: 'uv add fastapi[standard]',
      description: 'Add FastAPI with standard extras',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01DepConflict',
    content: `error: Cannot install fastapi[standard] because it conflicts with existing requirements
  × Because fastapi[standard]>=0.115 requires starlette>=0.40 and the project requires starlette==0.38.0, fastapi[standard] is incompatible.
hint: starlette==0.38.0 is pinned in pyproject.toml`,
    isError: true,
  },
  {
    type: 'assistant',
    content: `Version conflict with starlette. The pinned version is too old. Let me check the dependency tree.`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01CheckDeps',
    params: { command: 'uv tree | grep starlette', description: 'Check starlette dependency tree' },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01CheckDeps',
    content: `├── starlette v0.38.0 (pinned)
└── fastapi v0.110.0
    └── starlette v0.38.0 (conflict!)`,
  },
  {
    type: 'assistant',
    content: `The starlette pin is outdated. Removing the explicit pin and letting FastAPI manage the version.`,
  },
  {
    type: 'tool_use',
    name: 'Edit',
    id: 'toolu_01RemovePin',
    params: {
      file_path: '/home/bliss/dev/haven/apps/server/pyproject.toml',
      old_string: '    "starlette==0.38.0",',
      new_string: '    # starlette version managed by FastAPI',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01RemovePin',
    content: 'File updated successfully',
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01RetryDep',
    params: {
      command: 'uv add fastapi[standard] && uv sync',
      description: 'Retry FastAPI installation',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01RetryDep',
    content: `Resolved 47 packages in 1.2s
  + fastapi 0.115.6
  + starlette 0.41.2
Installed 12 packages in 0.8s`,
  },
  {
    type: 'assistant',
    content: `Dependencies resolved. FastAPI 0.115.6 installed with starlette 0.41.2.`,
  },
];
