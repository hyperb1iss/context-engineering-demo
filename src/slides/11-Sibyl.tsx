import { CheckCircle, GitBranch, RefreshDouble, Search } from 'iconoir-react';
import { motion } from 'motion/react';
import { ConversationPlayer } from '@/components/ConversationPlayer';
import { PhaseHeader } from '@/components/PhaseHeader';
import { TagPill } from '@/components/TagPill';
import { sibylSkillConversation } from '@/data/conversations';
import { useWidgetRegistration } from '@/hooks';
import { springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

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
  const playerRef = useWidgetRegistration();

  return (
    <div className="slide-content flex flex-col h-full">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full blur-[180px] opacity-12"
          style={{ backgroundColor: theme.colors.electricPurple }}
          animate={{ opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[160px] opacity-10"
          style={{ backgroundColor: theme.colors.neonCyan }}
          animate={{ opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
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
          rightSlot={
            <div className="flex flex-col items-end gap-2">
              <TagPill accent={theme.colors.electricPurple}>
                Context that <span style={{ color: theme.colors.electricPurple }}>compounds</span>{' '}
                across sessions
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
          }
        />
      </motion.div>

      {/* Main content - 2 columns */}
      <div className="flex-1 grid grid-cols-[1.3fr_0.7fr] gap-5 min-h-0">
        {/* Left: Claude mock with Sibyl skill */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={springs.smooth}
          className="flex flex-col h-full min-h-0"
        >
          <ConversationPlayer
            ref={playerRef}
            messages={sibylSkillConversation}
            autoPlay={false}
            playbackSpeed={1400}
            showControls={true}
            projectPath="~/dev/haven"
            branch="main"
            model="Opus 4.5"
            className="flex-1 min-h-0"
          />
        </motion.div>

        {/* Right: The value prop */}
        <div className="flex flex-col gap-2">
          {/* Key capabilities - compact cards */}
          {sibylCapabilities.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="rounded-lg px-3 py-2 flex items-center gap-3"
              style={{
                backgroundColor: `${item.color}08`,
                border: `1px solid ${item.color}25`,
              }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${item.color}20` }}
              >
                <item.icon width={22} height={22} color={item.color} strokeWidth={2.5} />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold" style={{ color: item.color }}>
                  {item.title}
                </h3>
                <p className="text-sm text-text-muted truncate">{item.desc}</p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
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
              src={`${import.meta.env.BASE_URL}images/sibyl-graph.png`}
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
