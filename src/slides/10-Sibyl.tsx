import { motion } from 'motion/react';
import { GitBranch, Search, CheckCircle, RefreshDouble } from 'iconoir-react';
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
    cmd: 'sibyl task complete task_3d17d98b535b --hours 3.5 --learnings "MCP tool caching improved response time by 40%. Key: cache tool schemas, not results."',
  },
  {
    type: 'output',
    content: `✓ Completed: Build MCP server framework
  Time logged: 3.5 hours
  Learning captured → searchable in future sessions`,
  },
];

export function SibylSlide() {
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
        className="shrink-0 mb-5 flex items-center justify-between"
      >
        <div className="flex items-center gap-5">
          <span
            className="flex h-16 w-16 items-center justify-center rounded-2xl font-mono text-3xl font-bold"
            style={{
              backgroundColor: `${theme.colors.electricPurple}20`,
              color: theme.colors.electricPurple,
              boxShadow: `0 0 40px ${theme.colors.electricPurple}30`,
            }}
          >
            7
          </span>
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.2em] mb-1" style={{ color: theme.colors.electricPurple }}>
              Phase Seven
            </p>
            <h2 className="font-display text-5xl font-bold text-text-primary">
              Persistent Memory with{' '}
              <span className="gradient-text">Sibyl</span>
            </h2>
          </div>
        </div>
        <div
          className="px-5 py-3 rounded-xl font-display text-xl"
          style={{ backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.gridLine}` }}
        >
          Context that <span style={{ color: theme.colors.electricPurple }}>compounds</span> across sessions
        </div>
      </motion.div>

      {/* Main content - 2 columns */}
      <div className="flex-1 grid grid-cols-2 gap-6 min-h-0">
        {/* Left: Live CLI demo */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl overflow-hidden flex flex-col"
          style={{
            backgroundColor: theme.colors.terminalBlack,
            border: `1px solid ${theme.colors.gridLine}`,
          }}
        >
          {/* Terminal header */}
          <div className="shrink-0 px-5 py-3 flex items-center gap-3 border-b" style={{ borderColor: theme.colors.gridLine }}>
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: theme.colors.errorRed }} />
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: theme.colors.electricYellow }} />
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: theme.colors.successGreen }} />
            </div>
            <span className="font-mono text-sm text-text-muted">~/dev/haven</span>
          </div>

          {/* CLI output */}
          <div className="flex-1 p-6 font-mono text-base overflow-y-auto space-y-4">
            {sibylSession.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.2 }}
              >
                {item.type === 'command' ? (
                  <div className="flex gap-2 text-lg">
                    <span style={{ color: theme.colors.neonCyan }}>❯</span>
                    <span className="text-text-primary">{item.cmd}</span>
                  </div>
                ) : (
                  <pre className="text-text-muted whitespace-pre-wrap pl-5 text-sm leading-relaxed">
                    {item.content}
                  </pre>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right: The value prop */}
        <div className="flex flex-col gap-4">
          {/* Key capabilities */}
          {[
            {
              icon: GitBranch,
              title: 'Task Dependencies',
              desc: 'Graph tracks what blocks what. Agents work in correct order.',
              color: theme.colors.neonCyan,
            },
            {
              icon: Search,
              title: 'Semantic Search',
              desc: '"sibyl search auth patterns" finds past solutions instantly.',
              color: theme.colors.electricPurple,
            },
            {
              icon: CheckCircle,
              title: 'Learning Capture',
              desc: '--learnings flag stores insights. Future agents find them.',
              color: theme.colors.successGreen,
            },
            {
              icon: RefreshDouble,
              title: 'Session Continuity',
              desc: 'Context compounds. Each session smarter than the last.',
              color: theme.colors.coral,
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="flex-1 rounded-xl p-6 flex items-center gap-6"
              style={{
                backgroundColor: `${item.color}08`,
                border: `1px solid ${item.color}25`,
              }}
            >
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${item.color}20` }}
              >
                <item.icon width={32} height={32} color={item.color} strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="font-display text-3xl font-bold mb-1" style={{ color: item.color }}>
                  {item.title}
                </h3>
                <p className="text-xl text-text-muted">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom: The key insight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="shrink-0 mt-5 mb-4 p-5 rounded-xl text-center"
        style={{ backgroundColor: `${theme.colors.electricPurple}10`, border: `1px solid ${theme.colors.electricPurple}30` }}
      >
        <p className="font-display text-2xl" style={{ color: theme.colors.electricPurple }}>
          Without persistent memory, every session starts from zero. With Sibyl, knowledge accumulates.
        </p>
      </motion.div>
    </div>
  );
}

export default SibylSlide;
