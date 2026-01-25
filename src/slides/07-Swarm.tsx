import { motion } from 'motion/react';
import { AgentSwarm } from '@/components/AgentSwarm';
import { StatCounter } from '@/components/StatCounter';
import { fadeInUp, springs, staggerContainer, staggerItem } from '@/lib/animations';

const waves = [
  { name: 'Foundation', count: 6, color: 'text-neon-cyan' },
  { name: 'Voice Pipeline', count: 8, color: 'text-electric-purple' },
  { name: 'Platform-Specific', count: 6, color: 'text-coral' },
  { name: 'Infrastructure', count: '10+', color: 'text-success-green' },
];

export function SwarmSlide() {
  return (
    <div className="slide-content relative flex h-full flex-col items-center justify-center overflow-hidden">
      {/* Agent swarm background */}
      <div className="absolute inset-0">
        <AgentSwarm isActive={true} />
      </div>

      {/* Content overlay */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Phase label */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={springs.smooth}
          className="mb-4 font-mono text-sm uppercase tracking-widest text-electric-purple"
        >
          Phase 4
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springs.smooth, delay: 0.1 }}
          className="mb-8 text-center font-display text-5xl font-bold text-text-primary text-glow-cyan"
        >
          The Research Swarm
        </motion.h1>

        {/* Stats row */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mb-12 flex gap-16"
        >
          <motion.div variants={staggerItem}>
            <StatCounter value="20+" label="Parallel Agents" color="purple" />
          </motion.div>
          <motion.div variants={staggerItem}>
            <StatCounter value={80} label="Research Documents" color="cyan" />
          </motion.div>
          <motion.div variants={staggerItem}>
            <StatCounter value="~175K" label="Lines of Research" color="coral" />
          </motion.div>
        </motion.div>

        {/* Wave breakdown */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.8 }}
          className="rounded-xl border border-grid-line bg-terminal-black/90 p-8 backdrop-blur-sm"
        >
          <h3 className="mb-6 font-mono text-sm uppercase tracking-widest text-text-muted">
            Agent Waves
          </h3>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 gap-x-12 gap-y-4"
          >
            {waves.map((wave, index) => (
              <motion.div
                key={wave.name}
                variants={staggerItem}
                className="flex items-center gap-4"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ ...springs.bouncy, delay: 1 + index * 0.1 }}
                  className={`flex h-8 w-8 items-center justify-center rounded-full border border-current ${wave.color}`}
                >
                  <span className="font-mono text-sm">{wave.count}</span>
                </motion.div>
                <span className="font-mono text-text-primary">{wave.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default SwarmSlide;
