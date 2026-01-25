import { motion } from 'motion/react';
import { staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Origin story slide - why Haven was built.
 * The Amazon Alexa+ incident that sparked the project.
 */
export function WhyHavenSlide() {
  return (
    <div className="slide-content flex flex-col h-full">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="shrink-0 mb-6"
      >
        <h2 className="font-display text-5xl font-bold lg:text-6xl" style={{ color: theme.colors.coral }}>
          The Spark
        </h2>
        <p className="text-2xl text-text-muted mt-2">Why build a privacy-first voice assistant?</p>
      </motion.div>

      {/* Main content - timeline story */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="flex-1 grid grid-cols-2 gap-8"
      >
        {/* Left: The Amazon story */}
        <motion.div variants={staggerItem} className="flex flex-col">
          <div
            className="rounded-xl p-6 flex-1"
            style={{
              backgroundColor: `${theme.colors.errorRed}10`,
              border: `1px solid ${theme.colors.errorRed}30`,
            }}
          >
            <h3 className="font-display text-2xl font-semibold mb-6" style={{ color: theme.colors.errorRed }}>
              The Amazon Experience
            </h3>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div
                  className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-mono font-bold"
                  style={{ backgroundColor: `${theme.colors.errorRed}20`, color: theme.colors.errorRed }}
                >
                  1
                </div>
                <div>
                  <p className="text-lg text-text-primary font-semibold">Months of upselling</p>
                  <p className="text-text-muted">"Upgrade to Alexa+ for just $X/month!"</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div
                  className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-mono font-bold"
                  style={{ backgroundColor: `${theme.colors.errorRed}20`, color: theme.colors.errorRed }}
                >
                  2
                </div>
                <div>
                  <p className="text-lg text-text-primary font-semibold">Declined repeatedly</p>
                  <p className="text-text-muted">"I don't want Amazon running an AI agent in my house."</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div
                  className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-mono font-bold"
                  style={{ backgroundColor: `${theme.colors.errorRed}20`, color: theme.colors.errorRed }}
                >
                  3
                </div>
                <div>
                  <p className="text-lg text-text-primary font-semibold">Forcibly upgraded anyway</p>
                  <p className="text-text-muted">No consent. No opt-out. Just pushed to all devices.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div
                  className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-mono font-bold"
                  style={{ backgroundColor: `${theme.colors.errorRed}20`, color: theme.colors.errorRed }}
                >
                  4
                </div>
                <div>
                  <p className="text-lg text-text-primary font-semibold">The new app was offensive</p>
                  <p className="text-text-muted">Invasive, presumptuous, clearly designed to extract data.</p>
                </div>
              </div>
            </div>

            <div
              className="mt-6 p-4 rounded-lg border-l-4"
              style={{ borderColor: theme.colors.errorRed, backgroundColor: `${theme.colors.errorRed}10` }}
            >
              <p className="text-lg font-semibold" style={{ color: theme.colors.errorRed }}>
                "I'm done. I'll build my own."
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right: The Haven vision */}
        <motion.div variants={staggerItem} className="flex flex-col">
          <div
            className="rounded-xl p-6 flex-1"
            style={{
              backgroundColor: `${theme.colors.successGreen}10`,
              border: `1px solid ${theme.colors.successGreen}30`,
            }}
          >
            <h3 className="font-display text-2xl font-semibold mb-6" style={{ color: theme.colors.successGreen }}>
              The Haven Vision
            </h3>

            <div className="space-y-5">
              <div className="flex gap-4 items-start">
                <span className="text-2xl">🔒</span>
                <div>
                  <p className="text-lg text-text-primary font-semibold">Privacy by design</p>
                  <p className="text-text-muted">No data leaves the device until you speak the wake word.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="text-2xl">🧠</span>
                <div>
                  <p className="text-lg text-text-primary font-semibold">Claude intelligence</p>
                  <p className="text-text-muted">An AI I trust, with real reasoning capabilities.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="text-2xl">🏠</span>
                <div>
                  <p className="text-lg text-text-primary font-semibold">Home Assistant integration</p>
                  <p className="text-text-muted">My existing smart home setup, not a walled garden.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="text-2xl">📱</span>
                <div>
                  <p className="text-lg text-text-primary font-semibold">Budget-friendly hardware</p>
                  <p className="text-text-muted">Old phones and kids' tablets as room displays. No new hardware.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="text-2xl">🔓</span>
                <div>
                  <p className="text-lg text-text-primary font-semibold">Open source</p>
                  <p className="text-text-muted">LineageOS base. No Google. Full control.</p>
                </div>
              </div>
            </div>

            <div
              className="mt-6 p-4 rounded-lg border-l-4"
              style={{ borderColor: theme.colors.successGreen, backgroundColor: `${theme.colors.successGreen}10` }}
            >
              <p className="text-lg font-semibold" style={{ color: theme.colors.successGreen }}>
                A voice assistant that respects you.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom: The question */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-6 text-center"
      >
        <p className="text-2xl text-text-muted">
          But how do you build something this complex{' '}
          <span style={{ color: theme.colors.electricPurple }}>without drowning in scope creep?</span>
        </p>
      </motion.div>
    </div>
  );
}
