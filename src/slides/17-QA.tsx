import { Flare, Github, OpenBook } from 'iconoir-react';
import { motion } from 'motion/react';
import { Starfield } from '@/components/Starfield';
import { drawFromCenter, glowBloom, snapIn, springs, staggerContainer } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Slide 17: FINALE
 * Full-page celebration moment. Invite conversation, share links, make it memorable.
 */
export function QA() {
  return (
    <div className="slide-full relative overflow-hidden">
      {/* ═══ BACKGROUND ATMOSPHERE ═══ */}
      <div className="pointer-events-none absolute inset-0">
        {/* Initial sweep */}
        <div className="scan-sweep" />

        {/* Animated gradient mesh - grand finale energy */}
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(800px 600px at 20% 30%, ${theme.colors.electricPurple}18, transparent 60%),
              radial-gradient(700px 500px at 80% 20%, ${theme.colors.neonCyan}15, transparent 55%),
              radial-gradient(600px 400px at 50% 80%, ${theme.colors.coral}12, transparent 60%),
              radial-gradient(500px 500px at 30% 70%, ${theme.colors.successGreen}08, transparent 50%)
            `,
            backgroundSize: '200% 200%',
          }}
          animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }}
          transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        />

        {/* Dense starfield for celebration */}
        <Starfield count={60} className="opacity-70" />
        <Starfield
          count={30}
          className="opacity-50"
          palette={[theme.colors.coral, theme.colors.successGreen]}
        />

        {/* Floating orbs */}
        <motion.div
          className="absolute -right-32 top-1/4 h-[500px] w-[500px] rounded-full blur-[120px]"
          style={{ backgroundColor: theme.colors.electricPurple }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -left-32 bottom-1/4 h-[600px] w-[600px] rounded-full blur-[140px]"
          style={{ backgroundColor: theme.colors.neonCyan }}
          animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.12, 0.22, 0.12] }}
          transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute right-1/4 -bottom-20 h-[400px] w-[400px] rounded-full blur-[100px]"
          style={{ backgroundColor: theme.colors.coral }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.18, 0.1] }}
          transition={{
            duration: 12,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'easeInOut',
            delay: 2,
          }}
        />

        {/* Ambient scan line */}
        <motion.div
          className="absolute left-0 top-0 h-32 w-full opacity-20"
          style={{
            background: `linear-gradient(180deg, transparent, ${theme.colors.neonCyan}30, transparent)`,
          }}
          animate={{ y: ['-20%', '120%'] }}
          transition={{ duration: 14, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        />
      </div>

      {/* ═══ MAIN CONTENT ═══ */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center justify-center h-full w-full px-16"
      >
        {/* Main title - two lines for better fit */}
        <motion.h1
          variants={snapIn}
          className="font-display font-black tracking-tight text-center leading-[0.95]"
          style={{
            fontSize: 'clamp(4rem, 10vw, 10rem)',
            background: `linear-gradient(135deg, ${theme.colors.textPrimary} 0%, ${theme.colors.neonCyan} 40%, ${theme.colors.electricPurple} 70%, ${theme.colors.coral} 100%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          What are
          <br />
          your tricks?
        </motion.h1>

        {/* Accent line with glow bloom */}
        <motion.div className="relative my-10">
          <motion.div
            variants={drawFromCenter}
            initial="hidden"
            animate="visible"
            className="h-1 w-[400px] origin-center rounded-full"
            style={{
              background: `linear-gradient(90deg, transparent, ${theme.colors.neonCyan}, ${theme.colors.electricPurple}, ${theme.colors.coral}, transparent)`,
            }}
          />
          <motion.div
            variants={glowBloom(theme.colors.electricPurple, 0.6)}
            initial="hidden"
            animate="visible"
            className="absolute inset-0 h-1 w-[400px] rounded-full"
          />
        </motion.div>

        {/* Subtitle invitation */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springs.smooth, delay: 0.6 }}
          className="mb-16 text-center font-body text-3xl max-w-4xl lg:text-4xl"
          style={{ color: theme.colors.textMuted }}
        >
          Context engineering is a practice, not a prescription.
          <br />
          <span style={{ color: theme.colors.textPrimary }}>Let's share what works.</span>
        </motion.p>

        {/* ═══ LINKS ROW ═══ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springs.smooth, delay: 1 }}
          className="flex items-center gap-16"
        >
          {/* Website link - gradient text style */}
          <motion.a
            href="https://hyperbliss.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="group font-display text-4xl font-bold tracking-wide"
            style={{
              background: `linear-gradient(135deg, ${theme.colors.coral}, ${theme.colors.electricPurple})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
            whileHover={{ scale: 1.05 }}
            transition={springs.snappy}
          >
            <span className="flex items-center gap-4">
              <Flare width={40} height={40} color={theme.colors.coral} strokeWidth={2} />
              hyperbliss.tech
              <motion.span
                className="inline-block"
                animate={{ x: [0, 6, 0] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
                style={{
                  background: `linear-gradient(135deg, ${theme.colors.coral}, ${theme.colors.electricPurple})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                →
              </motion.span>
            </span>
            {/* Animated underline */}
            <motion.div
              className="h-0.5 w-0 group-hover:w-full transition-all duration-300 rounded-full mt-1"
              style={{
                background: `linear-gradient(90deg, ${theme.colors.coral}, ${theme.colors.electricPurple})`,
              }}
            />
          </motion.a>

          {/* Divider */}
          <div className="flex items-center gap-2">
            <motion.div
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: theme.colors.neonCyan }}
              animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            />
            <div className="h-px w-12" style={{ backgroundColor: theme.colors.gridLine }} />
            <motion.div
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: theme.colors.electricPurple }}
              animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
            />
          </div>

          {/* GitHub link - gradient text style with icon */}
          <motion.a
            href="https://github.com/hyperb1iss"
            target="_blank"
            rel="noopener noreferrer"
            className="group font-display text-4xl font-bold tracking-wide"
            whileHover={{ scale: 1.05 }}
            transition={springs.snappy}
          >
            <span className="flex items-center gap-4">
              <Github width={40} height={40} color={theme.colors.neonCyan} strokeWidth={2} />
              <span
                style={{
                  background: `linear-gradient(135deg, ${theme.colors.neonCyan}, ${theme.colors.successGreen})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                @hyperb1iss
              </span>
              <motion.span
                className="inline-block"
                animate={{ x: [0, 6, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: 'easeInOut',
                  delay: 0.3,
                }}
                style={{
                  background: `linear-gradient(135deg, ${theme.colors.neonCyan}, ${theme.colors.successGreen})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                →
              </motion.span>
            </span>
            {/* Animated underline */}
            <motion.div
              className="h-0.5 w-0 group-hover:w-full transition-all duration-300 rounded-full mt-1"
              style={{
                background: `linear-gradient(90deg, ${theme.colors.neonCyan}, ${theme.colors.successGreen})`,
              }}
            />
          </motion.a>

          {/* Divider */}
          <div className="flex items-center gap-2">
            <motion.div
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: theme.colors.successGreen }}
              animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 0.25 }}
            />
            <div className="h-px w-12" style={{ backgroundColor: theme.colors.gridLine }} />
            <motion.div
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: theme.colors.coral }}
              animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 0.75 }}
            />
          </div>

          {/* Slides link */}
          <motion.a
            href="https://hyperb1iss.github.io/context-engineering-demo"
            target="_blank"
            rel="noopener noreferrer"
            className="group font-display text-4xl font-bold tracking-wide"
            whileHover={{ scale: 1.05 }}
            transition={springs.snappy}
          >
            <span className="flex items-center gap-4">
              <OpenBook
                width={40}
                height={40}
                color={theme.colors.electricYellow}
                strokeWidth={2}
              />
              <span
                style={{
                  background: `linear-gradient(135deg, ${theme.colors.electricYellow}, ${theme.colors.coral})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                this prez
              </span>
              <motion.span
                className="inline-block"
                animate={{ x: [0, 6, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: 'easeInOut',
                  delay: 0.6,
                }}
                style={{
                  background: `linear-gradient(135deg, ${theme.colors.electricYellow}, ${theme.colors.coral})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                →
              </motion.span>
            </span>
            {/* Animated underline */}
            <motion.div
              className="h-0.5 w-0 group-hover:w-full transition-all duration-300 rounded-full mt-1"
              style={{
                background: `linear-gradient(90deg, ${theme.colors.electricYellow}, ${theme.colors.coral})`,
              }}
            />
          </motion.a>
        </motion.div>

        {/* Author signature */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-12 flex items-center gap-6"
        >
          <motion.span
            className="font-display text-2xl font-semibold"
            style={{
              background: `linear-gradient(135deg, ${theme.colors.coral}, ${theme.colors.electricPurple})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Stefanie Jane
          </motion.span>

          {/* Circuit separator */}
          <div className="flex items-center gap-2">
            <motion.div
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: theme.colors.electricPurple }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            />
            <div className="h-px w-8" style={{ backgroundColor: theme.colors.gridLine }} />
            <motion.div
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: theme.colors.neonCyan }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
            />
          </div>

          <span className="font-mono text-xl" style={{ color: theme.colors.textMuted }}>
            January 2026
          </span>
        </motion.div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050508] to-transparent" />
    </div>
  );
}
