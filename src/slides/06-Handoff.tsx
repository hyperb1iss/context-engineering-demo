import { NavArrowRight, Rocket } from 'iconoir-react';
import { motion } from 'motion/react';
import { ConversationPlayer } from '@/components/ConversationPlayer';
import { PhaseHeader } from '@/components/PhaseHeader';
import { SplitPanel } from '@/components/SplitPanel';
import { handoffPromptOnly } from '@/data/conversations';
import { useWidgetRegistration } from '@/hooks';
import { springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

const keyTechniques = [
  { highlight: '@docs/plans/...', note: 'File references load full context' },
  { highlight: 'read the whole thing!!', note: 'Forces full file read, no skimming' },
  { highlight: 'many many agents', note: 'Explicit parallelization permission' },
  { highlight: 'LATEST versions', note: 'Triggers web search for currency' },
  { highlight: 'ask me any questions', note: 'Clarification loop built-in' },
  { highlight: 'mass data gathering', note: 'Clear phase objective' },
];

const triggerStats = [
  { value: '20+', label: 'agents', color: theme.colors.electricPurple },
  { value: '80', label: 'research docs', color: theme.colors.neonCyan },
  { value: '~175K', label: 'lines', color: theme.colors.successGreen },
];

/**
 * Phase 2: The Handoff Prompt slide - with full prompt display
 */
export function HandoffSlide() {
  const playerRef = useWidgetRegistration();
  return (
    <div className="slide-content">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/3 -right-20 w-[500px] h-[500px] rounded-full blur-[200px] opacity-12"
          style={{ backgroundColor: theme.colors.neonCyan }}
          animate={{ opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full blur-[180px] opacity-10"
          style={{ backgroundColor: theme.colors.electricPurple }}
          animate={{ opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        />
      </div>

      <SplitPanel
        ratio="1.1fr 1fr"
        gapClassName="gap-8"
        className="h-full items-stretch"
        left={
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={springs.smooth}
            className="flex flex-col h-full min-h-0"
          >
            {/* Compact header */}
            <div className="mb-4 shrink-0">
              <PhaseHeader
                phase={2}
                title="The Handoff Prompt"
                subtitle="The moment context transfers from brainstorm to execution"
                color={theme.colors.neonCyan}
              />
            </div>

            {/* Full-height conversation player - single message, no controls */}
            <ConversationPlayer
              ref={playerRef}
              messages={handoffPromptOnly}
              autoPlay={false}
              playbackSpeed={1600}
              showControls={false}
              projectPath="~/dev/haven"
              branch="main"
              model="Opus 4.5"
              className="flex-1 min-h-0"
            />
          </motion.div>
        }
        right={
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col h-full justify-end"
          >
            {/* Key Techniques - FULL SIZE CARDS */}
            <div>
              <motion.h3
                variants={staggerItem}
                className="font-display text-4xl font-semibold mb-4 text-text-primary"
              >
                Key Techniques
              </motion.h3>

              <div className="space-y-3">
                {keyTechniques.map(tech => (
                  <motion.div
                    key={tech.highlight}
                    variants={staggerItem}
                    whileHover={{ y: -2, borderColor: `${theme.colors.neonCyan}50` }}
                    className="card-hover rounded-xl border border-grid-line px-5 py-3.5 transition-colors"
                    style={{ backgroundColor: `${theme.colors.surface}80` }}
                  >
                    <code
                      className="text-xl font-bold block"
                      style={{ color: theme.colors.electricYellow }}
                    >
                      "{tech.highlight}"
                    </code>
                    <p className="text-text-muted text-lg">{tech.note}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Bottom section: Stats + Insight */}
            <div className="mt-6 space-y-4">
              {/* This prompt triggered - HERO stats */}
              <motion.div
                variants={staggerItem}
                className="rounded-xl p-5 relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${theme.colors.surface} 0%, ${theme.colors.electricPurple}15 100%)`,
                  border: `2px solid ${theme.colors.electricPurple}40`,
                  boxShadow: `0 0 40px ${theme.colors.electricPurple}15`,
                }}
              >
                {/* Animated glow */}
                <motion.div
                  className="absolute inset-0 opacity-30"
                  style={{
                    background: `radial-gradient(ellipse at 30% 50%, ${theme.colors.electricPurple}30, transparent 60%)`,
                  }}
                  animate={{ opacity: [0.2, 0.4, 0.2] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <motion.div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{
                        backgroundColor: `${theme.colors.electricPurple}25`,
                        boxShadow: `0 0 20px ${theme.colors.electricPurple}40`,
                      }}
                      animate={{
                        boxShadow: [
                          `0 0 20px ${theme.colors.electricPurple}40`,
                          `0 0 35px ${theme.colors.electricPurple}60`,
                          `0 0 20px ${theme.colors.electricPurple}40`,
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <Rocket
                        width={20}
                        height={20}
                        color={theme.colors.electricPurple}
                        strokeWidth={2.5}
                      />
                    </motion.div>
                    <span className="font-mono text-base uppercase tracking-widest text-text-muted">
                      This prompt triggered
                    </span>
                  </div>

                  {/* Stats row with arrows */}
                  <div className="flex items-center justify-between">
                    {triggerStats.map((stat, i) => (
                      <motion.div
                        key={stat.label}
                        className="flex items-center gap-5"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 + i * 0.1 }}
                      >
                        <div className="text-center">
                          <motion.span
                            className="font-mono text-5xl font-bold block"
                            style={{ color: stat.color }}
                            animate={{
                              textShadow: [
                                `0 0 10px ${stat.color}00`,
                                `0 0 25px ${stat.color}80`,
                                `0 0 10px ${stat.color}00`,
                              ],
                            }}
                            transition={{
                              duration: 2.5,
                              repeat: Infinity,
                              ease: 'easeInOut',
                              delay: i * 0.3,
                            }}
                          >
                            {stat.value}
                          </motion.span>
                          <span className="text-base text-text-muted">{stat.label}</span>
                        </div>
                        {i < triggerStats.length - 1 && (
                          <motion.div
                            animate={{ x: [0, 4, 0] }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              ease: 'easeInOut',
                              delay: i * 0.2,
                            }}
                          >
                            <NavArrowRight
                              width={28}
                              height={28}
                              color={theme.colors.textMuted}
                              strokeWidth={2}
                            />
                          </motion.div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Insight callout */}
              <motion.div
                variants={staggerItem}
                whileHover={{ scale: 1.01 }}
                className="rounded-xl p-5 border-l-4 cursor-default"
                style={{
                  borderColor: theme.colors.electricPurple,
                  backgroundColor: `${theme.colors.electricPurple}10`,
                }}
              >
                <p className="text-xl leading-relaxed">
                  <span className="text-electric-purple font-bold text-2xl">Insight:</span>{' '}
                  <span className="text-text-primary">
                    A well-crafted handoff prompt is worth 10x the effort. It sets the trajectory for
                    everything that follows.
                  </span>
                </p>
              </motion.div>
            </div>
          </motion.div>
        }
      />
    </div>
  );
}
