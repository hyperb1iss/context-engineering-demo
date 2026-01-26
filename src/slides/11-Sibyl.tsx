import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GitBranch, Search, CheckCircle, RefreshDouble } from 'iconoir-react';
import { TagPill } from '@/components/TagPill';
import { PhaseHeader } from '@/components/PhaseHeader';
import { TypingText } from '@/components/TypingText';
import { theme } from '@/lib/theme';

// Real Sibyl CLI session from Haven project
const sibylSession = [
  {
    type: 'command',
    cmd: 'sibyl task list --status todo --priority critical',
  },
  {
    type: 'output',
    content: `  ID                  Title                           Priority
 ────────────────────────────────────────────────────────────────
  task_3d17d98b535b   Build MCP server framework      critical
  task_dde1d9070ea9   Integrate Claude Agent SDK      critical
  task_f72b34220faa   Implement MCP Hub routing       critical
  task_c91b277082c3   Build voice pipeline            critical`,
  },
  {
    type: 'command',
    cmd: 'sibyl search "MCP tool patterns"',
  },
  {
    type: 'output',
    content: `Found 3 relevant items:

  [learning] MCP tool caching improved response time by 40%
             Key: cache tool schemas, not results.

  [doc] docs/research/mcp-protocol-deep-dive.md
        Covers: transport, tool schemas, streaming

  [episode] MCP Hub routing implementation
            Learned: Single registry, multiple transports`,
  },
  {
    type: 'command',
    cmd: 'sibyl task start task_3d17d98b535b',
  },
  {
    type: 'output',
    content: `✓ Started task: Build MCP server framework
  Status: doing | Priority: critical
  Dependencies: None (ready to start)`,
  },
  {
    type: 'command',
    cmd: 'sibyl task complete task_3d17d98b535b --hours 1.2 --learnings "MCP tool caching improved response time by 40%. Key: cache tool schemas, not results."',
  },
  {
    type: 'output',
    content: `✓ Completed: Build MCP server framework
  Time logged: 1.2 hours
  Learning captured → searchable in future sessions`,
  },
];

const sibylCapabilities = [
  {
    icon: GitBranch,
    title: 'Task Dependencies',
    desc: 'Graph tracks what blocks what. Agents work in correct order.',
    metric: '57 tasks across 8 phases',
    color: theme.colors.neonCyan,
  },
  {
    icon: Search,
    title: 'Semantic Search',
    desc: '"sibyl search auth patterns" finds past solutions instantly.',
    metric: '90+ research docs indexed',
    color: theme.colors.electricPurple,
  },
  {
    icon: CheckCircle,
    title: 'Learning Capture',
    desc: '--learnings flag stores insights. Future agents find them.',
    metric: '40% faster follow-on work',
    color: theme.colors.successGreen,
  },
  {
    icon: RefreshDouble,
    title: 'Session Continuity',
    desc: 'Context compounds. Each session smarter than the last.',
    metric: 'Zero re-briefing loops',
    color: theme.colors.coral,
  },
];

export function SibylSlide() {
  // Track which command/output pairs have completed typing
  const [completedItems, setCompletedItems] = useState<number[]>([]);
  const [currentTypingIndex, setCurrentTypingIndex] = useState(0);

  // Get command indices only (0, 2, 4 in our session)
  const commandIndices = sibylSession
    .map((item, i) => (item.type === 'command' ? i : -1))
    .filter((i) => i >= 0);

  const handleCommandComplete = useCallback((index: number) => {
    // Mark command as complete, show its output
    setCompletedItems((prev) => [...prev, index, index + 1]);

    // Move to next command after a delay
    const nextCommandIndex = commandIndices.findIndex((i) => i > index);
    const nextIndex = commandIndices[nextCommandIndex];
    if (nextCommandIndex !== -1 && nextIndex !== undefined) {
      setTimeout(() => {
        setCurrentTypingIndex(nextIndex);
      }, 800); // Delay before next command starts
    }
  }, [commandIndices]);

  const isItemVisible = (index: number) => completedItems.includes(index);
  const isCurrentlyTyping = (index: number) =>
    index === currentTypingIndex && !completedItems.includes(index);

  return (
    <div className="slide-content flex flex-col h-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full blur-[180px] opacity-10"
          style={{ backgroundColor: theme.colors.electricPurple }}
        />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="shrink-0 mb-5"
      >
        <PhaseHeader
          phase={7}
          title="Persistent Memory with Sibyl"
          subtitle="Tasks, learnings, and context that persist across sessions"
          color={theme.colors.electricPurple}
          size="lg"
          titleClassName="gradient-text"
          rightSlot={(
            <div className="flex flex-col items-end gap-2">
              <TagPill accent={theme.colors.electricPurple}>
                Context that <span style={{ color: theme.colors.electricPurple }}>compounds</span> across sessions
              </TagPill>
              <a
                href="https://github.com/hyperb1iss/sibyl"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm hover:underline"
                style={{ color: theme.colors.electricPurple }}
              >
                github.com/hyperb1iss/sibyl →
              </a>
            </div>
          )}
        />
      </motion.div>

      {/* Main content - 2 columns */}
      <div className="flex-1 grid grid-cols-2 gap-6 min-h-0">
        {/* Left: Live CLI demo */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="crt-flicker rounded-2xl overflow-hidden flex flex-col relative"
          style={{
            backgroundColor: theme.colors.terminalBlack,
            border: `1px solid ${theme.colors.gridLine}`,
          }}
        >
          {/* CRT scan sweep effect */}
          <div className="scan-sweep pointer-events-none z-10" />

          {/* Terminal header */}
          <div className="shrink-0 px-5 py-3 flex items-center gap-3 border-b" style={{ borderColor: theme.colors.gridLine }}>
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: theme.colors.errorRed }} />
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: theme.colors.electricYellow }} />
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: theme.colors.successGreen }} />
            </div>
            <span className="font-mono text-sm text-text-muted">~/dev/haven</span>
            <div className="ml-auto flex items-center gap-2">
              <div className="status-pulse w-2 h-2 rounded-full" style={{ backgroundColor: theme.colors.successGreen }} />
              <span className="text-xs text-text-muted">recording</span>
            </div>
          </div>

          {/* CLI output */}
          <div className="flex-1 p-6 font-mono text-base overflow-y-auto space-y-4">
            {sibylSession.map((item, i) => (
              <div key={i}>
                {item.type === 'command' ? (
                  <div className="flex gap-2 text-lg">
                    {/* Prompt appears immediately when it's time to type */}
                    <AnimatePresence>
                      {(isCurrentlyTyping(i) || isItemVisible(i)) && (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          style={{ color: theme.colors.neonCyan }}
                        >
                          ❯
                        </motion.span>
                      )}
                    </AnimatePresence>

                    {/* Command types in */}
                    {isCurrentlyTyping(i) && item.cmd && (
                      <TypingText
                        text={item.cmd}
                        speed={2.5}
                        delay={300}
                        showCursor={true}
                        cursorColor={theme.colors.neonCyan}
                        className="text-text-primary"
                        onComplete={() => handleCommandComplete(i)}
                      />
                    )}

                    {/* Completed command shows statically */}
                    {isItemVisible(i) && (
                      <span className="text-text-primary">{item.cmd}</span>
                    )}
                  </div>
                ) : (
                  /* Output fades in after command completes */
                  <AnimatePresence>
                    {isItemVisible(i) && (
                      <motion.pre
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-text-muted whitespace-pre-wrap pl-5 text-sm leading-relaxed"
                      >
                        {item.content}
                      </motion.pre>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="shrink-0 px-6 py-5 border-t"
            style={{ borderColor: theme.colors.gridLine, backgroundColor: `${theme.colors.electricPurple}08` }}
          >
            <p className="font-display text-2xl text-center" style={{ color: theme.colors.electricPurple }}>
              Without persistent memory, every session starts from zero. With Sibyl, knowledge accumulates.
            </p>
          </motion.div>
        </motion.div>

        {/* Right: The value prop */}
        <div className="flex flex-col gap-3">
          {/* Key capabilities - compact cards */}
          {sibylCapabilities.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="rounded-xl px-5 py-3 flex items-center gap-4"
              style={{
                backgroundColor: `${item.color}08`,
                border: `1px solid ${item.color}25`,
              }}
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${item.color}20` }}
              >
                <item.icon width={26} height={26} color={item.color} strokeWidth={2.5} />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-bold" style={{ color: item.color }}>
                  {item.title}
                </h3>
                <p className="text-base text-text-muted truncate">{item.desc}</p>
                <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
                  {item.metric}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Knowledge graph visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="flex-1 rounded-xl overflow-hidden min-h-0"
            style={{
              backgroundColor: `${theme.colors.surface}50`,
              border: `1px solid ${theme.colors.gridLine}`,
            }}
          >
            <img
              src="/images/sibyl-graph.png"
              alt="Sibyl knowledge graph visualization"
              className="w-full h-full object-cover opacity-90"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default SibylSlide;
