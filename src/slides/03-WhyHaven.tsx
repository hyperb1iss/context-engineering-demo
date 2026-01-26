import { motion } from 'motion/react';
import { theme } from '@/lib/theme';

/**
 * Origin story slide - why Haven was built.
 * The real Amazon Alexa+ incident that sparked the project.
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
        {/* LEFT: The Amazon Story */}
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
            className="font-mono text-lg uppercase tracking-[0.3em] mb-4"
            style={{ color: theme.colors.errorRed }}
          >
            The Amazon Experience
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-display text-6xl lg:text-7xl font-bold mb-8 leading-tight"
            style={{ color: theme.colors.errorRed }}
          >
            Alexa+ happened.
          </motion.h2>

          {/* The timeline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="space-y-5 max-w-xl"
          >
            {[
              { num: 1, title: 'Months of upselling', desc: '"Upgrade to Alexa+ for just $X/month!"' },
              { num: 2, title: 'Declined repeatedly', desc: '"I don\'t want Amazon running an AI agent in my house."' },
              { num: 3, title: 'Forcibly upgraded anyway', desc: 'No consent. No opt-out. Just pushed to all devices.' },
              { num: 4, title: 'The new app was offensive', desc: 'Invasive, presumptuous, designed to extract data.' },
            ].map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex gap-4 items-start cursor-pointer"
                whileHover={{ x: 4 }}
              >
                <div
                  className="shrink-0 w-11 h-11 rounded-full flex items-center justify-center font-mono font-bold text-xl"
                  style={{ backgroundColor: `${theme.colors.errorRed}25`, color: theme.colors.errorRed }}
                >
                  {step.num}
                </div>
                <div>
                  <p className="text-2xl text-text-primary font-semibold">{step.title}</p>
                  <p className="text-xl text-text-muted">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
            className="mt-8 p-5 rounded-xl relative card-hover cursor-pointer"
            style={{
              backgroundColor: `${theme.colors.errorRed}15`,
              border: `2px solid ${theme.colors.errorRed}40`,
            }}
            whileHover={{
              borderColor: theme.colors.errorRed,
              boxShadow: `0 0 30px ${theme.colors.errorRed}40`,
            }}
          >
            <p className="text-3xl font-display font-semibold" style={{ color: theme.colors.errorRed }}>
              "I'm done. I'll build my own."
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
            className="font-mono text-lg uppercase tracking-[0.3em] mb-4"
            style={{ color: theme.colors.successGreen }}
          >
            The Haven Vision
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="font-display text-6xl lg:text-7xl font-bold mb-8 leading-tight"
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
            className="space-y-5 max-w-xl"
          >
            {[
              { color: theme.colors.successGreen, label: 'Privacy by design', desc: 'No data leaves until wake word.' },
              { color: theme.colors.electricPurple, label: 'Claude intelligence', desc: 'An AI I trust, with real reasoning.' },
              { color: theme.colors.coral, label: 'Home Assistant', desc: 'My devices, my rules.' },
              { color: theme.colors.neonCyan, label: 'Budget hardware', desc: 'Old phones & tablets as displays.' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="flex items-start gap-4 cursor-pointer"
                whileHover={{ x: -4 }}
              >
                <span
                  className="w-5 h-5 rounded-full shrink-0 mt-1.5"
                  style={{ backgroundColor: item.color }}
                />
                <div>
                  <p className="text-2xl font-semibold" style={{ color: item.color }}>{item.label}</p>
                  <p className="text-xl text-text-muted">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.3 }}
            className="mt-8 p-5 rounded-xl card-hover cursor-pointer"
            style={{
              backgroundColor: `${theme.colors.successGreen}15`,
              border: `2px solid ${theme.colors.successGreen}40`,
            }}
            whileHover={{
              borderColor: theme.colors.successGreen,
              boxShadow: `0 0 30px ${theme.colors.successGreen}40`,
            }}
          >
            <p className="text-3xl font-display font-semibold" style={{ color: theme.colors.successGreen }}>
              A voice assistant that respects you.
            </p>
          </motion.div>
        </motion.div>

        {/* Center divider arrow */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
        >
          <motion.div
            className="w-16 h-16 rounded-full flex items-center justify-center font-display text-2xl font-bold cursor-pointer"
            style={{
              backgroundColor: theme.colors.background,
              border: `2px solid ${theme.colors.gridLine}`,
              boxShadow: `0 0 40px ${theme.colors.background}`,
            }}
            whileHover={{
              scale: 1.1,
              borderColor: theme.colors.neonCyan,
              boxShadow: `0 0 30px ${theme.colors.neonCyan}40`,
            }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            <span style={{ color: theme.colors.textMuted }}>→</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom teaser */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="shrink-0 py-4 text-center mb-4"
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
