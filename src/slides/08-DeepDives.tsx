import { motion } from 'motion/react';
import { fadeInUp, springs, staggerContainer, staggerItem } from '@/lib/animations';

const deepDiveDocuments = [
  'haven-auth.md',
  'kotlin-vs-react-native.md',
  'lightweight-android-mdm.md',
  'google-services-nogms.md',
  'proximity-wake.md',
  'device-onboarding.md',
  'haven-companion-app.md',
  'hass-custom-integration.md',
  'hass-areas-zones.md',
  'hass-dashboard-displays.md',
  'hass-voice-architecture.md',
  'mcp-framework-design.md',
];

export function DeepDivesSlide() {
  return (
    <div className="slide-content flex flex-col items-center justify-center">
      {/* Phase label */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={springs.smooth}
        className="mb-4 font-mono text-sm uppercase tracking-widest text-electric-purple"
      >
        Phase 5
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...springs.smooth, delay: 0.1 }}
        className="mb-8 text-center font-display text-5xl font-bold text-text-primary"
      >
        Deep Dive Refinement
      </motion.h1>

      {/* Explanation */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.2 }}
        className="mb-10 max-w-2xl text-center"
      >
        <p className="font-mono text-lg">
          <span className="text-text-muted">The shift: </span>
          <span className="text-neon-cyan">broad research</span>
          <span className="text-text-muted"> becomes </span>
          <span className="text-electric-purple">targeted depth</span>
        </p>
      </motion.div>

      {/* Visual representation */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ ...springs.smooth, delay: 0.4 }}
        className="mb-10 flex items-center gap-4"
      >
        <div className="h-2 w-64 rounded-full bg-neon-cyan/30" />
        <span className="font-mono text-sm text-text-muted">to</span>
        <div className="flex gap-2">
          <div className="h-4 w-16 rounded bg-electric-purple" />
          <div className="h-4 w-24 rounded bg-coral" />
          <div className="h-4 w-20 rounded bg-success-green" />
        </div>
      </motion.div>

      {/* Document grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid max-w-4xl grid-cols-3 gap-3"
      >
        {deepDiveDocuments.map(doc => (
          <motion.div
            key={doc}
            variants={staggerItem}
            className="group relative overflow-hidden rounded-lg border border-grid-line bg-surface px-4 py-3 transition-colors hover:border-neon-cyan/50 hover:bg-surface-elevated"
          >
            <span className="font-mono text-sm text-text-primary group-hover:text-neon-cyan">
              {doc}
            </span>
            <motion.div
              className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-neon-cyan to-electric-purple"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Count indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-8 font-mono text-sm text-text-muted"
      >
        <span className="text-coral">12+</span> detailed research documents
      </motion.div>
    </div>
  );
}

export default DeepDivesSlide;
