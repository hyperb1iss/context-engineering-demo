import { motion } from 'motion/react';
import { theme } from '@/lib/theme';

// The prompting TECHNIQUES that lead to good decisions
const techniques = [
  {
    name: 'Comparison Matrix',
    prompt: '"Compare X vs Y for [use case]. Include: latency, dependencies, maintenance burden, ecosystem maturity."',
    result: 'Structured trade-off analysis with clear winner',
    example: 'Kotlin vs React Native → Native wins on latency',
    color: theme.colors.neonCyan,
  },
  {
    name: 'Constraint Cascade',
    prompt: '"Given constraints [A, B, C], what architecture satisfies all? If trade-offs needed, which constraint is most flexible?"',
    result: 'Solutions that respect hard requirements first',
    example: 'Privacy-first → No third-party MDM services',
    color: theme.colors.successGreen,
  },
  {
    name: 'Existing System Leverage',
    prompt: '"User already has [X configured]. How can we reuse this instead of building parallel system?"',
    result: 'Zero-duplication integrations',
    example: 'HASS areas already exist → Sync, don\'t rebuild',
    color: theme.colors.coral,
  },
];

export function DecisionsSlide() {
  return (
    <div className="slide-content flex flex-col h-full overflow-hidden">
      {/* Background atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full blur-[180px] opacity-10"
          style={{ backgroundColor: theme.colors.successGreen }}
        />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="shrink-0 mb-6 flex items-center justify-between"
      >
        <div className="flex items-center gap-5">
          <span
            className="flex h-16 w-16 items-center justify-center rounded-2xl font-mono text-3xl font-bold"
            style={{
              backgroundColor: `${theme.colors.successGreen}20`,
              color: theme.colors.successGreen,
              boxShadow: `0 0 40px ${theme.colors.successGreen}30`,
            }}
          >
            6
          </span>
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.2em] mb-1" style={{ color: theme.colors.successGreen }}>
              Phase Six
            </p>
            <h2 className="font-display text-5xl font-bold text-text-primary">
              Decision Prompting Patterns
            </h2>
          </div>
        </div>
        <div
          className="px-5 py-3 rounded-xl font-display text-xl"
          style={{ backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.gridLine}` }}
        >
          Research → <span style={{ color: theme.colors.successGreen }}>Structured decisions</span>
        </div>
      </motion.div>

      {/* Techniques as horizontal cards */}
      <div className="flex-1 flex flex-col gap-5 min-h-0">
        {techniques.map((tech, index) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + index * 0.15 }}
            className="flex-1 rounded-2xl overflow-hidden flex"
            style={{
              backgroundColor: theme.colors.surface,
              border: `1px solid ${theme.colors.gridLine}`,
            }}
          >
            {/* Left accent */}
            <div className="w-2 shrink-0" style={{ backgroundColor: tech.color }} />

            {/* Content */}
            <div className="flex-1 p-6 flex gap-8">
              {/* Technique name */}
              <div className="w-64 shrink-0">
                <h3 className="font-display text-3xl font-bold mb-2" style={{ color: tech.color }}>
                  {tech.name}
                </h3>
                <p className="text-lg text-text-muted">{tech.result}</p>
              </div>

              {/* Prompt pattern */}
              <div className="flex-1 flex flex-col">
                <span className="text-sm font-mono mb-2 px-3 py-1 rounded-full w-fit" style={{ backgroundColor: `${tech.color}20`, color: tech.color }}>
                  PROMPT PATTERN
                </span>
                <div
                  className="flex-1 rounded-xl p-5 font-mono text-xl leading-relaxed"
                  style={{ backgroundColor: theme.colors.terminalBlack }}
                >
                  {tech.prompt}
                </div>
              </div>

              {/* Example result */}
              <div className="w-72 shrink-0 flex flex-col justify-center">
                <span className="text-sm font-mono mb-2 text-text-muted">EXAMPLE RESULT</span>
                <div
                  className="p-4 rounded-xl font-display text-xl"
                  style={{ backgroundColor: `${tech.color}10`, border: `1px solid ${tech.color}30` }}
                >
                  <span style={{ color: tech.color }}>{tech.example}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom insight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="shrink-0 mt-6 mb-4 p-5 rounded-xl text-center"
        style={{ backgroundColor: `${theme.colors.successGreen}10`, border: `1px solid ${theme.colors.successGreen}30` }}
      >
        <p className="font-display text-2xl" style={{ color: theme.colors.successGreen }}>
          Good prompts force structured thinking → Decisions backed by analysis, not vibes
        </p>
      </motion.div>
    </div>
  );
}

export default DecisionsSlide;
