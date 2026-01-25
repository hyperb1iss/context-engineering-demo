import { motion } from 'motion/react';
import type { ComponentType } from 'react';
import { Camera, Search, EditPencil, RefreshDouble, Check, ArrowRight } from 'iconoir-react';
import { ConversationPlayer } from '@/components/ConversationPlayer';
import { agentBrowserValidation } from '@/data/conversations/index';
import { fadeInUp, springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

type IconComponent = ComponentType<{ width?: number; height?: number; color?: string; strokeWidth?: number }>;

/**
 * Visual Validation slide - using agent-browser to verify work in real-time.
 * Shows the see → analyze → iterate loop.
 */
export function ValidationSlide() {
  const validationSteps: { Icon: IconComponent; title: string }[] = [
    { Icon: Camera, title: 'Screenshot' },
    { Icon: Search, title: 'Analyze' },
    { Icon: EditPencil, title: 'Iterate' },
    { Icon: RefreshDouble, title: 'Verify' },
  ];

  return (
    <div className="slide-content">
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
        <h2 className="font-display text-5xl font-bold" style={{ color: theme.colors.successGreen }}>
          Agent Browser Validation
        </h2>
        <p className="text-xl text-text-muted mt-2">
          See what you're building, in real-time
        </p>
      </motion.div>

      <div className="grid grid-cols-[1.3fr_1fr] gap-8 flex-1 min-h-0 mb-4">
        {/* Left: Conversation showing validation */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={springs.smooth}
          className="flex flex-col min-h-0 overflow-hidden"
        >
          <ConversationPlayer
            messages={agentBrowserValidation}
            autoPlay={true}
            playbackSpeed={1600}
            showControls={true}
            projectPath="~/dev/context-eng-demo"
            branch="main"
            model="Opus 4.5"
            className="flex-1 min-h-0 overflow-hidden"
          />
        </motion.div>

        {/* Right: Simplified, impactful content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...springs.smooth, delay: 0.2 }}
          className="flex flex-col justify-center"
        >
          {/* The Loop - horizontal flow with arrows */}
          <div className="mb-8">
            <h3 className="font-display text-3xl font-bold text-text-primary mb-6">
              The Validation Loop
            </h3>

            <div className="flex items-center gap-3">
              {validationSteps.map((step, index) => (
                <div key={step.title} className="flex items-center gap-3">
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.4 + index * 0.1, type: 'spring', stiffness: 200 }}
                    className="flex flex-col items-center gap-2"
                  >
                    <div
                      className="w-16 h-16 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: `${theme.colors.successGreen}20`,
                        boxShadow: `0 0 24px ${theme.colors.successGreen}30`,
                      }}
                    >
                      <step.Icon width={28} height={28} color={theme.colors.successGreen} strokeWidth={2.5} />
                    </div>
                    <span className="font-mono text-base font-medium" style={{ color: theme.colors.successGreen }}>
                      {step.title}
                    </span>
                  </motion.div>
                  {index < validationSteps.length - 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <ArrowRight width={20} height={20} color={theme.colors.textMuted} strokeWidth={2} />
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Big value prop callout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, ...springs.smooth }}
            className="p-6 rounded-2xl relative overflow-hidden"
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

            <p className="font-display text-2xl font-semibold text-text-primary mb-3 relative">
              Code that compiles isn't code that works.
            </p>
            <p className="text-lg text-text-muted relative">
              Agent-browser lets Claude <em className="not-italic font-medium" style={{ color: theme.colors.successGreen }}>see</em> what
              users will see, catch layout issues, and iterate until it's pixel-perfect.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
