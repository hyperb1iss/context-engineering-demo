import { motion } from 'motion/react';
import { PhaseHeader } from '@/components/PhaseHeader';
import { theme } from '@/lib/theme';

const decisions = [
  {
    decision: 'Android Framework',
    choice: 'Native Kotlin',
    why: '10-20ms audio latency vs 50-100ms with React Native',
    color: theme.colors.neonCyan,
  },
  {
    decision: 'Device Management',
    choice: 'Custom device-owner MDM',
    why: 'No third-party dependency; silent updates and kiosk mode',
    color: theme.colors.successGreen,
  },
  {
    decision: 'Area Registry',
    choice: 'HASS as source of truth',
    why: 'Users already have it configured; avoids sync conflicts',
    color: theme.colors.coral,
  },
  {
    decision: 'Dashboard UI',
    choice: 'WebView + voice overlay',
    why: 'Reuse HASS dashboards without rebuilding UI',
    color: theme.colors.electricPurple,
  },
  {
    decision: 'Voice Routing',
    choice: 'Hybrid Claude + HASS Assist',
    why: 'Fast for simple commands, smart for complex queries',
    color: theme.colors.electricYellow,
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
        className="shrink-0 mb-6"
      >
        <PhaseHeader
          phase={6}
          title="Architectural Decisions"
          color={theme.colors.successGreen}
          size="lg"
          rightSlot={(
            <div
              className="px-5 py-3 rounded-xl font-display text-xl"
              style={{ backgroundColor: theme.colors.surface, border: `1px solid ${theme.colors.gridLine}` }}
            >
              Research → <span style={{ color: theme.colors.successGreen }}>Clear choices</span>
            </div>
          )}
        />
      </motion.div>

      {/* Decisions table */}
      <div className="flex-1 rounded-2xl overflow-hidden" style={{ backgroundColor: theme.colors.surface }}>
        <div
          className="grid grid-cols-[1.1fr_1.2fr_2fr] gap-4 px-6 py-4 border-b text-sm font-mono uppercase tracking-widest"
          style={{ borderColor: theme.colors.gridLine, color: theme.colors.textMuted }}
        >
          <span>Decision</span>
          <span>Choice</span>
          <span>Why</span>
        </div>
        <div className="divide-y" style={{ borderColor: theme.colors.gridLine }}>
          {decisions.map((item, index) => (
            <motion.div
              key={item.decision}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="grid grid-cols-[1.1fr_1.2fr_2fr] gap-4 px-6 py-4"
              style={{ borderColor: theme.colors.gridLine }}
            >
              <span className="font-display text-xl" style={{ color: item.color }}>
                {item.decision}
              </span>
              <span className="font-mono text-lg text-text-primary">{item.choice}</span>
              <span className="text-lg text-text-muted">{item.why}</span>
            </motion.div>
          ))}
        </div>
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
          Decisions captured in research docs as ADR-style records for reuse
        </p>
      </motion.div>
    </div>
  );
}

export default DecisionsSlide;
