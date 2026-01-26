import { Bookmark, Code, Hourglass, LightBulb, NumberedListLeft } from 'iconoir-react';
import { motion } from 'motion/react';
import { TechniqueCard } from '@/components/TechniqueCard';
import { theme } from '@/lib/theme';

/**
 * Techniques Part 2: Advanced Patterns
 * Full-width technique cards with real conversation examples.
 */
export function TechniquesAdvanced() {
  return (
    <div className="slide-content flex flex-col h-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[200px] opacity-15"
          style={{ backgroundColor: theme.colors.coral }}
        />
        <div
          className="absolute top-1/4 left-1/5 w-[420px] h-[420px] rounded-full blur-[220px] opacity-10"
          style={{ backgroundColor: theme.colors.neonCyan }}
        />
        <div
          className="absolute inset-x-16 top-20 h-px opacity-40"
          style={{
            background: `linear-gradient(90deg, transparent, ${theme.colors.coral}66, transparent)`,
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
            style={{ color: theme.colors.coral }}
          >
            Advanced Patterns
          </p>
          <h1 className="font-display text-5xl font-bold text-text-primary">
            More <span style={{ color: theme.colors.coral }}>Techniques</span>
          </h1>
          <p className="text-xl text-text-muted mt-2">
            Patterns that compound context and reduce rework
          </p>
        </div>
        <span className="font-mono text-base text-text-muted mb-2">2 / 2</span>
      </motion.div>

      {/* Techniques stack */}
      <div className="flex-1 flex flex-col gap-3 min-h-0 pb-4">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="flex-1 flex min-h-0"
        >
          <TechniqueCard
            accent={theme.colors.coral}
            icon={Bookmark}
            title="Convention References"
            size="md"
            lines={[
              {
                speaker: 'bliss',
                speakerColor: theme.colors.coral,
                text: '"go review my project conventions in ~/dev/conventions"',
              },
              {
                speaker: 'claude',
                speakerColor: theme.colors.electricPurple,
                text: 'Loaded conventions. I will match your tooling, linting, and folder patterns exactly.',
                textColor: theme.colors.textMuted,
              },
            ]}
            note='→ YOUR patterns, not generic "best practices"'
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          className="flex-1 flex min-h-0"
        >
          <TechniqueCard
            accent={theme.colors.electricPurple}
            icon={Hourglass}
            title="Deferred Synthesis"
            size="md"
            lines={[
              {
                speaker: 'bliss',
                speakerColor: theme.colors.coral,
                text: '"your task right now is mass data gathering. get all the deets and docs and we can make sense of it all afterwards"',
              },
              {
                speaker: 'claude',
                speakerColor: theme.colors.electricPurple,
                text: '[research complete] Now synthesizing: MCP is the clear winner for tool protocol. Wyoming is voice-only.',
                textColor: theme.colors.textMuted,
              },
            ]}
            note="→ Breadth-first prevents premature conclusions"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex-1 flex min-h-0"
        >
          <TechniqueCard
            accent={theme.colors.neonCyan}
            icon={NumberedListLeft}
            title="Numbered Sections"
            size="md"
            lines={[
              {
                speaker: 'bliss',
                speakerColor: theme.colors.coral,
                text: '"Create docs/research/haven-auth.md covering: 1. Overview ... 10. Recommendation"',
              },
              {
                speaker: 'claude',
                speakerColor: theme.colors.electricPurple,
                text: '## 1. Overview ... ## 10. Recommendation — [all sections covered]',
                textColor: theme.colors.textMuted,
              },
            ]}
            note="→ Structured prompts ensure nothing gets skipped"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25 }}
          className="flex-1 flex min-h-0"
        >
          <TechniqueCard
            accent={theme.colors.successGreen}
            icon={Code}
            title="Reference Implementations"
            size="md"
            lines={[
              {
                speaker: 'bliss',
                speakerColor: theme.colors.coral,
                text: '"Reference ~/dev/sibyl as pattern. Reuse auth + tooling conventions."',
              },
              {
                speaker: 'claude',
                speakerColor: theme.colors.electricPurple,
                text: 'Found Sibyl auth + moonrepo patterns. Mirroring structure and tooling in Haven.',
                textColor: theme.colors.textMuted,
              },
            ]}
            note="→ Real code examples beat abstract docs"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex-1 flex min-h-0"
        >
          <TechniqueCard
            accent={theme.colors.electricYellow}
            icon={LightBulb}
            title="Force Recommendations"
            size="md"
            lines={[
              {
                speaker: 'bliss',
                speakerColor: theme.colors.coral,
                text: '"End with: 10. Recommendation — clear choice with justification"',
              },
              {
                speaker: 'claude',
                speakerColor: theme.colors.electricPurple,
                text: '## 10. Recommendation: Use MCP over Wyoming. MCP provides tool-use semantics and Claude-native integration.',
                textColor: theme.colors.textMuted,
              },
            ]}
            note="→ Research becomes actionable decisions"
          />
        </motion.div>
      </div>
    </div>
  );
}
