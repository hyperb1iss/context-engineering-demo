import { motion } from 'motion/react';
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
      </div>

      {/* Header - compact */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="shrink-0 mb-4 flex items-end justify-between"
      >
        <div>
          <p className="font-mono text-base uppercase tracking-[0.3em] mb-1" style={{ color: theme.colors.coral }}>
            Advanced Patterns
          </p>
          <h1 className="font-display text-5xl font-bold text-text-primary">
            More <span style={{ color: theme.colors.coral }}>Techniques</span>
          </h1>
        </div>
        <span className="font-mono text-base text-text-muted mb-2">2 / 2</span>
      </motion.div>

      {/* Techniques stack */}
      <div className="flex-1 flex flex-col gap-3 min-h-0 mb-4">

        {/* Technique 5: Convention References */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="flex-1 rounded-xl overflow-hidden flex"
          style={{ backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.coral}30` }}
        >
          <div
            className="w-52 shrink-0 p-4 flex flex-col justify-center"
            style={{ backgroundColor: `${theme.colors.coral}15` }}
          >
            <span className="font-mono text-3xl font-bold mb-1" style={{ color: theme.colors.coral }}>~</span>
            <h3 className="font-display text-xl font-bold" style={{ color: theme.colors.coral }}>
              Convention References
            </h3>
          </div>
          <div className="flex-1 p-4 flex flex-col justify-center">
            <div className="space-y-1">
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.coral }}>bliss:</span>{' '}
                <span className="text-text-primary">"Follow patterns in ~/conventions and the existing haven-core package"</span>
              </p>
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.electricPurple }}>claude:</span>{' '}
                <span className="text-text-muted">I see you use Pydantic models with `model_config = ConfigDict(frozen=True)`, structlog for logging, and Result types for errors...</span>
              </p>
            </div>
            <p className="text-sm mt-2" style={{ color: theme.colors.successGreen }}>
              → YOUR patterns, not generic "best practices"
            </p>
          </div>
        </motion.div>

        {/* Technique 6: Deferred Synthesis */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          className="flex-1 rounded-xl overflow-hidden flex"
          style={{ backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.electricPurple}30` }}
        >
          <div
            className="w-52 shrink-0 p-4 flex flex-col justify-center"
            style={{ backgroundColor: `${theme.colors.electricPurple}15` }}
          >
            <span className="font-mono text-3xl font-bold mb-1" style={{ color: theme.colors.electricPurple }}>...</span>
            <h3 className="font-display text-xl font-bold" style={{ color: theme.colors.electricPurple }}>
              Deferred Synthesis
            </h3>
          </div>
          <div className="flex-1 p-4 flex flex-col justify-center">
            <div className="space-y-1">
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.coral }}>bliss:</span>{' '}
                <span className="text-text-primary">"Gather everything first. Make sense of it afterwards."</span>
              </p>
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.electricPurple }}>claude:</span>{' '}
                <span className="text-text-muted">[8 agents complete] Now synthesizing: MCP is the clear winner for tool protocol. Wyoming is limited to voice only. Graphiti adds unnecessary complexity...</span>
              </p>
            </div>
            <p className="text-sm mt-2" style={{ color: theme.colors.successGreen }}>
              → Breadth-first prevents premature conclusions
            </p>
          </div>
        </motion.div>

        {/* Technique 7: Numbered Sections */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex-1 rounded-xl overflow-hidden flex"
          style={{ backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.neonCyan}30` }}
        >
          <div
            className="w-52 shrink-0 p-4 flex flex-col justify-center"
            style={{ backgroundColor: `${theme.colors.neonCyan}15` }}
          >
            <span className="font-mono text-3xl font-bold mb-1" style={{ color: theme.colors.neonCyan }}>#</span>
            <h3 className="font-display text-xl font-bold" style={{ color: theme.colors.neonCyan }}>
              Numbered Sections
            </h3>
          </div>
          <div className="flex-1 p-4 flex flex-col justify-center">
            <div className="space-y-1">
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.coral }}>bliss:</span>{' '}
                <span className="text-text-primary">"Cover: 1. Current state, 2. Architecture options, 3. Dependencies, 4. Tradeoffs, 5. Migration path..."</span>
              </p>
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.electricPurple }}>claude:</span>{' '}
                <span className="text-text-muted">## 1. Current State... ## 2. Architecture Options... ## 3. Dependencies... [all 10 sections covered]</span>
              </p>
            </div>
            <p className="text-sm mt-2" style={{ color: theme.colors.successGreen }}>
              → Structured prompts ensure nothing gets skipped
            </p>
          </div>
        </motion.div>

        {/* Technique 8: Reference Implementations */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25 }}
          className="flex-1 rounded-xl overflow-hidden flex"
          style={{ backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.successGreen}30` }}
        >
          <div
            className="w-52 shrink-0 p-4 flex flex-col justify-center"
            style={{ backgroundColor: `${theme.colors.successGreen}15` }}
          >
            <span className="font-mono text-3xl font-bold mb-1" style={{ color: theme.colors.successGreen }}>{`</>`}</span>
            <h3 className="font-display text-xl font-bold" style={{ color: theme.colors.successGreen }}>
              Reference Implementations
            </h3>
          </div>
          <div className="flex-1 p-4 flex flex-col justify-center">
            <div className="space-y-1">
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.coral }}>bliss:</span>{' '}
                <span className="text-text-primary">"Look at how packages/haven-hass/client.py handles WebSocket reconnection"</span>
              </p>
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.electricPurple }}>claude:</span>{' '}
                <span className="text-text-muted">I see the exponential backoff pattern with max 5 retries. I'll use the same approach for the MQTT client...</span>
              </p>
            </div>
            <p className="text-sm mt-2" style={{ color: theme.colors.successGreen }}>
              → Real code examples beat abstract docs
            </p>
          </div>
        </motion.div>

        {/* Technique 9: Force Recommendations */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex-1 rounded-xl overflow-hidden flex"
          style={{ backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.electricYellow}30` }}
        >
          <div
            className="w-52 shrink-0 p-4 flex flex-col justify-center"
            style={{ backgroundColor: `${theme.colors.electricYellow}15` }}
          >
            <span className="font-mono text-3xl font-bold mb-1" style={{ color: theme.colors.electricYellow }}>!</span>
            <h3 className="font-display text-xl font-bold" style={{ color: theme.colors.electricYellow }}>
              Force Recommendations
            </h3>
          </div>
          <div className="flex-1 p-4 flex flex-col justify-center">
            <div className="space-y-1">
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.coral }}>bliss:</span>{' '}
                <span className="text-text-primary">"End with: 10. Recommendation — your clear choice and why"</span>
              </p>
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.electricPurple }}>claude:</span>{' '}
                <span className="text-text-muted">## 10. Recommendation: Use MCP over Wyoming. MCP provides tool-use semantics, better typing, and Claude-native integration. Wyoming is voice-only.</span>
              </p>
            </div>
            <p className="text-sm mt-2" style={{ color: theme.colors.successGreen }}>
              → Research becomes actionable decisions
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
