import { motion } from 'motion/react';
import { PromptBlock } from '@/components/PromptBlock';
import { fadeInUp, springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

const handoffPrompt = `hey we're kicking off a new project! checkout @docs/plans/project-haven-plan.md !!
read the whole thing!! then let's spin up a bunch of subagents to do the following:

1. plan out both the android app and the server
2. plan out the ui for the server - we can use next.js for the web ui. we'll need
   to have a nice repo structure for all of this.
3. go review my project conventions in ~/dev/conventions for the different
   languages we'll be using
4. research the sota for all elements of the project

your task right now is mass data gathering. create all the markdown files you want.
use many many agents to create a large research and ideation swarm. get information
about the LATEST versions of all the software we'll be using. be sure to research
the latest for EVERY package since your knowledge isn't fully current. use the
astral uv/ruff/ty skills for python stuff. ask me any questions to fill in any gaps.

we can integrate with hass using its mcp, but i wonder if a dedicated integration
is better? you can research that too.

get all the deets and docs and we can make sense of it all afterwards`;

const annotations = [
  {
    text: '@docs/plans/project-haven-plan.md',
    note: 'File reference loads context directly - no copy-paste needed',
  },
  {
    text: 'many many agents',
    note: 'Explicit permission unlocks parallelization (20+ agents)',
  },
  {
    text: 'LATEST versions',
    note: 'Web search directive ensures current information',
  },
  {
    text: 'ask me any questions',
    note: 'Clarification loop prevents wasted effort',
  },
];

/**
 * Phase 2: The Handoff Prompt slide.
 * Shows the actual prompt used with annotated key techniques.
 */
export function HandoffSlide() {
  return (
    <div className="flex h-full w-full items-center justify-center px-8 lg:px-16">
      <div className="w-full max-w-5xl">
        {/* Phase indicator & title */}
        <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="mb-8">
          <div className="mb-4 flex items-center gap-3">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full font-mono font-bold"
              style={{
                backgroundColor: `${theme.colors.neonCyan}20`,
                color: theme.colors.neonCyan,
                boxShadow: `0 0 20px ${theme.colors.neonCyan}40`,
              }}
            >
              2
            </span>
            <span
              className="font-mono text-sm uppercase tracking-widest"
              style={{ color: theme.colors.textMuted }}
            >
              Phase Two
            </span>
          </div>

          <h2
            className="font-display text-4xl font-bold md:text-5xl"
            style={{ color: theme.colors.neonCyan }}
          >
            The Handoff Prompt
          </h2>
          <p className="mt-2 font-body text-lg" style={{ color: theme.colors.textMuted }}>
            The critical moment where context transfers from ideation to execution
          </p>
        </motion.div>

        {/* The prompt */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springs.smooth, delay: 0.3 }}
        >
          <PromptBlock prompt={handoffPrompt} annotations={annotations} />
        </motion.div>

        {/* Key insight */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-6 flex items-center justify-center gap-3 font-mono text-sm"
        >
          <span className="h-px w-8" style={{ backgroundColor: theme.colors.gridLine }} />
          <span style={{ color: theme.colors.textMuted }}>
            This prompt spawned{' '}
            <span style={{ color: theme.colors.electricYellow }}>20+ parallel agents</span> and
            produced{' '}
            <span style={{ color: theme.colors.successGreen }}>80+ research documents</span>
          </span>
          <span className="h-px w-8" style={{ backgroundColor: theme.colors.gridLine }} />
        </motion.div>
      </div>
    </div>
  );
}
