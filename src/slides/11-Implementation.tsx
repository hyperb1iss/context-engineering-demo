import { motion } from 'motion/react';
import { ImplementationDash } from '@/components/ImplementationDash';
import { springs } from '@/lib/animations';

export function ImplementationSlide() {
  return (
    <div className="slide-content relative flex h-full flex-col items-center justify-center">
      {/* Phase label */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={springs.smooth}
        className="mb-4 font-mono text-sm uppercase tracking-widest text-electric-purple"
      >
        Phase 8
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...springs.smooth, delay: 0.1 }}
        className="mb-2 text-center font-display text-5xl font-bold text-text-primary text-glow-cyan"
      >
        The Payoff
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-10 font-mono text-text-muted"
      >
        ~3.5 hours of implementation
      </motion.p>

      {/* Implementation dashboard - the star of the show */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ ...springs.bouncy, delay: 0.3 }}
        className="w-full max-w-5xl"
      >
        <ImplementationDash isActive={true} />
      </motion.div>
    </div>
  );
}

export default ImplementationSlide;
