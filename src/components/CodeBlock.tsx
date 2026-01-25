import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { fadeInUp, springs } from '@/lib/animations';
import { type BundledLanguage, highlightCode } from '@/lib/shiki';
import { theme } from '@/lib/theme';

interface CodeBlockProps {
  /** The code to highlight */
  code: string;
  /** Language for syntax highlighting */
  language?: BundledLanguage;
  /** Line numbers to highlight (1-indexed) */
  highlightLines?: number[];
  /** Show line numbers in the gutter */
  showLineNumbers?: boolean;
  /** Filename to display in header */
  title?: string;
}

/**
 * Syntax-highlighted code block with CRT terminal aesthetics.
 * Uses Shiki for accurate syntax highlighting with the SilkCircuit theme.
 */
export function CodeBlock({
  code,
  language = 'typescript',
  highlightLines = [],
  showLineNumbers = true,
  title,
}: CodeBlockProps) {
  const [highlightedHtml, setHighlightedHtml] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function highlight() {
      setIsLoading(true);
      try {
        const html = await highlightCode(code.trim(), language);
        if (!cancelled) {
          setHighlightedHtml(html);
        }
      } catch (error) {
        console.error('Failed to highlight code:', error);
        if (!cancelled) {
          // Fallback to plain text
          setHighlightedHtml(`<pre class="shiki"><code>${escapeHtml(code.trim())}</code></pre>`);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    highlight();

    return () => {
      cancelled = true;
    };
  }, [code, language]);

  // Process the HTML to add line numbers and highlighting
  const processedHtml = highlightedHtml
    ? processCodeHtml(highlightedHtml, highlightLines, showLineNumbers)
    : null;

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      className="overflow-hidden rounded-lg crt-glow"
      style={{ backgroundColor: theme.colors.terminalBlack }}
    >
      {/* Optional title bar */}
      {title && (
        <div
          className="flex items-center gap-3 border-b px-4 py-2"
          style={{
            borderColor: theme.colors.gridLine,
            backgroundColor: theme.colors.surface,
          }}
        >
          {/* Traffic light dots */}
          <div className="flex gap-1.5">
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: theme.colors.errorRed }}
            />
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: theme.colors.electricYellow }}
            />
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: theme.colors.successGreen }}
            />
          </div>
          {/* Filename */}
          <span className="font-mono text-sm" style={{ color: theme.colors.textMuted }}>
            {title}
          </span>
        </div>
      )}

      {/* Code content */}
      <div className="relative overflow-x-auto">
        {isLoading ? (
          <CodeSkeleton lineCount={code.trim().split('\n').length} />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={springs.smooth}
            className="code-block-content"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: Shiki output is trusted
            dangerouslySetInnerHTML={{ __html: processedHtml ?? '' }}
          />
        )}
      </div>
    </motion.div>
  );
}

/**
 * Loading skeleton matching the code block style
 */
function CodeSkeleton({ lineCount }: { lineCount: number }) {
  return (
    <div className="p-6 font-mono text-sm">
      {Array.from({ length: Math.min(lineCount, 10) }, (_, i) => (
        <motion.div
          key={`skeleton-${i}`}
          className="mb-1.5 h-4 rounded"
          style={{
            backgroundColor: theme.colors.surface,
            width: `${40 + Math.random() * 50}%`,
          }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{
            duration: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.1,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Process Shiki HTML output to add line numbers and line highlighting
 */
function processCodeHtml(html: string, highlightLines: number[], showLineNumbers: boolean): string {
  // Extract the code content from Shiki's output
  const codeMatch = html.match(/<code[^>]*>([\s\S]*?)<\/code>/);
  if (!codeMatch) return html;

  const codeContent = codeMatch[1];
  if (!codeContent) return html;

  // Split into lines, handling Shiki's line structure
  const lines = codeContent.split('\n');

  // Build processed lines with line numbers and highlighting
  const processedLines = lines.map((line, index) => {
    const lineNum = index + 1;
    const isHighlighted = highlightLines.includes(lineNum);
    const highlightClass = isHighlighted ? ' highlighted' : '';

    const lineNumber = showLineNumbers ? `<span class="line-number">${lineNum}</span>` : '';

    return `<span class="line${highlightClass}">${lineNumber}<span class="line-content">${line}</span></span>`;
  });

  // Reconstruct the HTML
  return html.replace(/<code[^>]*>[\s\S]*?<\/code>/, `<code>${processedLines.join('\n')}</code>`);
}

/**
 * Escape HTML entities for safe rendering
 */
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
