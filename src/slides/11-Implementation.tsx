import { motion } from 'motion/react';
import { ImplementationDash } from '@/components/ImplementationDash';
import { theme } from '@/lib/theme';

export function ImplementationSlide() {
  return (
    <div className="slide-content flex flex-col h-full overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-[200px] opacity-15"
          style={{ backgroundColor: theme.colors.successGreen }}
        />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="shrink-0 mb-6 flex items-center justify-between"
      >
        <div className="flex items-center gap-5">
          <span
            className="flex h-16 w-16 items-center justify-center rounded-2xl font-mono text-3xl font-bold"
            style={{
              backgroundColor: `${theme.colors.neonCyan}20`,
              color: theme.colors.neonCyan,
              boxShadow: `0 0 40px ${theme.colors.neonCyan}30`,
            }}
          >
            8
          </span>
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.2em] mb-1" style={{ color: theme.colors.neonCyan }}>
              Phase Eight
            </p>
            <h2 className="font-display text-5xl font-bold text-text-primary text-glow-cyan">
              The Payoff
            </h2>
          </div>
        </div>
        <div className="text-right">
          <p className="text-base text-text-muted">Implementation time</p>
          <p className="text-4xl font-display font-bold" style={{ color: theme.colors.neonCyan }}>
            ~3.5 hours
          </p>
        </div>
      </motion.div>

      {/* Implementation dashboard - now fills remaining space */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="flex-1 min-h-0 mb-4"
      >
        <ImplementationDash isActive={true} />
      </motion.div>
    </div>
  );
}

export default ImplementationSlide;
