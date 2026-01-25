import { motion } from 'motion/react';
import type { ComponentType } from 'react';
import { Camera, Search, EditPencil, RefreshDouble, Check } from 'iconoir-react';
import { ConversationPlayer } from '@/components/ConversationPlayer';
import { agentBrowserValidation } from '@/data/conversations/index';
import { fadeInUp, springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

type IconComponent = ComponentType<{ width?: number; height?: number; color?: string; strokeWidth?: number }>;

/**
 * Visual Validation slide - using agent-browser to verify work in real-time.
 * Shows the see → analyze → iterate loop.
 */
export function ValidationSlide() {
  const validationSteps: { Icon: IconComponent; title: string; description: string }[] = [
    {
      Icon: Camera,
      title: 'Screenshot',
      description: 'Capture current state at any resolution',
    },
    {
      Icon: Search,
      title: 'Analyze',
      description: 'Claude vision evaluates layout, spacing, content',
    },
    {
      Icon: EditPencil,
      title: 'Iterate',
      description: 'Make targeted fixes based on visual feedback',
    },
    {
      Icon: RefreshDouble,
      title: 'Verify',
      description: 'Re-screenshot to confirm the fix',
    },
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

      <div className="grid grid-cols-[1.3fr_1fr] gap-8 flex-1 min-h-0 overflow-hidden">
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

        {/* Right: Validation workflow */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col min-h-0"
        >
          {/* The Loop */}
          <motion.div variants={staggerItem} className="mb-6">
            <h3 className="font-display text-2xl font-semibold text-text-primary mb-4">
              The Validation Loop
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {validationSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  variants={staggerItem}
                  className="p-4 rounded-lg border"
                  style={{
                    backgroundColor: theme.colors.surface,
                    borderColor: theme.colors.gridLine,
                  }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <step.Icon width={24} height={24} color={theme.colors.successGreen} strokeWidth={2.5} />
                    <span className="font-mono text-sm" style={{ color: theme.colors.successGreen }}>
                      {index + 1}. {step.title}
                    </span>
                  </div>
                  <p className="text-sm text-text-muted">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Key Commands */}
          <motion.div variants={staggerItem} className="flex-1">
            <h3 className="font-display text-xl font-semibold text-text-primary mb-4">
              Key Commands
            </h3>

            <div className="space-y-3 font-mono text-sm">
              <div className="p-3 rounded-lg" style={{ backgroundColor: theme.colors.terminalBlack }}>
                <span style={{ color: theme.colors.neonCyan }}>agent-browser</span>
                <span className="text-text-muted"> set viewport </span>
                <span style={{ color: theme.colors.electricYellow }}>3840 2160</span>
              </div>
              <div className="p-3 rounded-lg" style={{ backgroundColor: theme.colors.terminalBlack }}>
                <span style={{ color: theme.colors.neonCyan }}>agent-browser</span>
                <span className="text-text-muted"> open </span>
                <span style={{ color: theme.colors.coral }}>http://localhost:3000</span>
              </div>
              <div className="p-3 rounded-lg" style={{ backgroundColor: theme.colors.terminalBlack }}>
                <span style={{ color: theme.colors.neonCyan }}>agent-browser</span>
                <span className="text-text-muted"> screenshot </span>
                <span style={{ color: theme.colors.electricPurple }}>/tmp/slide.png</span>
              </div>
              <div className="p-3 rounded-lg" style={{ backgroundColor: theme.colors.terminalBlack }}>
                <span style={{ color: theme.colors.neonCyan }}>agent-browser</span>
                <span className="text-text-muted"> click </span>
                <span style={{ color: theme.colors.electricYellow }}>@e4</span>
                <span className="text-text-muted"> </span>
                <span className="text-text-muted italic"># element ref</span>
              </div>
            </div>
          </motion.div>

          {/* Why it matters */}
          <motion.div
            variants={staggerItem}
            className="mt-4 p-4 rounded-lg border-l-4"
            style={{
              borderColor: theme.colors.successGreen,
              backgroundColor: `${theme.colors.successGreen}10`,
            }}
          >
            <p className="text-lg font-semibold text-text-primary mb-2">
              Why Visual Validation Matters
            </p>
            <p className="text-sm text-text-muted">
              Code that compiles isn't code that works. Agent-browser lets Claude <em>see</em> what
              users will see, catch layout issues, and iterate until it's right.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
