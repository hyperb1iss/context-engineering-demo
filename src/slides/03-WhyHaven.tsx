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
      <div className="flex-1 grid grid-cols-2 gap-0 relative">
        {/* LEFT: The Amazon Offense */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center px-12 relative"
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
            className="font-mono text-base uppercase tracking-[0.3em] mb-4"
            style={{ color: theme.colors.errorRed }}
          >
            The Problem
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-display text-5xl lg:text-6xl font-bold mb-8 leading-tight"
            style={{ color: theme.colors.errorRed }}
          >
            Amazon forced
            <br />
            Alexa+ on me.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="space-y-4 text-xl lg:text-2xl text-text-muted max-w-lg"
          >
            <p>Months of upsell prompts. <span className="text-text-primary">I declined.</span></p>
            <p>Didn't want their agent in my house.</p>
            <p className="text-text-primary">They upgraded it anyway.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-10 p-6 rounded-xl relative"
            style={{
              backgroundColor: `${theme.colors.errorRed}15`,
              border: `2px solid ${theme.colors.errorRed}40`,
            }}
          >
            <p className="text-2xl lg:text-3xl font-display" style={{ color: theme.colors.errorRed }}>
              The new app was <em>offensive</em>.
            </p>
            <p className="text-lg text-text-muted mt-2">
              Invasive. Presumptuous. Designed to extract, not assist.
            </p>
          </motion.div>
        </motion.div>

        {/* RIGHT: The Haven Vision */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col justify-center px-12 relative"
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
            className="font-mono text-base uppercase tracking-[0.3em] mb-4"
            style={{ color: theme.colors.successGreen }}
          >
            The Solution
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="font-display text-5xl lg:text-6xl font-bold mb-8 leading-tight"
            style={{ color: theme.colors.successGreen }}
          >
            I'll build
            <br />
            my own.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="space-y-5 text-xl lg:text-2xl max-w-lg"
          >
            <div className="flex items-center gap-4">
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: theme.colors.successGreen }}
              />
              <p><span style={{ color: theme.colors.successGreen }}>Privacy-first.</span> No data until wake word.</p>
            </div>
            <div className="flex items-center gap-4">
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: theme.colors.electricPurple }}
              />
              <p><span style={{ color: theme.colors.electricPurple }}>Claude.</span> An AI I actually trust.</p>
            </div>
            <div className="flex items-center gap-4">
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: theme.colors.coral }}
              />
              <p><span style={{ color: theme.colors.coral }}>Home Assistant.</span> My devices, my rules.</p>
            </div>
            <div className="flex items-center gap-4">
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: theme.colors.neonCyan }}
              />
              <p><span style={{ color: theme.colors.neonCyan }}>Old phones & tablets.</span> Budget hardware.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-10 p-6 rounded-xl"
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
        className="shrink-0 py-6 text-center"
      >
        <p className="text-xl text-text-muted">
          But how do you build something this ambitious{' '}
          <span style={{ color: theme.colors.electricPurple }} className="font-semibold">
            without drowning in complexity?
          </span>
        </p>
      </motion.div>
    </div>
  );
}
