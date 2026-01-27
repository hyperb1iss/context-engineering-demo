import { ArrowRight, Camera, Check, EditPencil, RefreshDouble, Search } from 'iconoir-react';
import { motion } from 'motion/react';
import type { ComponentType } from 'react';
import { ConversationPlayer } from '@/components/ConversationPlayer';
import { SplitPanel } from '@/components/SplitPanel';
import { agentBrowserValidation } from '@/data/conversations/index';
import { useWidgetRegistration } from '@/hooks';
import { fadeInUp, springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

type IconComponent = ComponentType<{
  width?: number;
  height?: number;
  color?: string;
  strokeWidth?: number;
}>;

/**
 * Visual Validation slide - using agent-browser to verify work in real-time.
 * Shows the see → analyze → iterate loop.
 */
export function ValidationSlide() {
  const playerRef = useWidgetRegistration();
  const validationSteps: { Icon: IconComponent; title: string }[] = [
    { Icon: Camera, title: 'Screenshot' },
    { Icon: Search, title: 'Analyze' },
    { Icon: EditPencil, title: 'Iterate' },
    { Icon: RefreshDouble, title: 'Verify' },
  ];

  return (
    <div className="slide-content">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[200px] opacity-12"
          style={{ backgroundColor: theme.colors.successGreen }}
          animate={{ opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/4 -left-10 w-[350px] h-[350px] rounded-full blur-[160px] opacity-10"
          style={{ backgroundColor: theme.colors.neonCyan }}
          animate={{ opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        />
      </div>

      {/* Header */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="shrink-0 mb-4">
        <div className="mb-3 flex items-center gap-3">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full"
            style={{
              backgroundColor: `${theme.colors.successGreen}20`,
              boxShadow: `0 0 20px ${theme.colors.successGreen}40`,
            }}
          >
            <Check width={24} height={24} color={theme.colors.successGreen} strokeWidth={2.5} />
          </span>
          <span className="font-mono text-sm uppercase tracking-widest text-text-muted">
            Visual Verification
          </span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <h2
              className="font-display text-5xl font-bold"
              style={{ color: theme.colors.successGreen }}
            >
              Agent Browser Validation
            </h2>
            <p className="text-xl text-text-muted mt-2">
              Claude can't see your UI — but agent-browser can. Screenshot, analyze, iterate until
              it's right.
            </p>
          </div>
          <a
            href="https://github.com/vercel-labs/agent-browser"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm hover:underline shrink-0"
            style={{ color: theme.colors.successGreen }}
          >
            github.com/vercel-labs/agent-browser →
          </a>
        </div>
      </motion.div>

      <SplitPanel
        ratio="1fr 1fr"
        className="flex-1 min-h-0 overflow-hidden"
        left={
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={springs.smooth}
            className="h-full flex flex-col"
          >
            <ConversationPlayer
              ref={playerRef}
              messages={agentBrowserValidation}
              autoPlay={false}
              playbackSpeed={1600}
              showControls={true}
              projectPath="~/dev/context-eng-demo"
              branch="main"
              model="Opus 4.5"
              className="h-full"
            />
          </motion.div>
        }
        right={
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...springs.smooth, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            {/* The Loop - stacked for 4k readability */}
            <div className="mb-8">
              <h3 className="font-display text-4xl font-bold text-text-primary mb-6">
                The Validation Loop
              </h3>

              <div className="space-y-4">
                {validationSteps.map((step, index) => (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1, type: 'spring', stiffness: 180 }}
                    whileHover={{ y: -2, boxShadow: '0 8px 30px rgba(80, 250, 123, 0.15)' }}
                    className="flex items-center justify-between rounded-2xl border px-5 py-4 cursor-default"
                    style={{
                      borderColor: `${theme.colors.successGreen}30`,
                      backgroundColor: `${theme.colors.successGreen}10`,
                    }}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center"
                        style={{
                          backgroundColor: `${theme.colors.successGreen}25`,
                          boxShadow: `0 0 28px ${theme.colors.successGreen}30`,
                        }}
                      >
                        <step.Icon
                          width={32}
                          height={32}
                          color={theme.colors.successGreen}
                          strokeWidth={2.5}
                        />
                      </div>
                      <div>
                        <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
                          Step {index + 1}
                        </p>
                        <p className="font-display text-2xl text-text-primary">{step.title}</p>
                      </div>
                    </div>
                    {index < validationSteps.length - 1 && (
                      <ArrowRight
                        width={24}
                        height={24}
                        color={theme.colors.textMuted}
                        strokeWidth={2}
                      />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mb-6">
              {['4k snapshot', 'annotated notes', 'targeted fixes', 're-verify'].map(item => (
                <span
                  key={item}
                  className="rounded-full border px-4 py-2 font-mono text-sm uppercase tracking-widest text-text-muted"
                  style={{
                    borderColor: theme.colors.gridLine,
                    backgroundColor: theme.colors.surface,
                  }}
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Big value prop callout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, ...springs.smooth }}
              whileHover={{ scale: 1.01, boxShadow: '0 12px 40px rgba(80, 250, 123, 0.2)' }}
              className="p-6 rounded-2xl relative overflow-hidden cursor-default"
              style={{
                background: `linear-gradient(135deg, ${theme.colors.successGreen}15, ${theme.colors.neonCyan}10)`,
                border: `1px solid ${theme.colors.successGreen}30`,
              }}
            >
              {/* Subtle glow accent */}
              <div
                className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-30"
                style={{ backgroundColor: theme.colors.successGreen }}
              />

              <p className="font-display text-3xl font-semibold text-text-primary mb-3 relative">
                Code that compiles isn't code that works.
              </p>
              <p className="text-xl text-text-muted relative">
                Agent-browser lets Claude{' '}
                <em className="not-italic font-medium" style={{ color: theme.colors.successGreen }}>
                  see
                </em>{' '}
                what users will see, catch layout issues, and iterate until it's pixel-perfect.
              </p>
            </motion.div>
          </motion.div>
        }
      />
    </div>
  );
}
