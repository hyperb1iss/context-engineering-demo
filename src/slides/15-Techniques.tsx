import { Attachment, Check, Globe, HelpCircle, NetworkRight } from 'iconoir-react';
import { motion } from 'motion/react';
import { TechniqueCard } from '@/components/TechniqueCard';
import { theme } from '@/lib/theme';

/**
 * Techniques Part 1: The Power Moves
 * Full-width technique cards with real conversation examples.
 */
export function Techniques() {
  return (
    <div className="slide-content flex flex-col h-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[200px] opacity-15"
          style={{ backgroundColor: theme.colors.neonCyan }}
        />
        <div
          className="absolute bottom-1/4 right-1/5 w-[450px] h-[450px] rounded-full blur-[220px] opacity-10"
          style={{ backgroundColor: theme.colors.electricPurple }}
        />
        <div
          className="absolute inset-x-12 top-20 h-px opacity-40"
          style={{
            background: `linear-gradient(90deg, transparent, ${theme.colors.neonCyan}66, transparent)`,
          }}
        />
      </div>

      {/* Header - compact */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="shrink-0 mb-4 flex items-end justify-between"
      >
        <div>
          <p
            className="font-mono text-base uppercase tracking-[0.3em] mb-1"
            style={{ color: theme.colors.neonCyan }}
          >
            Prompting Patterns
          </p>
          <h1 className="font-display text-5xl font-bold text-text-primary">
            Key <span style={{ color: theme.colors.neonCyan }}>Techniques</span>
          </h1>
          <p className="text-xl text-text-muted mt-2">
            Small phrases that unlock big capabilities
          </p>
        </div>
        <span className="font-mono text-base text-text-muted mb-2">1 / 2</span>
      </motion.div>

      {/* Techniques stack - fills remaining space */}
      <div className="flex-1 flex flex-col gap-3 min-h-0 pb-4">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="flex-1 flex min-h-0"
        >
          <TechniqueCard
            accent={theme.colors.neonCyan}
            icon={Attachment}
            title="File References"
            lines={[
              {
                speaker: 'bliss',
                speakerColor: theme.colors.coral,
                text: '"checkout @docs/plans/project-haven-plan.md !! read the whole thing!!"',
              },
              {
                speaker: 'claude',
                speakerColor: theme.colors.electricPurple,
                text: 'Got it. I will treat the plan doc as the source of truth and build from it.',
                textColor: theme.colors.textMuted,
              },
            ]}
            note="→ Reads YOUR files fully — no paging, no sampling, no hallucinating"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex-1 flex min-h-0"
        >
          <TechniqueCard
            accent={theme.colors.electricPurple}
            icon={NetworkRight}
            title="Parallel Swarms"
            lines={[
              {
                speaker: 'bliss',
                speakerColor: theme.colors.coral,
                text: '"use many many agents to create a large research and ideation swarm"',
              },
              {
                speaker: 'claude',
                speakerColor: theme.colors.electricPurple,
                text: 'Spawning parallel research agents across all technology areas...',
                textColor: theme.colors.textMuted,
              },
            ]}
            note="→ 20+ agents in parallel = hours of work in minutes (light those tokens on fire 🔥)"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex-1 flex min-h-0"
        >
          <TechniqueCard
            accent={theme.colors.coral}
            icon={Globe}
            title="Version Currency"
            lines={[
              {
                speaker: 'bliss',
                speakerColor: theme.colors.coral,
                text: '"get information about the LATEST versions of all the software"',
              },
              {
                speaker: 'claude',
                speakerColor: theme.colors.electricPurple,
                text: '[web search] Found: Next.js 16, Postgres 18, latest library releases...',
                textColor: theme.colors.textMuted,
              },
            ]}
            note="→ Triggers web search for current docs, not stale training data"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="flex-1 flex min-h-0"
        >
          <TechniqueCard
            accent={theme.colors.electricYellow}
            icon={Check}
            title="Quality Gates"
            lines={[
              {
                speaker: 'bliss',
                speakerColor: theme.colors.coral,
                text: '"ensure everything lints and typechecks too"',
              },
              {
                speaker: 'claude',
                speakerColor: theme.colors.electricPurple,
                text: 'Running lint + typecheck before shipping.',
                textColor: theme.colors.textMuted,
              },
            ]}
            note="→ Protects build quality across every iteration"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="flex-1 flex min-h-0"
        >
          <TechniqueCard
            accent={theme.colors.successGreen}
            icon={HelpCircle}
            title="Question Invitation"
            lines={[
              {
                speaker: 'bliss',
                speakerColor: theme.colors.coral,
                text: '"ask me any questions to fill in any gaps"',
              },
              {
                speaker: 'claude',
                speakerColor: theme.colors.electricPurple,
                text: 'Question 1: Target Android API level? Question 2: Monorepo tooling?',
                textColor: theme.colors.textMuted,
              },
            ]}
            note="→ Surfaces hidden assumptions before they become bugs"
          />
        </motion.div>
      </div>
    </div>
  );
}
