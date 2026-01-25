import { motion } from 'motion/react';
import { ConversationPlayer } from '@/components/ConversationPlayer';
import { SplitPanel } from '@/components/SplitPanel';
import { PhaseHeader } from '@/components/PhaseHeader';
import type { ConversationMessage } from '@/data/conversations';
import { springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

const handoffConversation: ConversationMessage[] = [
  {
    type: 'user',
    content:
      "hey we're kicking off a new project! chekout @docs/plans/project-haven-plan.md !! read the whole thing!! then let's spin up a bunch of subagents to do the following:\n\n1. plan out both the android app and the server\n2. plan out the ui for the server - we can use next.js for the web ui. we'll need to have a nice repo structure for all of this.\n3. go review my project conventions in ~/dev/conventions for the different languages we'll be using\n4. research the sota for all elements of the project\n\nyour task right now is mass data gathering. create all the markdown files you want. use many many agents to create a large research and ideation swarm. get information about the LATEST versions of all the software we'll be using. be sure to research the latest for EVERY package since your knowledge isn't fully current. use the astral uv/ruff/ty skills for python stuff. ask me any questions to fill in any gaps.  \n\nwe can integrate with hass using it's mcp, but i wonder if a dedicated integration is better? you can research that too.\n\nget all the deets and docs and we can make sense of it all afterwards",
  },
  {
    type: 'assistant',
    content:
      "Ooh, Project Haven! I love it - Claude with a body, MCP-native, privacy-first. Let's spin up the research swarm! 🌟\n\nFirst, a quick question before I unleash the agents:",
  },
  {
    type: 'assistant',
    content:
      'Now let me read the key config files and conventions, then spin up the research swarm.',
  },
  {
    type: 'assistant',
    content:
      "20 agents deployed! Let me spin up more to cover additional areas and invoke the Python tooling skills.",
  },
];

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
      <SplitPanel
        ratio="1.15fr 1fr"
        gapClassName="gap-10"
        className="h-full items-stretch py-4"
        left={(
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={springs.smooth}
            className="flex flex-col h-full min-h-0"
          >
            {/* Header */}
            <div className="mb-6">
              <PhaseHeader
                phase={2}
                title="The Handoff Prompt"
                subtitle="The moment context transfers from brainstorm to execution"
                color={theme.colors.neonCyan}
              />
            </div>

            <ConversationPlayer
              messages={handoffConversation}
              autoPlay={true}
              playbackSpeed={1600}
              showControls={true}
              projectPath="~/dev/haven"
              branch="main"
              model="Opus 4.5"
              className="flex-1 min-h-0"
            />

            {/* Result stats */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-4 flex items-center gap-6 text-xl font-mono"
            >
              <span className="text-text-muted">This prompt triggered:</span>
              <span className="text-electric-purple font-bold text-xl">20+ agents</span>
              <span className="text-text-muted">→</span>
              <span className="text-neon-cyan font-bold text-xl">80 research docs</span>
              <span className="text-text-muted">→</span>
              <span className="text-success-green font-bold text-xl">~175K lines</span>
            </motion.div>
          </motion.div>
        )}
        right={(
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col justify-center"
          >
            <motion.h3
              variants={staggerItem}
              className="font-display text-4xl font-semibold mb-6 text-text-primary"
            >
              Key Techniques
            </motion.h3>

            <div className="space-y-4">
              {keyTechniques.map((tech) => (
                <motion.div
                  key={tech.highlight}
                  variants={staggerItem}
                  className="rounded-2xl border border-grid-line p-6 hover:border-neon-cyan/50 transition-colors"
                  style={{ backgroundColor: `${theme.colors.surface}80` }}
                >
                  <code
                    className="text-2xl font-bold block mb-2"
                    style={{ color: theme.colors.electricYellow }}
                  >
                    "{tech.highlight}"
                  </code>
                  <p className="text-text-muted text-xl">{tech.note}</p>
                </motion.div>
              ))}
            </div>

            {/* Insight callout */}
            <motion.div
              variants={staggerItem}
              className="mt-8 rounded-2xl p-6 border-l-4"
              style={{
                borderColor: theme.colors.electricPurple,
                backgroundColor: `${theme.colors.electricPurple}10`,
              }}
            >
              <p className="text-xl leading-relaxed">
                <span className="text-electric-purple font-bold">Insight:</span>{' '}
                <span className="text-text-primary">
                  A well-crafted handoff prompt is worth 10x the effort. It sets the trajectory for
                  everything that follows.
                </span>
              </p>
            </motion.div>
          </motion.div>
        )}
      />
    </div>
  );
}
