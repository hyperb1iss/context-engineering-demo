import { motion } from 'motion/react';
import { Check, NavArrowRight } from 'iconoir-react';
import { ConversationPlayer } from '@/components/ConversationPlayer';
import { SplitPanel } from '@/components/SplitPanel';
import { PhaseHeader } from '@/components/PhaseHeader';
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
    <div className="slide-content pb-16">
      {/* Header */}
      <motion.div variants={staggerItem} initial="hidden" animate="visible" className="shrink-0 mb-4">
        <PhaseHeader
          phase={3}
          title="Clarifying Questions"
          subtitle="30 seconds of answers prevented hours of rework"
          color={theme.colors.coral}
        />
      </motion.div>

      <SplitPanel
        ratio="0.95fr 1.05fr"
        className="flex-1 min-h-0 overflow-hidden h-full"
        left={(
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={springs.smooth}
            className="flex h-full min-h-0 flex-col"
          >
            <ConversationPlayer
              messages={clarifyingQuestionsConversation}
              autoPlay={true}
              playbackSpeed={1400}
              showControls={true}
              projectPath="~/dev/haven"
              className="flex-1 min-h-0 overflow-hidden"
            />

            <div className="mt-4 space-y-4">
              {/* Metrics */}
              <motion.div
                variants={staggerItem}
                className="grid grid-cols-3 gap-3"
              >
                {[
                  { label: 'Questions asked', value: '2' },
                  { label: 'Rework avoided', value: 'Major refactors' },
                  { label: 'Decisions locked', value: 'Architecture + tooling' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-grid-line p-4"
                    style={{ backgroundColor: `${theme.colors.surface}90` }}
                  >
                    <p className="font-mono text-xs uppercase tracking-widest text-text-muted">{item.label}</p>
                    <p className="font-display text-xl text-text-primary mt-1">{item.value}</p>
                  </div>
                ))}
              </motion.div>

              {/* Key insight */}
              <motion.div
                variants={staggerItem}
                className="rounded-2xl p-5 border-l-4 shadow-[0_0_30px_rgba(34,197,94,0.18)]"
                style={{
                  borderColor: theme.colors.successGreen,
                  backgroundColor: `${theme.colors.successGreen}10`,
                }}
              >
                <p className="text-base flex items-start gap-2">
                  <NavArrowRight width={20} height={20} color={theme.colors.successGreen} strokeWidth={2.5} className="shrink-0 mt-0.5" />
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
            </div>
          </motion.div>
        )}
        right={(
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="relative flex flex-col min-h-0 pb-2"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[32px] opacity-70 blur-3xl"
              style={{
                background: `radial-gradient(55% 60% at 15% 10%, ${theme.colors.neonCyan}26, transparent 60%),
                  radial-gradient(50% 50% at 90% 90%, ${theme.colors.coral}1f, transparent 55%)`,
              }}
            />

            {/* Questions */}
            <div className="space-y-3 flex-1">
              {questions.map((q) => (
                <motion.div
                  key={q.question}
                  variants={staggerItem}
                  className="rounded-2xl border border-grid-line p-5 shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
                  style={{ backgroundColor: `${theme.colors.surface}85` }}
                >
                  <h4 className="font-display text-2xl font-semibold text-text-primary mb-4">
                    {q.question}
                  </h4>

                  {/* Options grid */}
                  <div className="grid grid-cols-2 gap-2.5 mb-4">
                    {q.options.map((opt) => (
                      <div
                        key={opt.label}
                        className={`rounded-lg px-4 py-3 text-base border ${
                          opt.selected
                            ? 'border-success-green bg-success-green/15 shadow-[0_0_25px_rgba(34,197,94,0.35)]'
                            : 'border-grid-line'
                        }`}
                      >
                        <div className="flex flex-col gap-1">
                          <span className={`flex items-center gap-2 ${opt.selected ? 'text-success-green font-semibold' : 'text-text-primary'}`}>
                            {opt.selected && <Check width={16} height={16} strokeWidth={3} />}{opt.label}
                          </span>
                          <span className="text-sm text-text-muted">{opt.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Answer */}
                  <div className="flex items-start gap-2 text-base">
                    <span className="text-text-muted">Answer:</span>
                    {q.customAnswer ? (
                      <span className="text-electric-yellow font-mono">{q.customAnswer}</span>
                    ) : (
                      <span className="text-success-green font-semibold">{q.answer}</span>
                    )}
                  </div>

                  {/* Impact */}
                  <div className="mt-2 text-sm text-neon-cyan/80">
                    → {q.impact}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      />
    </div>
  );
}

export default QuestionsSlide;
