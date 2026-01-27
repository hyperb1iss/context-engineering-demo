import { motion } from 'motion/react';
import { PhaseHeader } from '@/components/PhaseHeader';
import { TagPill } from '@/components/TagPill';
import { snapIn, springs } from '@/lib/animations';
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

const decisionMetrics = [
  { label: 'Decisions locked', value: '5 core calls', color: theme.colors.successGreen },
  { label: 'Rework avoided', value: '0 reversals', color: theme.colors.neonCyan },
  { label: 'ADR records', value: '5 docs', color: theme.colors.coral },
];

export function DecisionsSlide() {
  return (
    <div className="slide-content flex flex-col h-full">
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
          subtitle="Research becomes locked-in choices — documented, justified, final"
          color={theme.colors.successGreen}
          size="lg"
          rightSlot={
            <TagPill accent={theme.colors.successGreen}>
              Research → <span style={{ color: theme.colors.successGreen }}>Clear choices</span>
            </TagPill>
          }
        />
      </motion.div>

      {/* Decisions table + impact */}
      <div className="flex-1 grid grid-cols-[1.35fr_0.9fr] gap-6 min-h-0">
        <div
          className="rounded-2xl overflow-hidden"
          style={{ backgroundColor: theme.colors.surface }}
        >
          <div
            className="grid grid-cols-[1.1fr_1.2fr_2fr] gap-4 px-6 py-4 border-b text-base font-mono uppercase tracking-widest"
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
                transition={{ delay: 0.2 + index * 0.1, ...springs.snappy }}
                whileHover={{ backgroundColor: `${item.color}08`, x: 4 }}
                className="grid grid-cols-[1.1fr_1.2fr_2fr] gap-4 px-6 py-5 cursor-default"
                style={{ borderColor: theme.colors.gridLine }}
              >
                <span className="font-display text-2xl" style={{ color: item.color }}>
                  {item.decision}
                </span>
                <span className="font-mono text-xl text-text-primary">{item.choice}</span>
                <span className="text-xl text-text-muted">{item.why}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 min-h-0">
          <div className="rounded-2xl p-6" style={{ backgroundColor: theme.colors.surface }}>
            <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
              Decision impact
            </p>
            <p className="font-display text-3xl text-text-primary mt-2">
              Research translated into durable choices.
            </p>
          </div>

          {decisionMetrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              variants={snapIn}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4 + i * 0.15 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl border p-5 card-hover cursor-default"
              style={{
                borderColor: `${metric.color}40`,
                backgroundColor: `${metric.color}10`,
              }}
            >
              <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
                {metric.label}
              </p>
              <motion.p
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.15, ...springs.bouncy }}
                className="font-display text-3xl mt-2"
                style={{ color: metric.color }}
              >
                {metric.value}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom insight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, ...springs.smooth }}
        whileHover={{ scale: 1.01 }}
        className="shrink-0 mt-6 mb-4 p-5 rounded-xl text-center cursor-default"
        style={{
          backgroundColor: `${theme.colors.successGreen}10`,
          border: `1px solid ${theme.colors.successGreen}30`,
          boxShadow: '0 0 20px rgba(80, 250, 123, 0.1)',
          transition: 'box-shadow 0.3s ease',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.boxShadow =
            '0 0 30px rgba(80, 250, 123, 0.3), 0 0 60px rgba(80, 250, 123, 0.15)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.boxShadow = '0 0 20px rgba(80, 250, 123, 0.1)';
        }}
      >
        <p className="font-display text-2xl" style={{ color: theme.colors.successGreen }}>
          Decisions captured in research docs as ADR-style records for reuse
        </p>
      </motion.div>
    </div>
  );
}

export default DecisionsSlide;
