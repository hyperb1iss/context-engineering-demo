import { motion } from 'motion/react';
import { theme } from '@/lib/theme';

/**
 * Origin story slide - why Haven was built.
 * Dramatic contrast: Amazon's offense vs Haven's vision.
 * Designed for 4K with bold typography and visceral impact.
 */
export function WhyHavenSlide() {
  return (
    <div className="slide-content flex flex-col h-full overflow-hidden">
      {/* Diagonal gradient overlay for drama */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${theme.colors.errorRed}08 0%, transparent 40%, transparent 60%, ${theme.colors.successGreen}08 100%)`,
        }}
      />

      {/* Main split layout */}
      <div className="flex-1 grid grid-cols-2 gap-0 relative min-h-0">
        {/* LEFT: The Amazon Offense */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center px-16 relative"
          style={{
            borderRight: `1px solid ${theme.colors.errorRed}30`,
          }}
        >
          {/* Red glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px] opacity-20"
            style={{ backgroundColor: theme.colors.errorRed }}
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-mono text-lg uppercase tracking-[0.3em] mb-4"
            style={{ color: theme.colors.errorRed }}
          >
            The Status Quo
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-display text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            style={{ color: theme.colors.errorRed }}
          >
            Cloud assistants
            <br />
            own the experience.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="space-y-5 text-2xl lg:text-3xl max-w-xl"
          >
            <p className="text-text-muted">
              <span style={{ color: theme.colors.errorRed }}>Always-on.</span> Cloud-first defaults.
            </p>
            <p className="text-text-muted">
              <span className="text-text-primary font-medium">Opaque data flows</span> you do not control.
            </p>
            <p className="text-text-muted">
              Ads, upsells, and updates you cannot opt out of.
            </p>
            <p className="text-text-primary font-semibold text-3xl lg:text-4xl">
              Your home, their agent.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 p-5 rounded-xl relative"
            style={{
              backgroundColor: `${theme.colors.errorRed}15`,
              border: `2px solid ${theme.colors.errorRed}40`,
            }}
          >
            <p className="text-2xl lg:text-3xl font-display" style={{ color: theme.colors.errorRed }}>
              The issue is control, not voice.
            </p>
            <p className="text-lg text-text-muted mt-2">
              Privacy should be the default, not a setting.
            </p>
          </motion.div>
        </motion.div>

        {/* RIGHT: The Haven Vision */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col justify-center px-16 relative"
        >
          {/* Green glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px] opacity-20"
            style={{ backgroundColor: theme.colors.successGreen }}
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="font-mono text-lg uppercase tracking-[0.3em] mb-4"
            style={{ color: theme.colors.successGreen }}
          >
            The Haven Vision
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="font-display text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            style={{ color: theme.colors.successGreen }}
          >
            Local-first.
            <br />
            Privacy-first.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="space-y-5 text-2xl lg:text-3xl max-w-xl"
          >
            <div className="flex items-center gap-4">
              <span
                className="w-4 h-4 rounded-full shrink-0"
                style={{ backgroundColor: theme.colors.successGreen }}
              />
              <p><span style={{ color: theme.colors.successGreen }}>Privacy-first.</span> No data until wake word.</p>
            </div>
            <div className="flex items-center gap-4">
              <span
                className="w-4 h-4 rounded-full shrink-0"
                style={{ backgroundColor: theme.colors.electricPurple }}
              />
              <p><span style={{ color: theme.colors.electricPurple }}>Claude.</span> Local orchestration with trusted tools.</p>
            </div>
            <div className="flex items-center gap-4">
              <span
                className="w-4 h-4 rounded-full shrink-0"
                style={{ backgroundColor: theme.colors.coral }}
              />
              <p><span style={{ color: theme.colors.coral }}>Home Assistant.</span> Your devices, your rules.</p>
            </div>
            <div className="flex items-center gap-4">
              <span
                className="w-4 h-4 rounded-full shrink-0"
                style={{ backgroundColor: theme.colors.neonCyan }}
              />
              <p><span style={{ color: theme.colors.neonCyan }}>Old phones & tablets.</span> Budget hardware.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-8 p-5 rounded-xl"
            style={{
              backgroundColor: `${theme.colors.successGreen}15`,
              border: `2px solid ${theme.colors.successGreen}40`,
            }}
          >
            <p className="text-2xl lg:text-3xl font-display" style={{ color: theme.colors.successGreen }}>
              Project Haven
            </p>
            <p className="text-lg text-text-muted mt-2">
              A voice assistant that respects you.
            </p>
          </motion.div>
        </motion.div>

        {/* Center divider with "VS" */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center font-display text-2xl font-bold"
            style={{
              backgroundColor: theme.colors.background,
              border: `2px solid ${theme.colors.gridLine}`,
              boxShadow: `0 0 40px ${theme.colors.background}`,
            }}
          >
            <span style={{ color: theme.colors.textMuted }}>→</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom teaser */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3 }}
        className="shrink-0 py-6 text-center mb-4"
      >
        <p className="text-2xl text-text-muted">
          But how do you build something this ambitious{' '}
          <span style={{ color: theme.colors.electricPurple }} className="font-semibold">
            without drowning in complexity?
          </span>
        </p>
      </motion.div>
    </div>
  );
}
