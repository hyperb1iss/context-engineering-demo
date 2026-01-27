import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { typing } from '@/lib/animations';

interface TypingTextProps {
  text: string;
  onComplete?: () => void;
  speed?: number; // multiplier (1 = normal, 2 = 2x speed)
  delay?: number; // ms before starting
  showCursor?: boolean;
  cursorColor?: string;
  className?: string;
  as?: 'span' | 'div' | 'p';
}

/**
 * Realistic typing animation with variable speed and cursor.
 * Mimics natural typing with slight pauses after punctuation.
 */
export function TypingText({
  text,
  onComplete,
  speed = 1,
  delay = 0,
  showCursor = true,
  cursorColor = 'var(--color-neon-cyan)',
  className = '',
  as: Tag = 'span',
}: TypingTextProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const getCharDelay = useCallback(
    (char: string, prevChar: string): number => {
      const baseDelay = (typing.charDelay * 1000) / speed;

      // Natural pauses after punctuation
      if (['.', '!', '?'].includes(prevChar)) return baseDelay * 6;
      if ([',', ';', ':'].includes(prevChar)) return baseDelay * 3;
      if (prevChar === ' ' && char !== ' ') return baseDelay * 1.2;

      // Slight variation for realism
      return baseDelay * (0.8 + Math.random() * 0.4);
    },
    [speed]
  );

  useEffect(() => {
    if (!text) return;

    let timeoutId: NodeJS.Timeout;
    let charIndex = 0;

    const startTyping = () => {
      setIsTyping(true);

      const typeNextChar = () => {
        if (charIndex < text.length) {
          const prevChar = charIndex > 0 ? (text[charIndex - 1] ?? '') : '';
          const currentChar = text[charIndex] ?? '';

          setDisplayedText(text.slice(0, charIndex + 1));
          charIndex++;

          const charDelay = getCharDelay(currentChar, prevChar);
          timeoutId = setTimeout(typeNextChar, charDelay);
        } else {
          setIsTyping(false);
          setIsComplete(true);
          onComplete?.();
        }
      };

      typeNextChar();
    };

    // Initial delay before typing starts
    timeoutId = setTimeout(startTyping, delay);

    return () => clearTimeout(timeoutId);
  }, [text, delay, getCharDelay, onComplete]);

  return (
    <Tag className={className}>
      {displayedText}
      <AnimatePresence>
        {showCursor && !isComplete && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="inline-block w-[0.55em] h-[1.1em] ml-[1px] align-middle"
            style={{
              backgroundColor: cursorColor,
              animation: isTyping ? 'none' : 'blink 0.8s ease-in-out infinite',
            }}
          />
        )}
      </AnimatePresence>
    </Tag>
  );
}

interface TypingSequenceProps {
  lines: Array<{
    text: string;
    delay?: number;
    className?: string;
  }>;
  onLineComplete?: (index: number) => void;
  onAllComplete?: () => void;
  speed?: number;
  showCursor?: boolean;
  cursorColor?: string;
}

/**
 * Types multiple lines in sequence, like CLI commands.
 */
export function TypingSequence({
  lines,
  onLineComplete,
  onAllComplete,
  speed = 1,
  showCursor = true,
  cursorColor,
}: TypingSequenceProps) {
  const [currentLine, setCurrentLine] = useState(0);
  const [completedLines, setCompletedLines] = useState<string[]>([]);

  const handleLineComplete = useCallback(() => {
    onLineComplete?.(currentLine);
    const currentLineData = lines[currentLine];
    if (!currentLineData) return;

    if (currentLine < lines.length - 1) {
      setCompletedLines(prev => [...prev, currentLineData.text]);
      setCurrentLine(prev => prev + 1);
    } else {
      setCompletedLines(prev => [...prev, currentLineData.text]);
      onAllComplete?.();
    }
  }, [currentLine, lines, onLineComplete, onAllComplete]);

  return (
    <div className="space-y-1">
      {/* Already typed lines */}
      {completedLines.map((line, i) => (
        <div key={i} className={lines[i]?.className}>
          {line}
        </div>
      ))}

      {/* Currently typing line */}
      {currentLine < lines.length &&
        completedLines.length === currentLine &&
        lines[currentLine] && (
          <TypingText
            text={lines[currentLine].text}
            delay={lines[currentLine].delay ?? 200}
            speed={speed}
            showCursor={showCursor}
            cursorColor={cursorColor}
            className={lines[currentLine].className}
            onComplete={handleLineComplete}
          />
        )}
    </div>
  );
}
