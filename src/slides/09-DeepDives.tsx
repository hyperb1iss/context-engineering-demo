import { motion } from 'motion/react';
import { PhaseHeader } from '@/components/PhaseHeader';
import { TagPill } from '@/components/TagPill';
import { springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

// Real deep dive question from Haven project
const deepDiveConvo = {
  question:
    'For the Haven companion app on LineageOS tablets - should we use native Kotlin or a cross-platform framework like React Native? Need to consider: always-on voice listening, low latency audio, proximity wake, and running without Google Play Services.',
  thinking: [
    'Audio latency requirements are critical here - voice assistants need <50ms response',
    'React Native audio: typically 50-100ms latency due to bridge overhead',
    'Kotlin with AudioRecord API: can achieve 10-20ms with proper buffer config',
    'LineageOS without GMS means no Firebase, no Play Services dependencies',
    'React Native has heavy Google dependencies in its ecosystem',
  ],
  answer:
    "Native Kotlin is the clear choice for Haven. The 10-20ms audio latency vs 50-100ms with RN is decisive for always-listening voice. Plus, React Native's ecosystem assumes Play Services - you'd fight the framework constantly on LineageOS. Go native.",
};

const evidencePoints = [
  { label: 'Latency', value: '10-20ms Kotlin vs 50-100ms RN' },
  { label: 'Dependency', value: 'RN ecosystem assumes Play Services' },
  { label: 'Platform fit', value: 'LineageOS + AAudio = stable' },
];

export function DeepDivesSlide() {
  return (
    <div className="slide-content flex flex-col h-full">
      {/* Atmospheric background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[200px] opacity-10"
          style={{ backgroundColor: theme.colors.neonCyan }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full blur-[200px] opacity-10"
          style={{ backgroundColor: theme.colors.coral }}
        />
      </div>

      {/* Compact header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="shrink-0 mb-4"
      >
        <PhaseHeader
          phase={5}
          title="Deep Dive Research"
          subtitle="Targeted questions get definitive answers — no hedging, no 'it depends'"
          color={theme.colors.coral}
          size="lg"
          rightSlot={
            <TagPill accent={theme.colors.coral}>
              Targeted questions →{' '}
              <span style={{ color: theme.colors.coral }}>Definitive answers</span>
            </TagPill>
          }
        />
      </motion.div>

      {/* Main content - conversation showcase */}
      <div className="flex-1 grid grid-cols-2 gap-6 min-h-0">
        {/* Left: The question being asked */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col rounded-2xl overflow-hidden"
          style={{
            backgroundColor: theme.colors.terminalBlack,
            border: `1px solid ${theme.colors.gridLine}`,
          }}
        >
          {/* Terminal header */}
          <div
            className="shrink-0 px-5 py-3 flex items-center gap-3 border-b"
            style={{ borderColor: theme.colors.gridLine }}
          >
            <div className="flex gap-1.5">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: theme.colors.errorRed }}
              />
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: theme.colors.electricYellow }}
              />
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: theme.colors.successGreen }}
              />
            </div>
            <span className="font-mono text-sm text-text-muted">deep-dive-android.md</span>
          </div>

          {/* User question */}
          <div className="flex-1 p-6 flex flex-col">
            <div className="mb-4">
              <span
                className="text-sm font-mono px-4 py-2 rounded-full"
                style={{
                  backgroundColor: `${theme.colors.neonCyan}20`,
                  color: theme.colors.neonCyan,
                }}
              >
                RESEARCH QUESTION
              </span>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="font-display text-4xl leading-relaxed text-text-primary flex-1"
            >
              "{deepDiveConvo.question}"
            </motion.p>

            {/* What we're deciding */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-6 p-5 rounded-2xl"
              style={{ backgroundColor: theme.colors.surface }}
            >
              <p className="text-base text-text-muted mb-2">Critical factors:</p>
              <div className="flex flex-wrap gap-2">
                {['Audio latency', 'GMS dependencies', 'Wake word', 'Privacy'].map(factor => (
                  <span
                    key={factor}
                    className="px-4 py-2 rounded-lg font-mono text-base"
                    style={{
                      backgroundColor: `${theme.colors.coral}15`,
                      color: theme.colors.coral,
                    }}
                  >
                    {factor}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right: Claude's analysis */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col rounded-2xl overflow-hidden"
          style={{
            backgroundColor: `${theme.colors.coral}08`,
            border: `1px solid ${theme.colors.coral}25`,
          }}
        >
          {/* Thinking section */}
          <div
            className="shrink-0 px-6 py-4 border-b"
            style={{ borderColor: `${theme.colors.coral}20` }}
          >
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: theme.colors.electricYellow }}
              />
              <span className="font-mono text-sm" style={{ color: theme.colors.electricYellow }}>
                THINKING
              </span>
            </div>
            <div className="space-y-2">
              {deepDiveConvo.thinking.map((thought, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.15 }}
                  className="font-mono text-lg text-text-muted"
                >
                  • {thought}
                </motion.p>
              ))}
            </div>
          </div>

          {/* Answer section */}
          <div className="flex-1 p-6 flex flex-col">
            <div className="mb-4">
              <span
                className="text-sm font-mono px-4 py-2 rounded-full"
                style={{
                  backgroundColor: `${theme.colors.successGreen}20`,
                  color: theme.colors.successGreen,
                }}
              >
                DECISION
              </span>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="font-display text-3xl leading-relaxed text-text-primary"
            >
              {deepDiveConvo.answer}
            </motion.p>

            <div className="mt-6 grid gap-3">
              {evidencePoints.map((point, i) => (
                <motion.div
                  key={point.label}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.3 + i * 0.1, ...springs.snappy }}
                  whileHover={{ x: 4, backgroundColor: `${theme.colors.neonCyan}12` }}
                  className="flex items-center justify-between rounded-xl border px-4 py-3 cursor-default"
                  style={{
                    borderColor: `${theme.colors.neonCyan}20`,
                    backgroundColor: `${theme.colors.neonCyan}08`,
                  }}
                >
                  <span className="font-mono text-sm uppercase tracking-widest text-text-muted">
                    {point.label}
                  </span>
                  <span className="text-base text-text-primary">{point.value}</span>
                </motion.div>
              ))}
            </div>

            {/* Key insight callout */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5 }}
              whileHover={{ scale: 1.02 }}
              className="mt-auto p-5 rounded-xl glow-hover-cyan cursor-default"
              style={{
                backgroundColor: `${theme.colors.neonCyan}10`,
                border: `1px solid ${theme.colors.neonCyan}30`,
              }}
            >
              <p className="font-mono text-2xl" style={{ color: theme.colors.neonCyan }}>
                10-20ms vs 50-100ms = Native wins
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom: Other deep dives completed */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8 }}
        className="shrink-0 mt-6 mb-4 pt-4 border-t"
        style={{ borderColor: theme.colors.gridLine }}
      >
        <div className="flex items-center justify-between">
          <p className="text-text-muted text-lg">Also researched:</p>
          <div className="flex gap-4">
            {[
              'MDM without Knox',
              'HASS Areas API',
              'Voice routing',
              'Wake word detection',
              'Dashboard WebView',
            ].map((topic, i) => (
              <motion.span
                key={topic}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2 + i * 0.1, ...springs.snappy }}
                whileHover={{ y: -2, borderColor: theme.colors.coral }}
                className="px-5 py-2.5 rounded-lg font-mono text-lg cursor-default"
                style={{
                  backgroundColor: theme.colors.surface,
                  border: `1px solid ${theme.colors.gridLine}`,
                }}
              >
                {topic}
              </motion.span>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.coral }}>
              12
            </span>
            <span className="text-text-muted text-lg">deep dives</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default DeepDivesSlide;
