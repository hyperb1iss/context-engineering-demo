/**
 * Live steering and skill invocation conversations
 */
import type { ConversationMessage } from './types';

/**
 * Shows how a user can steer the agent mid-task with quick interjections.
 * This is the magic of collaborative coding - not "fire and forget" but active co-piloting.
 */
export const liveSteeringConversation: ConversationMessage[] = [
  {
    type: 'user',
    content: `build the voice panel component for the dashboard`,
  },
  {
    type: 'assistant',
    content: `I'll create a VoicePanel component with waveform visualization and controls. Let me start with the structure.`,
  },
  {
    type: 'tool_use',
    name: 'Write',
    id: 'toolu_01Steer1',
    params: { file_path: 'src/components/VoicePanel.tsx', content: '// VoicePanel component...' },
  },
  {
    type: 'user',
    content: `oh actually use motion for the animations not css`,
  },
  {
    type: 'assistant',
    content: `Good call - Motion will give us much smoother spring physics for the waveform. Updating to use motion/react.`,
  },
  {
    type: 'tool_use',
    name: 'Edit',
    id: 'toolu_01Steer2',
    params: {
      file_path: 'src/components/VoicePanel.tsx',
      old_string: 'import React from',
      new_string: "import { motion, AnimatePresence } from 'motion/react';\nimport React from",
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Steer2',
    content: 'File updated successfully',
  },
  {
    type: 'user',
    content: `also add a pulsing indicator when it's listening`,
  },
  {
    type: 'assistant',
    content: `Adding a pulsing dot with motion's animate prop for the listening state.`,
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
      )}`,
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Steer3',
    content: 'File updated successfully',
  },
  {
    type: 'user',
    content: `love it. make the waveform bars neon cyan with a glow effect`,
  },
  {
    type: 'assistant',
    content: `Adding the SilkCircuit neon cyan with a subtle box-shadow glow.`,
  },
  {
    type: 'tool_use',
    name: 'Edit',
    id: 'toolu_01Steer4',
    params: {
      file_path: 'src/components/VoicePanel.tsx',
      old_string: 'className="waveform-bar"',
      new_string:
        'className="waveform-bar bg-neon-cyan" style={{ boxShadow: "0 0 10px #80ffea40" }}',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Steer4',
    content: 'File updated successfully',
  },
  {
    type: 'user',
    content: `perfect. verify it with agent-browser`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Steer5',
    params: {
      command: 'agent-browser open http://localhost:3000 && agent-browser snapshot -i',
      description: 'Verify VoicePanel in browser',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Steer5',
    content: `Interactive elements:
@e1 button "Start Listening" [class contains "neon-cyan"]
@e2 div.waveform [12 bars visible, animated]
Pulsing indicator: not visible (listening=false)`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Steer6',
    params: {
      command:
        'agent-browser click @e1 && sleep 1 && agent-browser screenshot voice-panel-listening.png',
      description: 'Activate listening and capture',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Steer6',
    content: `✓ Clicked @e1
✓ Pulsing indicator now visible
✓ Waveform animating with glow effect
✓ Screenshot saved: voice-panel-listening.png`,
  },
  {
    type: 'assistant',
    content: `VoicePanel verified. The neon cyan waveform has the glow effect, pulsing indicator works. Screenshot captured. Want me to continue with the rest of the dashboard?`,
  },
  {
    type: 'user',
    content: `yes but hold on let me check the screenshot first`,
  },
  {
    type: 'assistant',
    content: `Take your time! I'll wait for your feedback before continuing.`,
  },
];

export const skillInvocationConversation: ConversationMessage[] = [
  {
    type: 'user',
    content: `/commit`,
  },
  {
    type: 'tool_use',
    name: 'Skill',
    id: 'toolu_01Skill1',
    params: { skill: 'commit' },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Skill1',
    content: 'Skill loaded: commit',
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Skill2',
    params: { command: 'git status && git diff --staged', description: 'Check staged changes' },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Skill2',
    content: `On branch feature/voice-panel
Changes to be committed:
  new file:   src/components/VoicePanel.tsx
  modified:   src/pages/Dashboard.tsx
  new file:   src/hooks/useVoiceInput.ts

3 files changed, 247 insertions(+)`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    id: 'toolu_01Skill3',
    params: { command: 'git log --oneline -5', description: 'Check recent commit style' },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Skill3',
    content: `a1b2c3d feat(dashboard): add room selector component
e4f5g6h fix(voice): handle microphone permission denial
i7j8k9l feat(core): implement MCP tool registry
m0n1o2p chore(deps): update motion to v12.29.0`,
  },
  {
    type: 'assistant',
    content: `Creating commit with conventional format matching your project style.`,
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
      description: 'Create commit with conventional message',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01Skill4',
    content: `[feature/voice-panel p3q4r5s] feat(voice): add VoicePanel component with waveform visualization
 3 files changed, 247 insertions(+)
 create mode 100644 src/components/VoicePanel.tsx
 create mode 100644 src/hooks/useVoiceInput.ts`,
  },
  {
    type: 'assistant',
    content: `Committed! The message follows your conventional commit format with a descriptive body. Ready to push or continue working?`,
  },
];
