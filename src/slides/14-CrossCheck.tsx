import { motion } from 'motion/react';
import type { ComponentType } from 'react';
import { Search, Timer, Check, Shield, Flash } from 'iconoir-react';
import { ConversationPlayer } from '@/components/ConversationPlayer';
import { codexCrossCheck } from '@/data/conversations/index';
import { fadeInUp, springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

type IconComponent = ComponentType<{ width?: number; height?: number; color?: string; strokeWidth?: number }>;

/**
 * Cross-Check slide - using Codex MCP for parallel code review.
 * Shows the hybrid Claude + Codex orchestration pattern.
 */
export function CrossCheckSlide() {
  return (
    <div className="slide-content">
      {/* Header */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="shrink-0 mb-4">
        <div className="mb-3 flex items-center gap-3">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full"
            style={{
              backgroundColor: `${theme.colors.electricPurple}20`,
              boxShadow: `0 0 20px ${theme.colors.electricPurple}40`,
            }}
          >
            <Flash width={24} height={24} color={theme.colors.electricPurple} strokeWidth={2.5} />
          </span>
          <span className="font-mono text-sm uppercase tracking-widest text-text-muted">
            Parallel Verification
          </span>
        </div>
        <h2 className="font-display text-5xl font-bold" style={{ color: theme.colors.electricPurple }}>
          Codex Cross-Check
        </h2>
        <p className="text-xl text-text-muted mt-2">
          Two AI models validating each other's work
        </p>
      </motion.div>

      <div className="grid grid-cols-[1.3fr_1fr] gap-8 flex-1 min-h-0 overflow-hidden">
        {/* Left: Conversation showing Codex review */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={springs.smooth}
          className="flex flex-col min-h-0 overflow-hidden"
        >
          <ConversationPlayer
            messages={codexCrossCheck}
            autoPlay={true}
            playbackSpeed={1800}
            showControls={true}
            projectPath="~/dev/haven"
            branch="feat/mcp-framework"
            model="Opus 4.5"
            className="flex-1 min-h-0 overflow-hidden"
          />
        </motion.div>

        {/* Right: The pattern */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col min-h-0"
        >
          {/* Architecture diagram */}
          <motion.div variants={staggerItem} className="mb-6">
            <h3 className="font-display text-2xl font-semibold text-text-primary mb-4">
              Hybrid Orchestration
            </h3>

            <div
              className="p-5 rounded-lg font-mono text-sm"
              style={{ backgroundColor: theme.colors.terminalBlack }}
            >
              <pre className="whitespace-pre-wrap" style={{ color: theme.colors.textPrimary }}>
{`┌─────────────────────────────────────┐
│         Main Claude Session         │
│  Orchestrates, implements, decides  │
└──────────────┬──────────────────────┘
               │
       ┌───────┴───────┐
       │               │
       ▼               ▼
┌─────────────┐ ┌─────────────────────┐
│ Impl Agent  │ │   Codex MCP         │
│ (building   │ │   (background)      │
│  features)  │ │   Code review       │
└─────────────┘ └─────────────────────┘
       │               │
       └───────┬───────┘
               ▼
       ┌───────────────┐
       │ Shared Git    │
       │ (coordinated) │
       └───────────────┘`}
              </pre>
            </div>
          </motion.div>

          {/* Benefits */}
          <motion.div variants={staggerItem} className="flex-1">
            <h3 className="font-display text-xl font-semibold text-text-primary mb-4">
              Why Cross-Check?
            </h3>

            <div className="space-y-3">
              {([
                {
                  Icon: Search,
                  title: 'Fresh Perspective',
                  desc: 'Different model catches different issues',
                },
                {
                  Icon: Timer,
                  title: 'Parallel Execution',
                  desc: 'Review happens while implementation continues',
                },
                {
                  Icon: Check,
                  title: 'Verified Fixes',
                  desc: 'Second pass confirms changes are correct',
                },
                {
                  Icon: Shield,
                  title: 'Security Audit',
                  desc: 'Catches credential leaks, injection risks',
                },
              ] as { Icon: IconComponent; title: string; desc: string }[]).map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 p-3 rounded-lg"
                  style={{ backgroundColor: theme.colors.surface }}
                >
                  <item.Icon width={22} height={22} color={theme.colors.electricPurple} strokeWidth={2.5} />
                  <div>
                    <span className="font-semibold text-text-primary">{item.title}</span>
                    <p className="text-sm text-text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* The key insight */}
          <motion.div
            variants={staggerItem}
            className="mt-4 p-4 rounded-lg border-l-4"
            style={{
              borderColor: theme.colors.electricPurple,
              backgroundColor: `${theme.colors.electricPurple}10`,
            }}
          >
            <p className="text-lg font-semibold text-text-primary mb-2">
              Multi-Model Orchestration
            </p>
            <p className="text-sm text-text-muted">
              Claude implements. Codex reviews. Claude verifies. Each model plays to its strengths.
              The result: higher quality code with less human oversight.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
