import { motion } from 'motion/react';
import { Bookmark, Hourglass, NumberedListLeft, Code, LightBulb } from 'iconoir-react';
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
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center mb-2"
              style={{
                backgroundColor: `${theme.colors.coral}25`,
                boxShadow: `0 0 16px ${theme.colors.coral}40`,
              }}
            >
              <Bookmark width={26} height={26} strokeWidth={2.5} style={{ color: theme.colors.textPrimary }} />
            </div>
            <h3 className="font-display text-xl font-bold" style={{ color: theme.colors.coral }}>
              Convention References
            </h3>
          </div>
          <div className="flex-1 p-4 flex flex-col justify-center">
            <div className="space-y-1">
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.coral }}>bliss:</span>{' '}
                <span className="text-text-primary">"go review my project conventions in ~/dev/conventions"</span>
              </p>
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.electricPurple }}>claude:</span>{' '}
                <span className="text-text-muted">Loaded conventions. I will match your tooling, linting, and folder patterns exactly.</span>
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
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center mb-2"
              style={{
                backgroundColor: `${theme.colors.electricPurple}25`,
                boxShadow: `0 0 16px ${theme.colors.electricPurple}40`,
              }}
            >
              <Hourglass width={26} height={26} strokeWidth={2.5} style={{ color: theme.colors.textPrimary }} />
            </div>
            <h3 className="font-display text-xl font-bold" style={{ color: theme.colors.electricPurple }}>
              Deferred Synthesis
            </h3>
          </div>
          <div className="flex-1 p-4 flex flex-col justify-center">
            <div className="space-y-1">
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.coral }}>bliss:</span>{' '}
                <span className="text-text-primary">"your task right now is mass data gathering. get all the deets and docs and we can make sense of it all afterwards"</span>
              </p>
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.electricPurple }}>claude:</span>{' '}
                <span className="text-text-muted">[research complete] Now synthesizing: MCP is the clear winner for tool protocol. Wyoming is voice-only.</span>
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
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center mb-2"
              style={{
                backgroundColor: `${theme.colors.neonCyan}25`,
                boxShadow: `0 0 16px ${theme.colors.neonCyan}40`,
              }}
            >
              <NumberedListLeft width={26} height={26} strokeWidth={2.5} style={{ color: theme.colors.textPrimary }} />
            </div>
            <h3 className="font-display text-xl font-bold" style={{ color: theme.colors.neonCyan }}>
              Numbered Sections
            </h3>
          </div>
          <div className="flex-1 p-4 flex flex-col justify-center">
            <div className="space-y-1">
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.coral }}>bliss:</span>{' '}
                <span className="text-text-primary">"Create docs/research/haven-auth.md covering: 1. Overview ... 10. Recommendation"</span>
              </p>
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.electricPurple }}>claude:</span>{' '}
                <span className="text-text-muted">## 1. Overview ... ## 10. Recommendation — [all sections covered]</span>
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
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center mb-2"
              style={{
                backgroundColor: `${theme.colors.successGreen}25`,
                boxShadow: `0 0 16px ${theme.colors.successGreen}40`,
              }}
            >
              <Code width={26} height={26} strokeWidth={2.5} style={{ color: theme.colors.textPrimary }} />
            </div>
            <h3 className="font-display text-xl font-bold" style={{ color: theme.colors.successGreen }}>
              Reference Implementations
            </h3>
          </div>
          <div className="flex-1 p-4 flex flex-col justify-center">
            <div className="space-y-1">
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.coral }}>bliss:</span>{' '}
                <span className="text-text-primary">"Reference ~/dev/sibyl as pattern. Reuse auth + tooling conventions."</span>
              </p>
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.electricPurple }}>claude:</span>{' '}
                <span className="text-text-muted">Found Sibyl auth + moonrepo patterns. Mirroring structure and tooling in Haven.</span>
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
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center mb-2"
              style={{
                backgroundColor: `${theme.colors.electricYellow}25`,
                boxShadow: `0 0 16px ${theme.colors.electricYellow}40`,
              }}
            >
              <LightBulb width={26} height={26} strokeWidth={2.5} style={{ color: theme.colors.textPrimary }} />
            </div>
            <h3 className="font-display text-xl font-bold" style={{ color: theme.colors.electricYellow }}>
              Force Recommendations
            </h3>
          </div>
          <div className="flex-1 p-4 flex flex-col justify-center">
            <div className="space-y-1">
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.coral }}>bliss:</span>{' '}
                <span className="text-text-primary">"End with: 10. Recommendation — clear choice with justification"</span>
              </p>
              <p className="font-mono text-base">
                <span style={{ color: theme.colors.electricPurple }}>claude:</span>{' '}
                <span className="text-text-muted">## 10. Recommendation: Use MCP over Wyoming. MCP provides tool-use semantics and Claude-native integration.</span>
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
