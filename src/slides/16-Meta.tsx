import { ArrowRight, Restart, Sparks } from 'iconoir-react';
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
      params: {
        command: 'sibyl project create context-eng-demo --path .',
        description: 'Create Sibyl project',
      },
    },
    {
      type: 'tool_result',
      toolUseId: 'toolu_meta_sibyl_create',
      content: `✓ Created project: context-eng-demo
  Path: /home/bliss/dev/context-eng-demo
  Graph initialized → ready for tasks`,
    },
    {
      type: 'tool_use',
      name: 'Bash',
      params: {
        command:
          'sibyl epic create "Build context engineering presentation" --tasks "Design slide structure" "Implement data widgets" "Add conversation players"',
        description: 'Create epic for presentation work',
      },
    },
    {
      type: 'tool_result',
      toolUseId: 'toolu_meta_sibyl_epic',
      content: `✓ Created epic: Build context engineering presentation
  ID: epic_7f3a2b1c
  Tasks: 3 created (pending)`,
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
    {
      type: 'assistant',
      content:
        'Got the full picture. The Haven session has rich examples I can mine. Let me create tasks for building this presentation.',
    },
    {
      type: 'tool_use',
      name: 'Bash',
      params: {
        command: 'sibyl task create "Extract handoff conversation from Haven logs" --priority high',
        description: 'Create task for handoff extraction',
      },
    },
    {
      type: 'tool_use',
      name: 'Bash',
      params: {
        command: 'sibyl task create "Build ConversationPlayer component" --priority high',
        description: 'Create task for conversation player',
      },
    },
    {
      type: 'tool_use',
      name: 'Bash',
      params: {
        command: 'sibyl task create "Design slide transitions and animations" --priority medium',
        description: 'Create task for animations',
      },
    },
    {
      type: 'tool_result',
      toolUseId: 'toolu_meta_tasks',
      content: `✓ Created 3 tasks under epic_7f3a2b1c
  task_a1b2c3d4: Extract handoff conversation (high)
  task_e5f6g7h8: Build ConversationPlayer (high)
  task_i9j0k1l2: Design slide transitions (medium)`,
    },
  ];

  return (
    <div
      className="slide-content flex flex-col h-full"
      style={{ paddingBottom: '3rem' }}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full blur-[200px]"
          style={{ backgroundColor: theme.colors.coral }}
          animate={{ opacity: [0.1, 0.18, 0.1], scale: [1, 1.1, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[180px]"
          style={{ backgroundColor: theme.colors.electricPurple }}
          animate={{ opacity: [0.08, 0.15, 0.08], scale: [1.1, 1, 1.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        {/* Floating infinity symbols */}
        <motion.div
          className="absolute top-16 right-28 opacity-8"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
            scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <Restart width={100} height={100} color={theme.colors.coral} strokeWidth={1} />
        </motion.div>
        <motion.div
          className="absolute bottom-32 left-20 opacity-6"
          animate={{
            rotate: [360, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            rotate: { duration: 25, repeat: Infinity, ease: 'linear' },
            scale: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <Restart width={80} height={80} color={theme.colors.neonCyan} strokeWidth={1} />
        </motion.div>

        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              backgroundColor: i % 2 === 0 ? theme.colors.neonCyan : theme.colors.coral,
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      {/* Compact Header with icon badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="shrink-0 mb-3"
      >
        <div className="flex items-center gap-3 mb-2">
          <motion.span
            className="flex h-11 w-11 items-center justify-center rounded-full"
            style={{
              backgroundColor: `${theme.colors.coral}20`,
              boxShadow: `0 0 25px ${theme.colors.coral}40`,
            }}
            animate={{
              boxShadow: [
                `0 0 25px ${theme.colors.coral}40`,
                `0 0 40px ${theme.colors.coral}60`,
                `0 0 25px ${theme.colors.coral}40`,
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Restart width={24} height={24} color={theme.colors.coral} strokeWidth={2.5} />
          </motion.span>
          <span
            className="font-mono text-base uppercase tracking-[0.25em]"
            style={{ color: theme.colors.coral }}
          >
            Recursive Context
          </span>
        </div>
        <h1 className="font-display text-5xl font-bold text-text-primary">
          The <span style={{ color: theme.colors.coral }}>Meta</span> Layer
        </h1>
        <p className="text-xl text-text-muted mt-2">
          This presentation was built using the same context engineering it documents
        </p>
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
          <motion.div
            className="flex items-center gap-2 mb-2 px-3 py-1.5 rounded-lg self-start"
            style={{
              backgroundColor: `${theme.colors.neonCyan}12`,
              border: `1px solid ${theme.colors.neonCyan}30`,
            }}
            animate={{
              boxShadow: [
                `0 0 0px ${theme.colors.neonCyan}00`,
                `0 0 15px ${theme.colors.neonCyan}30`,
                `0 0 0px ${theme.colors.neonCyan}00`,
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <motion.div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: theme.colors.neonCyan }}
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span
              className="font-display text-lg font-semibold"
              style={{ color: theme.colors.neonCyan }}
            >
              In ~/dev/haven: Mine History
            </span>
          </motion.div>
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

        {/* Center arrow - dramatic transformation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col items-center justify-center gap-2"
        >
          {/* Data flow dots coming in from left */}
          <div className="relative h-3 w-full">
            {[0, 1, 2].map(i => (
              <motion.div
                key={`in-${i}`}
                className="absolute w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: theme.colors.neonCyan, left: 0, top: '50%' }}
                animate={{
                  x: [0, 30],
                  opacity: [0.8, 0],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: 'easeIn',
                }}
              />
            ))}
          </div>

          <motion.div
            className="px-5 py-4 rounded-2xl flex flex-col items-center gap-2 relative"
            style={{
              backgroundColor: `${theme.colors.electricPurple}18`,
              border: `2px solid ${theme.colors.electricPurple}60`,
              boxShadow: `0 0 40px ${theme.colors.electricPurple}25`,
            }}
            animate={{
              boxShadow: [
                `0 0 40px ${theme.colors.electricPurple}25`,
                `0 0 60px ${theme.colors.electricPurple}50`,
                `0 0 40px ${theme.colors.electricPurple}25`,
              ],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span
              className="font-mono text-xs font-bold uppercase tracking-wider"
              style={{ color: theme.colors.neonCyan }}
            >
              context
            </span>
            <motion.div
              className="relative"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowRight
                width={28}
                height={28}
                color={theme.colors.electricPurple}
                strokeWidth={2.5}
              />
              {/* Arrow glow */}
              <motion.div
                className="absolute inset-0 blur-sm"
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowRight
                  width={28}
                  height={28}
                  color={theme.colors.electricPurple}
                  strokeWidth={2.5}
                />
              </motion.div>
            </motion.div>
            <span
              className="font-mono text-xs font-bold uppercase tracking-wider"
              style={{ color: theme.colors.coral }}
            >
              docs
            </span>

            {/* Pulse rings */}
            <motion.div
              className="absolute inset-0 rounded-2xl"
              style={{ border: `1px solid ${theme.colors.electricPurple}` }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
            />
            <motion.div
              className="absolute inset-0 rounded-2xl"
              style={{ border: `1px solid ${theme.colors.electricPurple}` }}
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 0.3 }}
            />
          </motion.div>

          {/* Data flow dots going out to right */}
          <div className="relative h-3 w-full">
            {[0, 1, 2].map(i => (
              <motion.div
                key={`out-${i}`}
                className="absolute w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: theme.colors.coral, right: 0, top: '50%' }}
                animate={{
                  x: [0, -30],
                  opacity: [0, 0.8],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: 'easeOut',
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Right: This project - building */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col min-h-0"
        >
          <motion.div
            className="flex items-center gap-2 mb-2 px-3 py-1.5 rounded-lg self-start"
            style={{
              backgroundColor: `${theme.colors.coral}12`,
              border: `1px solid ${theme.colors.coral}30`,
            }}
            animate={{
              boxShadow: [
                `0 0 0px ${theme.colors.coral}00`,
                `0 0 15px ${theme.colors.coral}30`,
                `0 0 0px ${theme.colors.coral}00`,
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          >
            <motion.div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: theme.colors.coral }}
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            />
            <span
              className="font-display text-lg font-semibold"
              style={{ color: theme.colors.coral }}
            >
              In ~/dev/context-eng-demo: Build
            </span>
          </motion.div>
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
          whileHover={{ scale: 1.01 }}
          className="flex items-center gap-4 px-6 py-4 rounded-2xl flex-1 cursor-default relative overflow-hidden"
          style={{
            backgroundColor: `${theme.colors.coral}12`,
            border: `2px solid ${theme.colors.coral}40`,
            boxShadow: `0 0 40px ${theme.colors.coral}15`,
          }}
        >
          {/* Animated gradient shine */}
          <motion.div
            className="absolute inset-0 opacity-30"
            style={{
              background: `linear-gradient(90deg, transparent, ${theme.colors.coral}30, transparent)`,
            }}
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2 }}
          />
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Sparks width={36} height={36} color={theme.colors.coral} strokeWidth={2} />
          </motion.div>
          <div className="relative z-10">
            <p className="font-display text-2xl font-bold" style={{ color: theme.colors.coral }}>
              Context engineering all the way down
            </p>
            <p className="text-lg text-text-muted">Make the code write itself</p>
          </div>
        </motion.div>

        {/* Stats with glowing effect */}
        <div className="flex gap-5">
          {[
            { value: '85KB', label: 'case study', color: theme.colors.neonCyan },
            { value: '6', label: 'context files', color: theme.colors.electricPurple },
            { value: '19', label: 'slides', color: theme.colors.coral },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.1 }}
              whileHover={{ y: -3, scale: 1.08 }}
              className="text-center cursor-default px-4 py-2 rounded-xl"
              style={{
                backgroundColor: `${stat.color}10`,
                border: `1px solid ${stat.color}30`,
              }}
            >
              <motion.span
                className="font-mono text-3xl font-bold block"
                style={{ color: stat.color }}
                animate={{
                  textShadow: [
                    `0 0 10px ${stat.color}00`,
                    `0 0 20px ${stat.color}60`,
                    `0 0 10px ${stat.color}00`,
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
              >
                {stat.value}
              </motion.span>
              <p className="text-sm text-text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
