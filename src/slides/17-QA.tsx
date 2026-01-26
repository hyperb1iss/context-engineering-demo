import { motion } from 'motion/react';
import { Starfield } from '@/components/Starfield';
import { drawFromCenter, glowBloom, snapIn, springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

/**
 * Slide 17: FINALE
 * Full-page celebration moment. Invite conversation, share the link, make it memorable.
 */
export function QA() {
  const takeaways = [
    { text: 'Think first, code later', color: theme.colors.electricPurple },
    { text: 'Structure beats raw prompting', color: theme.colors.neonCyan },
    { text: 'Context is the real lever', color: theme.colors.coral },
    { text: 'Verify everything', color: theme.colors.successGreen },
  ];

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
        <Starfield count={30} className="opacity-50" palette={[theme.colors.coral, theme.colors.successGreen]} />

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
          transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut', delay: 2 }}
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
        className="relative z-10 flex flex-col items-center justify-center h-full px-8"
      >
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springs.smooth, delay: 0.2 }}
          className="mb-4 font-mono text-lg tracking-[0.4em] uppercase"
          style={{ color: theme.colors.textMuted }}
        >
          Now let's talk
        </motion.p>

        {/* Main title - SNAP */}
        <motion.h1
          variants={snapIn}
          className="font-display font-black tracking-tight text-center leading-[0.9]"
          style={{
            fontSize: 'clamp(5rem, 12vw, 12rem)',
            background: `linear-gradient(135deg, ${theme.colors.textPrimary} 0%, ${theme.colors.neonCyan} 50%, ${theme.colors.electricPurple} 100%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          What are
          <br />
          <motion.span
            className="inline-block"
            animate={{
              filter: [
                `drop-shadow(0 0 30px ${theme.colors.neonCyan}50)`,
                `drop-shadow(0 0 50px ${theme.colors.neonCyan}80)`,
                `drop-shadow(0 0 30px ${theme.colors.neonCyan}50)`,
              ],
            }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
          >
            your tricks?
          </motion.span>
        </motion.h1>

        {/* Accent line with glow bloom */}
        <motion.div className="relative my-8">
          <motion.div
            variants={drawFromCenter}
            initial="hidden"
            animate="visible"
            className="h-1.5 w-64 origin-center rounded-full"
            style={{
              background: `linear-gradient(90deg, transparent, ${theme.colors.coral}, ${theme.colors.electricPurple}, transparent)`,
            }}
          />
          <motion.div
            variants={glowBloom(theme.colors.coral, 0.6)}
            initial="hidden"
            animate="visible"
            className="absolute inset-0 h-1.5 w-64 rounded-full"
          />
        </motion.div>

        {/* Subtitle invitation */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springs.smooth, delay: 0.6 }}
          className="mb-12 text-center font-body text-2xl max-w-3xl lg:text-3xl"
          style={{ color: theme.colors.textMuted }}
        >
          Context engineering is a practice, not a prescription.
          <br />
          <span style={{ color: theme.colors.textPrimary }}>Let's share what works.</span>
        </motion.p>

        {/* Key takeaways - floating pills */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap justify-center gap-4 mb-16 max-w-4xl"
        >
          {takeaways.map((item, index) => (
            <motion.div
              key={item.text}
              variants={staggerItem}
              className="px-6 py-3 rounded-full font-display text-lg font-semibold cursor-default"
              style={{
                backgroundColor: `${item.color}15`,
                border: `1px solid ${item.color}40`,
                color: item.color,
              }}
              whileHover={{
                scale: 1.05,
                borderColor: item.color,
                boxShadow: `0 0 25px ${item.color}50, 0 0 50px ${item.color}25`,
              }}
              transition={springs.snappy}
            >
              {item.text}
            </motion.div>
          ))}
        </motion.div>

        {/* ═══ LINK CALLOUT ═══ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...springs.bouncy, delay: 1.2 }}
          className="relative"
        >
          <motion.a
            href="https://hyperbliss.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 px-10 py-5 rounded-2xl font-display text-2xl font-bold tracking-wide"
            style={{
              backgroundColor: `${theme.colors.coral}12`,
              border: `2px solid ${theme.colors.coral}50`,
              color: theme.colors.coral,
            }}
            whileHover={{
              scale: 1.03,
              borderColor: theme.colors.coral,
              boxShadow: `0 0 40px ${theme.colors.coral}40, 0 0 80px ${theme.colors.coral}20`,
            }}
            transition={springs.snappy}
          >
            <span
              className="transition-all duration-300"
              style={{
                textShadow: `0 0 20px ${theme.colors.coral}60`,
              }}
            >
              hyperbliss.tech
            </span>
            <motion.span
              className="text-3xl"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
            >
              →
            </motion.span>
          </motion.a>

          {/* Decorative corner accents */}
          <motion.div
            className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 rounded-tl-lg"
            style={{ borderColor: theme.colors.neonCyan }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.6, scale: 1 }}
            transition={{ delay: 1.5 }}
          />
          <motion.div
            className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 rounded-br-lg"
            style={{ borderColor: theme.colors.electricPurple }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.6, scale: 1 }}
            transition={{ delay: 1.6 }}
          />
        </motion.div>

        {/* Author signature */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-12 flex items-center gap-4"
        >
          <motion.span
            className="font-display text-xl font-semibold"
            style={{
              color: theme.colors.coral,
              textShadow: `0 0 15px ${theme.colors.coral}50`,
            }}
          >
            Stefanie Jane
          </motion.span>

          {/* Circuit separator */}
          <div className="flex items-center gap-1.5">
            <motion.div
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: theme.colors.electricPurple }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            />
            <div className="h-px w-6" style={{ backgroundColor: theme.colors.gridLine }} />
            <motion.div
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: theme.colors.neonCyan }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
            />
          </div>

          <span className="font-mono text-lg" style={{ color: theme.colors.textMuted }}>
            January 2026
          </span>
        </motion.div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050508] to-transparent" />
    </div>
  );
}
