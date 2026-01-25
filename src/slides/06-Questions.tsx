import { motion } from 'motion/react';
import { fadeInUp, springs, staggerContainer, staggerItem } from '@/lib/animations';

interface QuestionCardProps {
  question: string;
  options: Array<{ label: string; selected?: boolean }>;
  answer?: string;
  delay?: number;
}

function QuestionCard({ question, options, answer, delay = 0 }: QuestionCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      transition={{ ...springs.smooth, delay }}
      className="rounded-xl border border-grid-line bg-surface-elevated p-8"
    >
      <h3 className="mb-6 font-mono text-lg text-neon-cyan">{question}</h3>
      <ul className="space-y-3">
        {options.map((option, index) => (
          <motion.li
            key={option.label}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: delay + 0.2 + index * 0.1 }}
            className={`flex items-center gap-3 font-mono text-sm ${
              option.selected ? 'text-success-green' : 'text-text-muted'
            }`}
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                option.selected ? 'border-success-green bg-success-green/20' : 'border-grid-line'
              }`}
            >
              {option.selected && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ ...springs.bouncy, delay: delay + 0.5 }}
                  className="text-xs"
                >
                  *
                </motion.span>
              )}
            </span>
            {option.label}
          </motion.li>
        ))}
      </ul>
      {answer && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + 0.7 }}
          className="mt-4 border-t border-grid-line pt-4"
        >
          <span className="font-mono text-sm text-coral">{answer}</span>
        </motion.div>
      )}
    </motion.div>
  );
}

export function QuestionsSlide() {
  return (
    <div className="slide-content flex flex-col items-center justify-center">
      {/* Phase label */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={springs.smooth}
        className="mb-4 font-mono text-sm uppercase tracking-widest text-electric-purple"
      >
        Phase 3
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...springs.smooth, delay: 0.1 }}
        className="mb-12 text-center font-display text-5xl font-bold text-text-primary"
      >
        Clarifying Questions
      </motion.h1>

      {/* Question cards */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid max-w-5xl gap-8 md:grid-cols-2"
      >
        <QuestionCard
          question={`"What's your target minimum Android API level?"`}
          options={[
            { label: 'API 28+ (Android 9) - Broad compatibility' },
            { label: 'API 30+ (Android 11) - Modern APIs' },
            { label: 'API 33+ (Android 13)', selected: true },
          ]}
          delay={0.3}
        />

        <QuestionCard
          question='"Any preference on monorepo tooling?"'
          options={[
            { label: 'Nx (Recommended)' },
            { label: 'Turborepo' },
            { label: 'Just scripts / Make' },
            { label: 'Pants / Bazel' },
          ]}
          answer="Answer: Moonrepo (referenced existing project)"
          delay={0.5}
        />
      </motion.div>

      {/* Impact callout */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ ...springs.smooth, delay: 1 }}
        className="mt-12 rounded-lg border border-electric-purple/30 bg-electric-purple/10 px-8 py-4"
      >
        <motion.p variants={staggerItem} className="text-center font-mono text-lg">
          <span className="text-electric-yellow">30-second answers</span>
          <span className="text-text-muted"> saved </span>
          <span className="text-neon-cyan">hours of rework</span>
        </motion.p>
      </motion.div>
    </div>
  );
}

export default QuestionsSlide;
