import { AnimatePresence, motion } from 'motion/react';
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ConversationMessage } from '@/data/conversations/index';
import { springs } from '@/lib/animations';
import { TypingText } from './TypingText';

// Claude's thinking sparkle animation - cycles through characters like the real CLI
const SPARKLE_FRAMES = ['✱', '✴', '✳', '✲', '✱', '✴', '✳', '✲'];

function ClaudeSparkle({ className = '' }: { className?: string }) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame(f => (f + 1) % SPARKLE_FRAMES.length);
    }, 200);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.span
      className={`inline-block ${className}`}
      animate={{
        rotate: 360,
        scale: [1, 1.15, 1],
      }}
      transition={{
        rotate: {
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: 'linear',
        },
        scale: {
          duration: 0.8,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: 'reverse',
          ease: 'easeInOut',
        },
      }}
    >
      {SPARKLE_FRAMES[frame]}
    </motion.span>
  );
}

const thinkingMessages = [
  'Clauding...',
  'Flibbertigibbeting...',
  'Hyperspacing...',
  'Tokenizing...',
  'Vibing...',
  'Manifesting...',
  'Brewing...',
  'Pondering...',
  'Communing...',
  'Shuffling...',
  'Channeling...',
  'Aligning...',
  'Defragmenting...',
  'Percolating...',
  'Ruminating...',
  'Cogitating...',
  'Synthesizing...',
  'Hallucinating...',
  'Confabulating...',
  'Cooking...',
];

export interface ConversationPlayerHandle {
  start: () => void;
  isStarted: () => boolean;
  isComplete: () => boolean;
}

interface ConversationPlayerProps {
  messages: ConversationMessage[];
  autoPlay?: boolean;
  playbackSpeed?: number; // ms per message
  showControls?: boolean;
  projectPath?: string;
  branch?: string;
  model?: string;
  className?: string;
  onMessageChange?: (index: number) => void;
  onStarted?: () => void;
  onComplete?: () => void;
}

export const ConversationPlayer = forwardRef<ConversationPlayerHandle, ConversationPlayerProps>(
  function ConversationPlayer(
    {
      messages,
      autoPlay = false,
      playbackSpeed = 1500,
      showControls = true,
      projectPath = '~/dev/haven',
      branch = 'main',
      model = 'Opus 4.5',
      className = '',
      onMessageChange,
      onStarted,
      onComplete,
    },
    ref
  ) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(autoPlay);
    const [tokens, setTokens] = useState(2100);
    const [typedMessages, setTypedMessages] = useState<Set<number>>(new Set());
    const [isTyping, setIsTyping] = useState(false);
    const [hasStarted, setHasStarted] = useState(autoPlay);
    const [thinkingMessage, setThinkingMessage] = useState(
      () => thinkingMessages[Math.floor(Math.random() * thinkingMessages.length)]
    );
    const contentRef = useRef<HTMLDivElement>(null);

    const toolUseById = useMemo(() => {
      const map = new Map<string, ConversationMessage>();
      for (const msg of messages) {
        if (msg.type === 'tool_use' && msg.id) {
          map.set(msg.id, msg);
        }
      }
      return map;
    }, [messages]);

    // Expose imperative handle for parent control
    useImperativeHandle(ref, () => ({
      start: () => {
        if (!hasStarted) {
          setHasStarted(true);
          setIsPlaying(true);
          onStarted?.();
        }
      },
      isStarted: () => hasStarted,
      isComplete: () => currentIndex >= messages.length - 1 && !isTyping,
    }));

    // Notify when complete
    useEffect(() => {
      if (currentIndex >= messages.length - 1 && !isTyping && hasStarted) {
        onComplete?.();
      }
    }, [currentIndex, messages.length, isTyping, hasStarted, onComplete]);

    const visibleMessages = messages.slice(0, currentIndex + 1);

    // Scroll to bottom helper
    const scrollToBottom = useCallback(() => {
      if (!contentRef.current) return;
      contentRef.current.scrollTo({
        top: contentRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }, []);

    // Auto-scroll to bottom when messages change
    useEffect(() => {
      if (visibleMessages.length === 0) return;
      scrollToBottom();
    }, [visibleMessages.length, scrollToBottom]);

    // Mark message as typed when typing completes
    const handleTypingComplete = useCallback(
      (index: number) => {
        setTypedMessages(prev => new Set(prev).add(index));
        setIsTyping(false);
        scrollToBottom();
      },
      [scrollToBottom]
    );

    // Check if current message needs typing animation
    const currentMsg = messages[currentIndex];
    const needsTyping = currentMsg?.type === 'assistant' && !typedMessages.has(currentIndex);

    // Start typing when a new assistant message appears
    useEffect(() => {
      if (needsTyping) {
        setIsTyping(true);
      }
    }, [needsTyping]);

    // Also scroll periodically during typing to keep up with content
    useEffect(() => {
      if (!isTyping) return;
      const scrollInterval = setInterval(scrollToBottom, 200);
      return () => clearInterval(scrollInterval);
    }, [isTyping, scrollToBottom]);

    // Pick a new thinking message after each user message
    useEffect(() => {
      const currentMessage = messages[currentIndex];
      if (currentMessage?.type === 'user') {
        setThinkingMessage(thinkingMessages[Math.floor(Math.random() * thinkingMessages.length)]);
      }
    }, [currentIndex, messages]);

    // Auto-play functionality with delay after user input
    useEffect(() => {
      if (!isPlaying || currentIndex >= messages.length - 1) return;
      if (isTyping) return; // Wait for typing to finish

      const currentMessage = messages[currentIndex];
      // Add extra delay after user messages for natural pacing
      const delayAfterUser = currentMessage?.type === 'user' ? 280 : 0;

      const timer = setTimeout(() => {
        setCurrentIndex(prev => Math.min(prev + 1, messages.length - 1));
        setTokens(prev => prev + Math.floor(Math.random() * 500) + 100);
      }, playbackSpeed + delayAfterUser);

      return () => clearTimeout(timer);
    }, [isPlaying, currentIndex, messages.length, playbackSpeed, isTyping, messages]);

    useEffect(() => {
      onMessageChange?.(currentIndex);
    }, [currentIndex, onMessageChange]);

    const handlePrev = useCallback(() => {
      setCurrentIndex(prev => Math.max(prev - 1, 0));
      setIsPlaying(false);
    }, []);

    const handleNext = useCallback(() => {
      setCurrentIndex(prev => Math.min(prev + 1, messages.length - 1));
      setIsPlaying(false);
    }, [messages.length]);

    const handlePlayPause = useCallback(() => {
      if (!hasStarted) {
        setHasStarted(true);
        onStarted?.();
      }
      setIsPlaying(prev => !prev);
    }, [hasStarted, onStarted]);

    const handleReset = useCallback(() => {
      setCurrentIndex(0);
      setTokens(2100);
      setIsPlaying(false);
      setTypedMessages(new Set());
      setIsTyping(false);
      setHasStarted(false);
    }, []);

    const currentTime = new Date()
      .toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
      .toLowerCase();

    const formatTokens = (t: number) => {
      if (t >= 1000) return `${(t / 1000).toFixed(1)}K`;
      return t.toString();
    };

    const getTaskLaunchMeta = (content: string, toolUseId?: string) => {
      if (!content.includes('Async agent launched successfully.')) return null;
      const outputMatch = content.match(/output_file:\\s*(\\S+)/i);
      const outputFile = outputMatch?.[1]?.trim();
      const toolUse = toolUseId ? toolUseById.get(toolUseId) : undefined;
      const description =
        toolUse?.type === 'tool_use' && toolUse.name === 'Task'
          ? String((toolUse.params as Record<string, unknown>).description ?? '')
          : '';
      return {
        description: description || undefined,
        outputFile,
      };
    };

    return (
      <div className={`flex flex-col ${className}`} style={{ height: '100%' }}>
        {/* Claude Code Window */}
        <motion.div
          className="rounded-lg overflow-hidden border border-grid-line shadow-2xl flex-1 flex flex-col crt-flicker"
          style={{ backgroundColor: '#1e1e24', minHeight: 0 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Window chrome */}
          <div className="flex items-center justify-between px-5 py-3 bg-[#161619] border-b border-grid-line shrink-0">
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                <div className="w-4 h-4 rounded-full bg-[#ff5f57]" />
                <div className="w-4 h-4 rounded-full bg-[#febc2e]" />
                <div className="w-4 h-4 rounded-full bg-[#28c840]" />
              </div>
              <span className="text-text-muted text-sm">✱ Claude Code</span>
            </div>
            <div className="flex items-center gap-4 text-text-muted text-sm">
              <span className="text-neon-cyan">
                {currentIndex + 1}/{messages.length}
              </span>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex bg-[#161619] border-b border-grid-line text-sm shrink-0">
            {['✱ Update README', '~dev/haven', '✱ Claude Code ×', '~dev/conventions'].map(tab => (
              <div
                key={tab}
                className={`px-4 py-2 border-r border-grid-line ${
                  tab.includes('Claude Code') ? 'bg-[#1e1e24] text-text-primary' : 'text-text-muted'
                }`}
              >
                {tab}
              </div>
            ))}
          </div>

          {/* Content area */}
          <div
            ref={contentRef}
            className="p-6 font-mono text-base lg:text-lg flex-1 overflow-y-auto"
            style={{ minHeight: 0 }}
          >
            <AnimatePresence mode="popLayout">
              {visibleMessages.map((msg, i) => (
                <motion.div
                  key={`${i}-${msg.type}`}
                  initial={
                    msg.type === 'tool_use'
                      ? { opacity: 0, scale: 0.9, x: -10 }
                      : { opacity: 0, y: 10 }
                  }
                  animate={
                    msg.type === 'tool_use' ? { opacity: 1, scale: 1, x: 0 } : { opacity: 1, y: 0 }
                  }
                  exit={{ opacity: 0 }}
                  transition={msg.type === 'tool_use' ? springs.bouncy : springs.snappy}
                  className="mb-4"
                >
                  {msg.type === 'user' && (
                    <div className="-mx-4 px-4 py-3 rounded-lg bg-[#2a2a32] border-l-2 border-neon-cyan">
                      <div className="flex gap-3">
                        <span className="text-neon-cyan font-bold shrink-0">❯</span>
                        <span className="text-text-primary whitespace-pre-wrap">{msg.content}</span>
                      </div>
                    </div>
                  )}

                  {msg.type === 'assistant' && (
                    <div className="flex gap-3">
                      <span
                        className={`w-2 h-2 mt-1.5 rounded-full shrink-0 ${
                          i === currentIndex && !typedMessages.has(i)
                            ? 'bg-electric-yellow status-pulse'
                            : 'bg-success-green'
                        }`}
                      />
                      <span className="text-text-primary whitespace-pre-wrap">
                        {i === currentIndex && !typedMessages.has(i) ? (
                          <TypingText
                            text={msg.content}
                            speed={3.8}
                            delay={200}
                            showCursor={true}
                            cursorColor="var(--color-neon-cyan)"
                            onComplete={() => handleTypingComplete(i)}
                          />
                        ) : (
                          msg.content
                        )}
                      </span>
                    </div>
                  )}

                  {msg.type === 'tool_use' && (
                    <div className="flex gap-3 tool-flash">
                      <span className="w-2 h-2 mt-1.5 rounded-full shrink-0 bg-electric-yellow status-pulse" />
                      <div>
                        <span className="text-electric-yellow">{msg.name}</span>
                        <span className="text-text-muted">(</span>
                        <span className="text-coral text-xs">
                          {typeof msg.params === 'object'
                            ? Object.entries(msg.params)
                                .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
                                .join(', ')
                            : msg.params}
                        </span>
                        <span className="text-text-muted">)</span>
                      </div>
                    </div>
                  )}

                  {msg.type === 'tool_result' &&
                    (() => {
                      const taskMeta = getTaskLaunchMeta(msg.content, msg.toolUseId);
                      if (taskMeta) {
                        return (
                          <div className="flex gap-3 ml-5">
                            <span className="text-text-muted">└</span>
                            <div className="text-text-muted">
                              <div className="flex items-center gap-2">
                                <span className="text-electric-purple">Agent launched</span>
                                {taskMeta.description && (
                                  <span className="text-text-primary">{taskMeta.description}</span>
                                )}
                                <span className="text-xs text-text-muted">background</span>
                              </div>
                              {taskMeta.outputFile && (
                                <div className="text-xs text-text-muted mt-1 ml-2 border-l border-grid-line pl-2">
                                  output: {taskMeta.outputFile}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      }
                      return (
                        <div className="flex gap-3 ml-5">
                          <span className="text-text-muted">└</span>
                          <span className={msg.isError ? 'text-error-red' : 'text-text-muted'}>
                            {msg.content.slice(0, 200)}
                            {msg.content.length > 200 ? '...' : ''}
                          </span>
                        </div>
                      );
                    })()}

                  {msg.type === 'agent_spawn' && (
                    <div className="flex gap-3">
                      <span className="w-2 h-2 mt-1.5 rounded-full shrink-0 bg-electric-purple" />
                      <div>
                        <span className="text-electric-purple">Task</span>
                        <span className="text-text-muted">(</span>
                        <span className="text-coral">{msg.description}</span>
                        <span className="text-text-muted">)</span>
                        <div className="text-xs text-text-muted mt-1 ml-2 border-l border-grid-line pl-2">
                          {msg.prompt.slice(0, 140)}
                          {msg.prompt.length > 140 ? '...' : ''}
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing indicator when waiting for next message (not while typing current) */}
            {isPlaying && currentIndex < messages.length - 1 && !isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3 items-center"
              >
                <ClaudeSparkle className="text-[#f97316] text-lg" />
                <span className="text-sm text-text-muted">{thinkingMessage}</span>
              </motion.div>
            )}
          </div>

          {/* Status bar */}
          <div
            className="flex items-center justify-between px-5 py-2.5 text-sm font-medium shrink-0"
            style={{
              background: 'linear-gradient(90deg, #9333ea 0%, #c026d3 50%, #db2777 100%)',
            }}
          >
            <div className="flex items-center gap-5">
              <span className="text-white/90">…{projectPath.split('/').slice(-2).join('/')}</span>
              <span className="text-white/90">❯ {branch}</span>
            </div>
            <div className="flex items-center gap-5 text-white/80">
              <span>◉ {model}</span>
              <span>⚡ {formatTokens(tokens)}</span>
              <span>◷ {currentTime}</span>
            </div>
          </div>
        </motion.div>

        {/* Playback Controls */}
        {showControls && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center gap-5 mt-5 shrink-0"
          >
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 rounded bg-surface-elevated text-text-muted hover:text-text-primary transition-colors text-base font-mono"
            >
              ⟲ Reset
            </button>
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="px-4 py-2 rounded bg-surface-elevated text-text-muted hover:text-text-primary disabled:opacity-30 transition-colors text-base font-mono"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={handlePlayPause}
              className={`px-5 py-2 rounded font-mono text-base transition-colors ${
                isPlaying
                  ? 'bg-electric-yellow text-terminal-black'
                  : 'bg-neon-cyan text-terminal-black'
              }`}
            >
              {isPlaying ? '⏸ Pause' : '▶ Play'}
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={currentIndex === messages.length - 1}
              className="px-4 py-2 rounded bg-surface-elevated text-text-muted hover:text-text-primary disabled:opacity-30 transition-colors text-base font-mono"
            >
              Next →
            </button>
            <div className="text-sm text-text-muted font-mono ml-4">
              {currentIndex + 1} / {messages.length}
            </div>
          </motion.div>
        )}
      </div>
    );
  }
);
