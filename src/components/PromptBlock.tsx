import { motion } from 'motion/react';
import { fadeInUp, springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

interface PromptAnnotation {
  /** Text to highlight within the prompt */
  text: string;
  /** Callout note explaining this part */
  note: string;
}

interface PromptBlockProps {
  /** The prompt text to display */
  prompt: string;
  /** Optional annotations to highlight and explain parts of the prompt */
  annotations?: PromptAnnotation[];
}

/**
 * Styled block for displaying prompts (user messages to Claude).
 * Features an organic, conversational aesthetic distinct from code blocks.
 */
export function PromptBlock({ prompt, annotations = [] }: PromptBlockProps) {
  // Process prompt to highlight annotated sections
  const processedContent =
    annotations.length > 0 ? renderWithAnnotations(prompt, annotations) : prompt;

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      className="gradient-border relative overflow-hidden rounded-lg"
      style={{ backgroundColor: theme.colors.surface }}
    >
      {/* Decorative corner accent */}
      <div
        className="absolute left-0 top-0 h-12 w-12"
        style={{
          background: `linear-gradient(135deg, ${theme.colors.electricPurple}20, transparent)`,
        }}
      />

      {/* Prompt content */}
      <div className="relative p-6">
        {/* Quotation mark accent */}
        <span
          className="absolute -left-2 -top-4 select-none font-display text-6xl opacity-20"
          style={{ color: theme.colors.electricPurple }}
        >
          "
        </span>

        {/* Main prompt text */}
        <div
          className="relative font-body text-lg leading-relaxed"
          style={{ color: theme.colors.textPrimary }}
        >
          {typeof processedContent === 'string' ? (
            <span className="italic">{processedContent}</span>
          ) : (
            processedContent
          )}
        </div>

        {/* Closing quotation mark */}
        <span
          className="absolute -bottom-8 -right-2 select-none font-display text-6xl opacity-20"
          style={{ color: theme.colors.electricPurple }}
        >
          "
        </span>
      </div>

      {/* Annotations panel */}
      {annotations.length > 0 && (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="border-t px-6 py-4"
          style={{
            borderColor: theme.colors.gridLine,
            backgroundColor: theme.colors.surfaceElevated,
          }}
        >
          <div className="space-y-3">
            {annotations.map((annotation, index) => (
              <motion.div
                key={`${annotation.text}-${index}`}
                variants={staggerItem}
                className="flex items-start gap-3"
              >
                {/* Annotation marker */}
                <span
                  className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold"
                  style={{
                    backgroundColor: `${theme.colors.neonCyan}20`,
                    color: theme.colors.neonCyan,
                  }}
                >
                  {index + 1}
                </span>

                {/* Annotation content */}
                <div className="min-w-0 flex-1">
                  <span
                    className="font-mono text-sm font-medium"
                    style={{ color: theme.colors.neonCyan }}
                  >
                    {annotation.text}
                  </span>
                  <p className="mt-0.5 text-sm" style={{ color: theme.colors.textMuted }}>
                    {annotation.note}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

/**
 * Render prompt text with highlighted annotations
 */
function renderWithAnnotations(prompt: string, annotations: PromptAnnotation[]): React.ReactNode {
  // Sort annotations by position in the text (first occurrence)
  const sortedAnnotations = annotations
    .map(ann => ({
      ...ann,
      index: prompt.indexOf(ann.text),
    }))
    .filter(ann => ann.index !== -1)
    .sort((a, b) => a.index - b.index);

  if (sortedAnnotations.length === 0) {
    return <span className="italic">{prompt}</span>;
  }

  const parts: React.ReactNode[] = [];
  let lastEnd = 0;

  sortedAnnotations.forEach((annotation, i) => {
    // Add text before this annotation
    if (annotation.index > lastEnd) {
      parts.push(
        // Using character position as stable key since annotations are sorted and static
        <span key={`text-at-${lastEnd}`} className="italic">
          {prompt.slice(lastEnd, annotation.index)}
        </span>
      );
    }

    // Add highlighted annotation
    parts.push(
      <motion.span
        key={`annotation-at-${annotation.index}`}
        className="relative inline-block italic"
        initial={{ backgroundColor: 'transparent' }}
        animate={{
          backgroundColor: `${theme.colors.neonCyan}15`,
        }}
        transition={springs.smooth}
        style={{
          borderBottom: `2px solid ${theme.colors.neonCyan}`,
          paddingBottom: '2px',
        }}
      >
        {annotation.text}
        <sup
          className="ml-0.5 font-mono text-xs font-bold not-italic"
          style={{ color: theme.colors.neonCyan }}
        >
          {i + 1}
        </sup>
      </motion.span>
    );

    lastEnd = annotation.index + annotation.text.length;
  });

  // Add remaining text
  if (lastEnd < prompt.length) {
    parts.push(
      <span key="text-final" className="italic">
        {prompt.slice(lastEnd)}
      </span>
    );
  }

  return <>{parts}</>;
}
