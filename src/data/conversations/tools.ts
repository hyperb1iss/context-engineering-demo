/**
 * Tool verification conversations - agent-browser, Codex, etc.
 */
import type { ConversationMessage } from './types';

export const agentBrowserConversation: ConversationMessage[] = [
  {
    type: 'assistant',
    content: `The dashboard components are complete. Let me verify the UI in the browser.`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Browser1',
    params: {
      command: 'agent-browser open http://localhost:3000/dashboard',
      description: 'Open dashboard in headless browser',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Browser1',
    content: `✓ Navigated to http://localhost:3000/dashboard
Page title: Haven Dashboard
Viewport: 1920x1080`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Browser2',
    params: {
      command: 'agent-browser snapshot -i',
      description: 'Get interactive elements snapshot',
    },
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
@e6 link "Settings" href="/settings"`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Browser3',
    params: { command: 'agent-browser click @e1', description: 'Click the Start Listening button' },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Browser3',
    content: `✓ Clicked @e1 (button "Start Listening")
Button text changed to "Listening..."
Waveform animation visible`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Browser4',
    params: {
      command: 'agent-browser screenshot dashboard-listening.png',
      description: 'Capture screenshot of listening state',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Browser4',
    content: `✓ Screenshot saved to dashboard-listening.png (1920x1080)`,
  },
  {
    type: 'assistant',
    content: `UI verified! The voice activation works correctly - button state changes and waveform animation plays. Screenshot captured for documentation.`,
  },
];

export const codexMCPConversation: ConversationMessage[] = [
  {
    type: 'assistant',
    content: `Before committing, let me have Codex review the MCP server implementation.`,
  },
  {
    type: 'tool_use',
    name: 'mcp__codex-cli__review',
    id: 'toolu_01Codex1',
    params: {
      base: 'main',
      title: 'Review MCP server implementation',
      prompt:
        'Review the haven-core MCP server changes focusing on: 1) Security 2) Error handling 3) Async patterns 4) Home Assistant integration',
    },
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
   Consider adding rate limits to prevent command flooding

2. **Error Recovery** (tools.py:78)
   The HASS connection error should retry with backoff

3. **Timeout Handling** (tools.py:92)
   Add explicit timeout for HASS calls

### Summary
Overall solid implementation. The suggestions are enhancements, not blockers.
Review: **APPROVE with suggestions**`,
  },
  {
    type: 'assistant',
    content: `Good catches from Codex. Let me add rate limiting and retry logic before committing.`,
  },
  {
    type: 'tool_use',
    name: 'Edit',
    id: 'toolu_01CodexFix',
    params: {
      file_path: '/home/bliss/dev/haven/apps/server/src/mcp/tools.py',
      old_string: '@server.tool()\nasync def control_lights',
      new_string:
        '@server.tool(rate_limit="10/minute")\n@retry(stop=stop_after_attempt(3), wait=wait_exponential())\nasync def control_lights',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01CodexFix',
    content: 'File updated successfully',
  },
  {
    type: 'assistant',
    content: `Added rate limiting and retry logic. The cross-check caught potential reliability issues.`,
  },
];

export const fullVerificationConversation: ConversationMessage[] = [
  {
    type: 'assistant',
    content: `Implementation complete. Let me verify everything works end-to-end.`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Verify1',
    params: { command: 'pnpm validate', description: 'Run typecheck and lint' },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Verify1',
    content: `✓ Typecheck passed (0 errors)
✓ Lint passed (0 warnings)
Checked 127 files in 1.2s`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Verify2',
    params: { command: 'pnpm test', description: 'Run test suite' },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Verify2',
    content: `Test Suites: 8 passed, 8 total
Tests:       47 passed, 47 total
Time:        4.2s`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Verify3',
    params: {
      command: 'agent-browser open http://localhost:3000 && agent-browser screenshot final-ui.png',
      description: 'Visual verification',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Verify3',
    content: `✓ Screenshot saved: final-ui.png
UI renders correctly with all components visible`,
  },
  {
    type: 'tool_use',
    name: 'mcp__codex-cli__review',
    id: 'toolu_01Verify4',
    params: { uncommitted: true, title: 'Final review before commit' },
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

**APPROVED** - Ready to commit`,
  },
  {
    type: 'assistant',
    content: `All verification passes:
- ✓ Types check
- ✓ Lint clean
- ✓ 47 tests passing
- ✓ UI verified visually
- ✓ Codex approved

Ready to commit!`,
  },
];
