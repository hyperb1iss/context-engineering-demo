import { motion } from 'motion/react';
import { Timer } from 'iconoir-react';
import { ConversationPlayer } from '@/components/ConversationPlayer';
import { noobConversation } from '@/data/conversations/index';
import { useWidgetRegistration } from '@/hooks';
import { fadeInUp, springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Problem slide - establishes pain points of traditional development.
 * Uses error-red accents to emphasize pain.
 * NOW WITH: A hilarious noob conversation mock to show what NOT to do.
 */
export function ProblemSlide() {
  const playerRef = useWidgetRegistration();
  const painPoints = [
    {
      text: 'Vague prompts → endless back-and-forth',
      emphasis: '"just make the app"',
    },
    {
      text: 'Context lost between sessions',
      emphasis: '"the one I told you about"',
    },
    {
      text: 'Requirements discovered mid-build',
      emphasis: '"wait I want it to be for cats"',
    },
    {
      text: 'No upfront research or planning',
      emphasis: '"add AI to it. all of it."',
    },
  ];

  return (
    <div className="slide-content h-full">
      {/* Header */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="shrink-0 mb-6">
        <h2
          className="font-display text-6xl font-bold lg:text-7xl"
          style={{ color: theme.colors.errorRed }}
        >
          The Problem
        </h2>
        <p className="text-3xl text-text-muted mt-2">
          What happens without context engineering
        </p>
      </motion.div>

      <div className="grid grid-cols-[1.2fr_1fr] gap-8 flex-1 min-h-0" style={{ height: 'calc(100% - 180px)' }}>
        {/* Left: Noob conversation mock */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={springs.smooth}
          className="flex flex-col h-full min-h-0"
        >
          {/* Conversation player showing the chaos */}
          <ConversationPlayer
            ref={playerRef}
            messages={noobConversation}
            autoPlay={false}
            playbackSpeed={1400}
            showControls={true}
            projectPath="~/projects/dog-uber"
            branch="main"
            model="Claude"
            className="flex-1 min-h-0"
          />

          {/* Punchline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-4 text-center shrink-0"
          >
            <span className="text-error-red font-mono text-base flex items-center justify-center gap-2">
              <Timer width={18} height={18} strokeWidth={2.5} /> 45 minutes later: no working code, wrong framework, pivoted to cats twice
            </span>
          </motion.div>
        </motion.div>

        {/* Right: Pain points breakdown */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...springs.smooth, delay: 0.2 }}
          className="flex flex-col justify-between py-4"
        >
          <h3 className="font-display text-5xl font-semibold mb-6 text-text-primary">
            The usual suspects
          </h3>

          <div className="space-y-8 flex-1 flex flex-col justify-center">
            {painPoints.map((point, index) => (
              <motion.div
                key={`pain-${index}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ ...springs.smooth, delay: 0.3 + index * 0.1 }}
                className="flex items-start gap-5 cursor-pointer"
                whileHover={{ x: -4 }}
              >
                {/* Error indicator */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ ...springs.bouncy, delay: 0.4 + index * 0.1 }}
                  className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-lg font-bold"
                  style={{
                    backgroundColor: `${theme.colors.errorRed}20`,
                    color: theme.colors.errorRed,
                    boxShadow: `0 0 20px ${theme.colors.errorRed}30`,
                  }}
                >
                  !
                </motion.div>

                {/* Content */}
                <div className="flex-1">
                  <p
                    className="font-body text-3xl font-medium leading-tight"
                    style={{ color: theme.colors.textPrimary }}
                  >
                    {point.text}
                  </p>
                  <p
                    className="mt-2 font-mono text-xl"
                    style={{ color: theme.colors.errorRed }}
                  >
                    {point.emphasis}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* The real cost */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-6 rounded-2xl p-7 border-l-8 card-hover cursor-pointer"
            style={{
              borderColor: theme.colors.errorRed,
              backgroundColor: `${theme.colors.errorRed}12`,
            }}
          >
            <p className="text-3xl font-semibold text-text-primary mb-4">
              The Real Cost
            </p>
            <ul className="space-y-3 text-xl text-text-muted">
              <li>→ Hours of back-and-forth for basic decisions</li>
              <li>→ Code thrown away due to requirement changes</li>
              <li>→ No persistent memory = explaining everything again</li>
              <li>→ Frustration leads to abandonment</li>
            </ul>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative error glow */}
      <motion.div
        className="pointer-events-none absolute -right-48 top-1/4 h-[500px] w-[500px] rounded-full opacity-10 blur-3xl"
        style={{ backgroundColor: theme.colors.errorRed }}
        animate={{
          opacity: [0.05, 0.15, 0.05],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: 'easeInOut',
        }}
      />

    </div>
  );
}
