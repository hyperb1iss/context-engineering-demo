import { motion } from 'motion/react';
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
      </div>

      {/* Header - compact */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="shrink-0 mb-4 flex items-end justify-between"
      >
        <div>
          <p className="font-mono text-base uppercase tracking-[0.3em] mb-1" style={{ color: theme.colors.neonCyan }}>
            Prompting Patterns
          </p>
          <h1 className="font-display text-5xl font-bold text-text-primary">
            Key <span style={{ color: theme.colors.neonCyan }}>Techniques</span>
          </h1>
        </div>
        <span className="font-mono text-base text-text-muted mb-2">1 / 2</span>
      </motion.div>

      {/* Techniques stack - fills remaining space */}
      <div className="flex-1 flex flex-col gap-4 min-h-0 mb-4">

        {/* Technique 1: File References */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="flex-1 rounded-xl overflow-hidden flex"
          style={{ backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.neonCyan}30` }}
        >
          {/* Left: Label */}
          <div
            className="w-56 shrink-0 p-4 flex flex-col justify-center"
            style={{ backgroundColor: `${theme.colors.neonCyan}15` }}
          >
            <span className="font-mono text-4xl font-bold mb-2" style={{ color: theme.colors.neonCyan }}>@</span>
            <h3 className="font-display text-2xl font-bold" style={{ color: theme.colors.neonCyan }}>
              File References
            </h3>
          </div>
          {/* Right: Conversation */}
          <div className="flex-1 p-4 flex flex-col justify-center">
            <div className="space-y-2">
              <p className="font-mono text-lg">
                <span style={{ color: theme.colors.coral }}>bliss:</span>{' '}
                <span className="text-text-primary">"Read @project-haven-plan.md and implement the voice pipeline"</span>
              </p>
              <p className="font-mono text-lg">
                <span style={{ color: theme.colors.electricPurple }}>claude:</span>{' '}
                <span className="text-text-muted">I've read the plan. The voice pipeline needs 4 components: STT with faster-whisper, orchestrator for Claude, TTS with Piper, and a state machine...</span>
              </p>
            </div>
            <p className="text-base mt-3" style={{ color: theme.colors.successGreen }}>
              → Claude reads YOUR files instead of hallucinating content
            </p>
          </div>
        </motion.div>

        {/* Technique 2: Parallel Swarms */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex-1 rounded-xl overflow-hidden flex"
          style={{ backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.electricPurple}30` }}
        >
          <div
            className="w-56 shrink-0 p-4 flex flex-col justify-center"
            style={{ backgroundColor: `${theme.colors.electricPurple}15` }}
          >
            <span className="font-mono text-4xl font-bold mb-2" style={{ color: theme.colors.electricPurple }}>||</span>
            <h3 className="font-display text-2xl font-bold" style={{ color: theme.colors.electricPurple }}>
              Parallel Swarms
            </h3>
          </div>
          <div className="flex-1 p-4 flex flex-col justify-center">
            <div className="space-y-2">
              <p className="font-mono text-lg">
                <span style={{ color: theme.colors.coral }}>bliss:</span>{' '}
                <span className="text-text-primary">"Use many agents to research these topics in parallel"</span>
              </p>
              <p className="font-mono text-lg">
                <span style={{ color: theme.colors.electricPurple }}>claude:</span>{' '}
                <span className="text-text-muted">Launching 8 parallel research agents: MCP protocols, faster-whisper, Piper TTS, openWakeWord, Wyoming protocol...</span>
              </p>
            </div>
            <p className="text-base mt-3" style={{ color: theme.colors.successGreen }}>
              → 8 agents researching simultaneously = hours of work in minutes
            </p>
          </div>
        </motion.div>

        {/* Technique 3: Version Currency */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex-1 rounded-xl overflow-hidden flex"
          style={{ backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.coral}30` }}
        >
          <div
            className="w-56 shrink-0 p-4 flex flex-col justify-center"
            style={{ backgroundColor: `${theme.colors.coral}15` }}
          >
            <span className="font-mono text-4xl font-bold mb-2" style={{ color: theme.colors.coral }}>v</span>
            <h3 className="font-display text-2xl font-bold" style={{ color: theme.colors.coral }}>
              Version Currency
            </h3>
          </div>
          <div className="flex-1 p-4 flex flex-col justify-center">
            <div className="space-y-2">
              <p className="font-mono text-lg">
                <span style={{ color: theme.colors.coral }}>bliss:</span>{' '}
                <span className="text-text-primary">"Research the LATEST versions of these libraries"</span>
              </p>
              <p className="font-mono text-lg">
                <span style={{ color: theme.colors.electricPurple }}>claude:</span>{' '}
                <span className="text-text-muted">[web search] Found: Next.js 16 released Dec 2025, React 19.1 with compiler, Piper TTS 2.0...</span>
              </p>
            </div>
            <p className="text-base mt-3" style={{ color: theme.colors.successGreen }}>
              → Triggers web search for current docs, not stale training data
            </p>
          </div>
        </motion.div>

        {/* Technique 4: Question Invitation */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="flex-1 rounded-xl overflow-hidden flex"
          style={{ backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.successGreen}30` }}
        >
          <div
            className="w-56 shrink-0 p-4 flex flex-col justify-center"
            style={{ backgroundColor: `${theme.colors.successGreen}15` }}
          >
            <span className="font-mono text-4xl font-bold mb-2" style={{ color: theme.colors.successGreen }}>?</span>
            <h3 className="font-display text-2xl font-bold" style={{ color: theme.colors.successGreen }}>
              Question Invitation
            </h3>
          </div>
          <div className="flex-1 p-4 flex flex-col justify-center">
            <div className="space-y-2">
              <p className="font-mono text-lg">
                <span style={{ color: theme.colors.coral }}>bliss:</span>{' '}
                <span className="text-text-primary">"Before you start, ask me any questions you have"</span>
              </p>
              <p className="font-mono text-lg">
                <span style={{ color: theme.colors.electricPurple }}>claude:</span>{' '}
                <span className="text-text-muted">I have 3 questions: 1) Should wake word detection run on-device or server? 2) What's the target latency? 3) Any existing HA setup?</span>
              </p>
            </div>
            <p className="text-base mt-3" style={{ color: theme.colors.successGreen }}>
              → Surfaces hidden assumptions before they become bugs
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
