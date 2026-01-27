import { motion } from 'motion/react';
import { springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Origin story slide - why Haven was built.
 * Left: Oppressive Amazon experience (surveillance, assault on senses)
 * Right: Peaceful Haven sanctuary (chill vibes, your space)
 */
export function WhyHavenSlide() {
  return (
    <div className="slide-content flex flex-col h-full">
      {/* Main split layout - asymmetric for visual interest */}
      <div className="flex-1 grid grid-cols-[1.1fr_0.05fr_1fr] gap-0 relative min-h-0">
        {/* LEFT: The Amazon Assault - Dark, oppressive, claustrophobic */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center pl-10 pr-8 relative overflow-hidden"
          style={{ backgroundColor: `${theme.colors.errorRed}05` }}
        >
          {/* Pulsing red glow - menacing */}
          <motion.div
            className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full blur-[180px]"
            style={{ backgroundColor: theme.colors.errorRed }}
            animate={{ opacity: [0.12, 0.22, 0.12], scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Surveillance scanlines overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-30"
            style={{
              backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, ${theme.colors.errorRed}08 2px, ${theme.colors.errorRed}08 4px)`,
            }}
          />

          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, ...springs.snappy }}
            className="font-mono text-xl uppercase tracking-[0.25em] mb-2"
            style={{ color: `${theme.colors.errorRed}90` }}
          >
            The Breaking Point
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, ...springs.snappy }}
            className="font-display text-7xl lg:text-8xl font-bold mb-6 leading-[1]"
            style={{ color: theme.colors.errorRed }}
          >
            Alexa+ happened.
          </motion.h2>

          {/* Pain points - detailed, aggressive */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="space-y-4"
          >
            {[
              {
                title: 'Months of aggressive upselling',
                desc: '"Upgrade to Alexa+ for just $X/month!" Over and over.',
              },
              {
                title: 'Declined repeatedly',
                desc: '"I don\'t want Amazon running an AI agent in my house."',
              },
              {
                title: 'Forcibly upgraded anyway',
                desc: 'No consent. No opt-out. Just pushed to all devices.',
              },
              {
                title: 'The new app was an assault',
                desc: 'Invasive, presumptuous. Demanding every personal detail—all to sell me more things.',
              },
            ].map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.08, ...springs.snappy }}
                className="flex gap-3 items-start group"
              >
                <motion.div
                  className="shrink-0 w-2.5 h-2.5 rounded-full mt-2"
                  style={{ backgroundColor: theme.colors.errorRed }}
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                />
                <div>
                  <p className="text-[1.65rem] text-text-primary font-semibold group-hover:text-error-red transition-colors leading-tight">
                    {step.title}
                  </p>
                  <p className="text-xl text-text-muted">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* The breaking point quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, ...springs.smooth }}
            className="mt-6 p-5 rounded-xl relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${theme.colors.errorRed}18, ${theme.colors.errorRed}08)`,
              borderLeft: `4px solid ${theme.colors.errorRed}`,
            }}
          >
            <p
              className="text-3xl font-display font-semibold"
              style={{ color: theme.colors.errorRed }}
            >
              "I'm done. I'll build my own."
            </p>
          </motion.div>
        </motion.div>

        {/* CENTER: Transformation divider */}
        <div className="relative flex items-center justify-center">
          {/* Vertical gradient line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
            className="absolute inset-y-12 w-px origin-top"
            style={{
              background: `linear-gradient(180deg, ${theme.colors.errorRed}60, ${theme.colors.gridLine}, ${theme.colors.successGreen}60)`,
            }}
          />

          {/* Arrow button */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, type: 'spring', stiffness: 300, damping: 20 }}
            className="relative z-10"
          >
            <motion.div
              className="w-12 h-12 rounded-full flex items-center justify-center cursor-pointer"
              style={{
                background: `linear-gradient(135deg, ${theme.colors.surface}, ${theme.colors.background})`,
                border: `1px solid ${theme.colors.gridLine}`,
                boxShadow: `0 0 30px ${theme.colors.background}`,
              }}
              whileHover={{
                scale: 1.15,
                borderColor: theme.colors.neonCyan,
                boxShadow: `0 0 25px ${theme.colors.neonCyan}40`,
              }}
              transition={springs.snappy}
            >
              <motion.span
                className="text-xl"
                style={{ color: theme.colors.textMuted }}
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.div>
          </motion.div>
        </div>

        {/* RIGHT: Haven Sanctuary - Calm, breathable, peaceful */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col justify-center pl-8 pr-10 relative overflow-hidden"
        >
          {/* Soft breathing green glow - peaceful */}
          <motion.div
            className="absolute top-1/2 right-1/4 w-[450px] h-[450px] rounded-full blur-[160px]"
            style={{ backgroundColor: theme.colors.successGreen }}
            animate={{ opacity: [0.1, 0.18, 0.1], scale: [1, 1.05, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Secondary cyan accent glow */}
          <motion.div
            className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] rounded-full blur-[140px]"
            style={{ backgroundColor: theme.colors.neonCyan }}
            animate={{ opacity: [0.05, 0.1, 0.05] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          />

          <motion.p
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, ...springs.smooth }}
            className="font-mono text-xl uppercase tracking-[0.25em] mb-2"
            style={{ color: `${theme.colors.successGreen}90` }}
          >
            The Haven Vision
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, ...springs.smooth }}
            className="font-display text-7xl lg:text-8xl font-bold mb-6 leading-[1]"
            style={{ color: theme.colors.successGreen }}
          >
            Local-first.
            <br />
            Privacy-first.
          </motion.h2>

          {/* Vision points - detailed */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="space-y-4"
          >
            {[
              {
                color: theme.colors.successGreen,
                label: 'Privacy by design',
                desc: 'No data leaves your network until wake word. No surveillance.',
              },
              {
                color: theme.colors.neonCyan,
                label: 'Just vibes',
                desc: 'Chill at home with ambient lighting, music, comfort—no ads, no anxiety.',
              },
              {
                color: theme.colors.electricPurple,
                label: 'Claude intelligence',
                desc: 'An AI I trust, with real reasoning. Not a sales funnel.',
              },
              {
                color: theme.colors.coral,
                label: 'Budget hardware',
                desc: 'Old phones & tablets repurposed as smart displays.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + i * 0.1, ...springs.smooth }}
                className="flex items-start gap-3 group"
              >
                <motion.span
                  className="w-3 h-3 rounded-full shrink-0 mt-2"
                  style={{ backgroundColor: item.color, boxShadow: `0 0 12px ${item.color}50` }}
                />
                <div>
                  <p
                    className="text-[1.65rem] font-semibold transition-colors leading-tight"
                    style={{ color: item.color }}
                  >
                    {item.label}
                  </p>
                  <p className="text-xl text-text-muted">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* The sanctuary promise */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, ...springs.smooth }}
            className="mt-6 p-5 rounded-xl"
            style={{
              background: `linear-gradient(135deg, ${theme.colors.successGreen}15, ${theme.colors.neonCyan}08)`,
              borderLeft: `4px solid ${theme.colors.successGreen}`,
            }}
          >
            <p
              className="text-3xl font-display font-semibold"
              style={{ color: theme.colors.successGreen }}
            >
              A voice assistant that respects you.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom teaser */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6 }}
        className="shrink-0 py-4 text-center"
      >
        <p className="text-[1.65rem] text-text-muted">
          But how do you build something this ambitious{' '}
          <span style={{ color: theme.colors.electricPurple }} className="font-semibold">
            without drowning in complexity?
          </span>
        </p>
      </motion.div>
    </div>
  );
}
