import { motion } from 'motion/react';
import { Check, NavArrowRight } from 'iconoir-react';
import { ConversationPlayer } from '@/components/ConversationPlayer';
import { clarifyingQuestionsConversation } from '@/data/conversations/index';
import { springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

interface QuestionOption {
  label: string;
  desc: string;
  selected?: boolean;
}

interface Question {
  question: string;
  options: QuestionOption[];
  answer: string;
  customAnswer?: string;
  impact: string;
}

// The actual questions asked
const questions: Question[] = [
  {
    question: "What's your target minimum Android API level for Haven Voice/Display apps?",
    options: [
      { label: 'API 28+ (Android 9)', desc: 'Broad compatibility, LineageOS 21+' },
      { label: 'API 30+ (Android 11)', desc: 'Better audio/privacy features' },
      { label: 'API 33+ (Android 13)', desc: 'Latest features, newer devices', selected: true },
    ],
    answer: 'API 33+ (Android 13)',
    impact: 'Enabled latest Jetpack Compose features and modern audio APIs',
  },
  {
    question: 'Any preference on monorepo tooling for the multi-language setup?',
    options: [
      { label: 'Nx (Recommended)', desc: 'Powerful, good polyglot support' },
      { label: 'Turborepo', desc: 'Simpler, Vercel-backed' },
      { label: 'Just scripts/Make', desc: 'Simple, manual orchestration' },
      { label: 'Pants/Bazel', desc: 'Enterprise-grade' },
    ],
    answer: 'Moonrepo',
    customAnswer: '"i\'m digging moonrepo lately. check out ~/dev/sibyl for my moon setup there"',
    impact: 'Loaded existing conventions, reused proven patterns',
  },
];

/**
 * Phase 3: Clarifying Questions slide
 * Shows the actual AskUserQuestion interaction with real data
 */
export function QuestionsSlide() {
  return (
    <div className="slide-content">
      {/* Header */}
      <motion.div variants={staggerItem} initial="hidden" animate="visible" className="shrink-0 mb-4">
        <div className="mb-3 flex items-center gap-3">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full font-mono font-bold"
            style={{
              backgroundColor: `${theme.colors.coral}20`,
              color: theme.colors.coral,
              boxShadow: `0 0 20px ${theme.colors.coral}40`,
            }}
          >
            3
          </span>
          <span className="font-mono text-sm uppercase tracking-widest text-text-muted">
            Phase Three
          </span>
        </div>
        <h2 className="font-display text-5xl font-bold" style={{ color: theme.colors.coral }}>
          Clarifying Questions
        </h2>
        <p className="text-xl text-text-muted mt-2">
          30 seconds of answers prevented hours of rework
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-8 flex-1 min-h-0 overflow-hidden">
        {/* Left: Conversation Playback */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={springs.smooth}
          className="flex flex-col min-h-0 overflow-hidden"
        >
          <ConversationPlayer
            messages={clarifyingQuestionsConversation}
            autoPlay={true}
            playbackSpeed={1400}
            showControls={true}
            projectPath="~/dev/haven"
            className="flex-1 min-h-0 overflow-hidden"
          />
        </motion.div>

        {/* Right: Questions breakdown */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col min-h-0 overflow-y-auto"
        >
          {/* Questions */}
          <div className="space-y-4 flex-1">
            {questions.map((q) => (
              <motion.div
                key={q.question}
                variants={staggerItem}
                className="rounded-lg border border-grid-line p-5"
                style={{ backgroundColor: `${theme.colors.surface}80` }}
              >
                <h4 className="font-display text-lg font-semibold text-text-primary mb-3">
                  {q.question}
                </h4>

                {/* Options grid */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {q.options.map((opt) => (
                    <div
                      key={opt.label}
                      className={`rounded px-3 py-2 text-sm border ${
                        opt.selected
                          ? 'border-success-green bg-success-green/10'
                          : 'border-grid-line'
                      }`}
                    >
                      <span className={`flex items-center gap-1.5 ${opt.selected ? 'text-success-green font-semibold' : 'text-text-muted'}`}>
                        {opt.selected && <Check width={14} height={14} strokeWidth={3} />}{opt.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Answer */}
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-text-muted">Answer:</span>
                  {q.customAnswer ? (
                    <span className="text-electric-yellow font-mono">{q.customAnswer}</span>
                  ) : (
                    <span className="text-success-green font-semibold">{q.answer}</span>
                  )}
                </div>

                {/* Impact */}
                <div className="mt-2 text-xs text-neon-cyan/80">
                  → {q.impact}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Key insight */}
          <motion.div
            variants={staggerItem}
            className="mt-6 rounded-lg p-4 border-l-4"
            style={{
              borderColor: theme.colors.successGreen,
              backgroundColor: `${theme.colors.successGreen}10`,
            }}
          >
            <p className="text-sm flex items-start gap-2">
              <NavArrowRight width={18} height={18} color={theme.colors.successGreen} strokeWidth={2.5} className="shrink-0 mt-0.5" />
              <span>
                <span className="text-success-green font-bold">Result:</span>{' '}
                <span className="text-text-primary">
                  Both answers informed architectural decisions that would have required major
                  refactoring to change later. The custom Moonrepo answer loaded existing patterns
                  from ~/dev/sibyl.
                </span>
              </span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default QuestionsSlide;
