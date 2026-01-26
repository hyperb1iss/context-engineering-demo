import { ArrowRight, Sparks } from 'iconoir-react';
import { motion } from 'motion/react';
import { ConversationPlayer } from '@/components/ConversationPlayer';
import type { ConversationMessage } from '@/data/conversations';
import { useWidgetRegistration } from '@/hooks';
import { theme } from '@/lib/theme';

/**
 * Slide 18: The Meta Layer
 * How this presentation was built using the same principles it documents.
 * Uses REAL conversation + tool calls from Haven + this deck build session.
 */
export function Meta() {
  const playerRef1 = useWidgetRegistration();
  const playerRef2 = useWidgetRegistration();
  // REAL messages from Haven - ~/.claude/projects/-home-bliss-dev-haven/f433f001-...
  const havenMessages: ConversationMessage[] = [
    {
      type: 'user',
      content:
        "hey our initial planning session went really well. i'm doing a presentation for my team on monday about how to get the best agent context, i'm wondering if you can go and re-read our entire planning history here in this project and right up a comprehensive markdown document that describes it all, the prompts, and what was created. important to note that the initial doc was from brainstorming on claude.ai. i'm hoping this can become a great learning lesson",
    },
    {
      type: 'assistant',
      content:
        "I'll explore the project to find all the planning history and documentation, then create a comprehensive write-up for your presentation.",
    },
    {
      type: 'user',
      content: 'no i think you need to go into our conversation history jsonl files first',
    },
    {
      type: 'assistant',
      content:
        'Ah, you want me to dig into the actual Claude Code conversation logs! Let me find those JSONL files.',
    },
    {
      type: 'tool_use',
      name: 'Glob',
      params: { pattern: '**/*.jsonl' },
    },
    {
      type: 'tool_use',
      name: 'Glob',
      params: { pattern: '**/.claude/**' },
    },
    {
      type: 'assistant',
      content:
        "The conversation history isn't in the project directory. Claude Code stores those in your home directory. Let me check there.",
    },
    {
      type: 'tool_use',
      name: 'Bash',
      params: {
        command: 'ls -la ~/.claude/projects/ 2>/dev/null | head -20',
        description: 'List Claude Code project conversation directories',
      },
    },
    {
      type: 'tool_use',
      name: 'Bash',
      params: {
        command: 'ls -la ~/.claude/projects/-home-bliss-dev-haven/',
        description: 'List Haven project conversation files',
      },
    },
    {
      type: 'tool_use',
      name: 'Read',
      params: {
        file_path: '/home/bliss/.claude/projects/-home-bliss-dev-haven/sessions-index.json',
      },
    },
    {
      type: 'assistant',
      content:
        "Let me read through these conversation logs to piece together the planning history. I'll start with the main planning session.",
    },
    {
      type: 'tool_use',
      name: 'Read',
      params: {
        file_path:
          '/home/bliss/.claude/projects/-home-bliss-dev-haven/29c90938-a9fc-4acd-9b11-038cdc7cb253.jsonl',
        limit: 500,
      },
    },
  ];

  // REAL first prompts from this repo - ~/.claude/projects/-home-bliss-dev-context-eng-demo/fd6e18b6-...
  const demoMessages: ConversationMessage[] = [
    {
      type: 'user',
      content:
        "alright start with the README.md to understand what we're going to do, then read thru everything!! to build this, we'll need to form the concrete plan first then build it out. we'll use lots of subagents. some addition conventions are in ~/dev/conventions. use the sibyl skill the track the work. as we work, ensure everything lints and typechecks. use the frontend-design skill to give this thing eyes of a goddess. ensure all the design is consistent and proper using a design system. biome for linting. always install latest versions of packages and not adding random versions. code blocks should be BEAUTIFULLY syntax highlighted. prompt snippets should be highlighted for impact. optimize for big screen presentation. once the idea is locked in, use sibyl to track all the work and rip it. committing as we go. and if you think of any other ways we can meta-meta-context-engineer, lmk!!",
    },
    {
      type: 'assistant',
      content:
        'Let me start by invoking the sibyl skill as required, then dive into understanding everything.',
    },
    {
      type: 'tool_use',
      name: 'Skill',
      params: { skill: 'sibyl' },
    },
    {
      type: 'tool_result',
      toolUseId: 'toolu_meta_sibyl_launch',
      content: 'Launching skill: sibyl',
    },
    {
      type: 'assistant',
      content:
        'Using sibyl to establish context and track this work. Let me read everything and check the project state in parallel.',
    },
    {
      type: 'tool_use',
      name: 'Bash',
      params: { command: 'sibyl context', description: 'Check Sibyl project context' },
    },
    {
      type: 'tool_result',
      toolUseId: 'toolu_meta_sibyl_context',
      content: 'Exit code 127\nsibyl: command not found',
      isError: true,
    },
    {
      type: 'tool_use',
      name: 'Read',
      params: { file_path: '/home/bliss/dev/context-eng-demo/README.md' },
    },
    {
      type: 'tool_use',
      name: 'Read',
      params: { file_path: '/home/bliss/dev/context-eng-demo/DESIGN.md' },
    },
    {
      type: 'tool_use',
      name: 'Read',
      params: { file_path: '/home/bliss/dev/context-eng-demo/BUILD.md' },
    },
    {
      type: 'tool_use',
      name: 'Read',
      params: { file_path: '/home/bliss/dev/context-eng-demo/SLIDES.md' },
    },
    {
      type: 'tool_use',
      name: 'Read',
      params: {
        file_path: '/home/bliss/dev/context-eng-demo/case-study-agent-context-planning.md',
      },
    },
    {
      type: 'tool_use',
      name: 'Glob',
      params: { pattern: '**/*', path: '/home/bliss/dev/context-eng-demo/research' },
    },
    {
      type: 'tool_use',
      name: 'Bash',
      params: { command: 'ls -la ~/dev/conventions/', description: 'List convention files' },
    },
  ];

  return (
    <div
      className="slide-content flex flex-col h-full overflow-hidden"
      style={{ paddingBottom: '3rem' }}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full blur-[200px] opacity-12"
          style={{ backgroundColor: theme.colors.coral }}
        />
      </div>

      {/* Compact Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="shrink-0 mb-2"
      >
        <p
          className="font-mono text-base uppercase tracking-[0.3em] mb-1"
          style={{ color: theme.colors.coral }}
        >
          Recursive Context
        </p>
        <h1 className="font-display text-5xl font-bold text-text-primary">
          The <span style={{ color: theme.colors.coral }}>Meta</span> Layer
        </h1>
      </motion.div>

      {/* Main: Two terminals side by side - no center arrow overlap */}
      <div className="flex-1 grid grid-cols-[1fr_auto_1fr] gap-3 min-h-0 mb-2">
        {/* Left: Haven project - mining */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col min-h-0"
        >
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: theme.colors.neonCyan }}
            />
            <span
              className="font-display text-lg font-semibold"
              style={{ color: theme.colors.neonCyan }}
            >
              In ~/dev/haven: Mine History
            </span>
          </div>
          <ConversationPlayer
            ref={playerRef1}
            messages={havenMessages}
            autoPlay={false}
            playbackSpeed={1400}
            showControls={true}
            projectPath="~/dev/haven"
            branch="main"
            model="Opus 4.5"
            className="flex-1 min-h-0 overflow-hidden"
          />
        </motion.div>

        {/* Center arrow - inline, not overlapping */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-center"
        >
          <div
            className="px-3 py-4 rounded-lg flex flex-col items-center gap-1.5"
            style={{
              backgroundColor: theme.colors.surface,
              border: `1px solid ${theme.colors.electricPurple}40`,
            }}
          >
            <span className="font-mono text-xs" style={{ color: theme.colors.electricPurple }}>
              context
            </span>
            <ArrowRight
              width={20}
              height={20}
              color={theme.colors.electricPurple}
              strokeWidth={2.5}
            />
            <span className="font-mono text-xs" style={{ color: theme.colors.electricPurple }}>
              docs
            </span>
          </div>
        </motion.div>

        {/* Right: This project - building */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col min-h-0"
        >
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: theme.colors.coral }}
            />
            <span
              className="font-display text-lg font-semibold"
              style={{ color: theme.colors.coral }}
            >
              In ~/dev/context-eng-demo: Build
            </span>
          </div>
          <ConversationPlayer
            ref={playerRef2}
            messages={demoMessages}
            autoPlay={false}
            playbackSpeed={1400}
            showControls={true}
            projectPath="~/dev/context-eng-demo"
            branch="main"
            model="Opus 4.5"
            className="flex-1 min-h-0 overflow-hidden"
          />
        </motion.div>
      </div>

      {/* Bottom: The punchline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="shrink-0 flex items-center gap-6 mt-3 mb-2"
      >
        {/* The zinger */}
        <motion.div
          whileHover={{ scale: 1.01, boxShadow: '0 10px 35px rgba(255, 106, 193, 0.18)' }}
          className="flex items-center gap-4 px-5 py-3 rounded-xl flex-1 cursor-default"
          style={{
            backgroundColor: `${theme.colors.coral}12`,
            border: `1px solid ${theme.colors.coral}30`,
          }}
        >
          <Sparks width={32} height={32} color={theme.colors.coral} strokeWidth={2} />
          <div>
            <p
              className="font-display text-2xl font-semibold"
              style={{ color: theme.colors.coral }}
            >
              Context engineering all the way down
            </p>
            <p className="text-lg text-text-muted">
              This presentation was built using the same techniques it teaches
            </p>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="flex gap-6">
          <motion.div whileHover={{ y: -2, scale: 1.05 }} className="text-center cursor-default">
            <span className="font-mono text-3xl font-bold" style={{ color: theme.colors.neonCyan }}>
              85KB
            </span>
            <p className="text-base text-text-muted">case study</p>
          </motion.div>
          <motion.div whileHover={{ y: -2, scale: 1.05 }} className="text-center cursor-default">
            <span
              className="font-mono text-3xl font-bold"
              style={{ color: theme.colors.electricPurple }}
            >
              6
            </span>
            <p className="text-base text-text-muted">context files</p>
          </motion.div>
          <motion.div whileHover={{ y: -2, scale: 1.05 }} className="text-center cursor-default">
            <span className="font-mono text-3xl font-bold" style={{ color: theme.colors.coral }}>
              19
            </span>
            <p className="text-base text-text-muted">slides</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
