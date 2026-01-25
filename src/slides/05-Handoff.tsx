import { motion } from 'motion/react';
import { springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

// The full handoff prompt for display
const fullPrompt = `hey we're kicking off a new project! checkout @docs/plans/project-haven-plan.md !!
read the whole thing!! then let's spin up a bunch of subagents to do the following:

1. plan out both the android app and the server
2. plan out the ui for the server - we can use next.js for the web ui.
   we'll need to have a nice repo structure for all of this.
3. go review my project conventions in ~/dev/conventions for the
   different languages we'll be using
4. research the sota for all elements of the project

your task right now is mass data gathering. create all the markdown files
you want. use many many agents to create a large research and ideation swarm.
get information about the LATEST versions of all the software we'll be using.
be sure to research the latest for EVERY package since your knowledge isn't
fully current. use the astral uv/ruff/ty skills for python stuff.
ask me any questions to fill in any gaps.

we can integrate with hass using it's mcp, but i wonder if a dedicated
integration is better? you can research that too.

get all the deets and docs and we can make sense of it all afterwards`;

const keyTechniques = [
  { highlight: '@docs/plans/...', note: 'File references load full context' },
  { highlight: 'many many agents', note: 'Explicit parallelization permission' },
  { highlight: 'LATEST versions', note: 'Triggers web search for currency' },
  { highlight: 'ask me any questions', note: 'Clarification loop built-in' },
  { highlight: 'mass data gathering', note: 'Clear phase objective' },
];

/**
 * Phase 2: The Handoff Prompt slide - with full prompt display
 */
export function HandoffSlide() {
  return (
    <div className="slide-content">
      <div className="grid grid-cols-[1.3fr_1fr] gap-12 h-full items-stretch py-4">
        {/* Left: Full prompt display */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={springs.smooth}
          className="flex flex-col h-full"
        >
          {/* Header */}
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
            <span className="font-mono text-sm uppercase tracking-widest text-text-muted">
              Phase Two
            </span>
          </div>

          <h2 className="font-display text-5xl font-bold mb-2" style={{ color: theme.colors.neonCyan }}>
            The Handoff Prompt
          </h2>
          <p className="text-xl text-text-muted mb-6">
            The moment context transfers from brainstorm to execution
          </p>

          {/* Full prompt in styled box */}
          <div
            className="flex-1 rounded-lg p-6 font-mono text-base leading-relaxed overflow-auto crt-glow"
            style={{ backgroundColor: theme.colors.terminalBlack }}
          >
            <div className="flex gap-3 mb-4 text-lg">
              <span className="text-neon-cyan font-bold">❯</span>
              <span className="text-electric-yellow font-semibold">bliss</span>
              <span className="text-text-muted">in</span>
              <span className="text-coral">~/dev/haven</span>
            </div>
            <pre className="whitespace-pre-wrap text-text-primary/90 text-lg">{fullPrompt}</pre>
          </div>

          {/* Result stats */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-4 flex items-center gap-6 text-lg font-mono"
          >
            <span className="text-text-muted">This prompt triggered:</span>
            <span className="text-electric-purple font-bold text-xl">20+ agents</span>
            <span className="text-text-muted">→</span>
            <span className="text-neon-cyan font-bold text-xl">80 research docs</span>
            <span className="text-text-muted">→</span>
            <span className="text-success-green font-bold text-xl">~175K lines</span>
          </motion.div>
        </motion.div>

        {/* Right: Key techniques breakdown */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center"
        >
          <motion.h3
            variants={staggerItem}
            className="font-display text-3xl font-semibold mb-6 text-text-primary"
          >
            Key Techniques
          </motion.h3>

          <div className="space-y-4">
            {keyTechniques.map((tech) => (
              <motion.div
                key={tech.highlight}
                variants={staggerItem}
                className="rounded-lg border border-grid-line p-5 hover:border-neon-cyan/50 transition-colors"
                style={{ backgroundColor: `${theme.colors.surface}80` }}
              >
                <code
                  className="text-xl font-bold block mb-2"
                  style={{ color: theme.colors.electricYellow }}
                >
                  "{tech.highlight}"
                </code>
                <p className="text-text-muted text-lg">{tech.note}</p>
              </motion.div>
            ))}
          </div>

          {/* Insight callout */}
          <motion.div
            variants={staggerItem}
            className="mt-8 rounded-lg p-5 border-l-4"
            style={{
              borderColor: theme.colors.electricPurple,
              backgroundColor: `${theme.colors.electricPurple}10`,
            }}
          >
            <p className="text-lg">
              <span className="text-electric-purple font-bold">Insight:</span>{' '}
              <span className="text-text-primary">
                A well-crafted handoff prompt is worth 10x the effort. It sets the trajectory for
                everything that follows.
              </span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
