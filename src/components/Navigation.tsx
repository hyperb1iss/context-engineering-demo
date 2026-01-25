import { motion } from 'motion/react';
import { springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

interface NavigationProps {
  currentSlide: number;
  totalSlides: number;
  onGoTo: (index: number) => void;
}

/**
 * Bottom navigation with progress dots and keyboard hints.
 * Subtle, doesn't distract from slide content.
 */
export function Navigation({ currentSlide, totalSlides, onGoTo }: NavigationProps) {
  return (
    <nav
      className="fixed bottom-8 left-0 right-0 flex items-center justify-center gap-8"
      style={{ zIndex: theme.layers.navigation }}
    >
      {/* Progress dots */}
      <div className="flex items-center gap-2">
        {Array.from({ length: totalSlides }, (_, i) => (
          <motion.button
            key={i}
            type="button"
            onClick={() => onGoTo(i)}
            className={`nav-dot ${i === currentSlide ? 'active' : ''}`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            transition={springs.snappy}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === currentSlide ? 'step' : undefined}
          />
        ))}
      </div>

      {/* Keyboard hints */}
      <div
        className="absolute right-8 flex items-center gap-1 font-mono text-xs"
        style={{ color: theme.colors.textMuted }}
      >
        <kbd className="rounded px-1.5 py-0.5" style={{ backgroundColor: theme.colors.surface }}>
          ←
        </kbd>
        <kbd className="rounded px-1.5 py-0.5" style={{ backgroundColor: theme.colors.surface }}>
          →
        </kbd>
        <kbd className="rounded px-1.5 py-0.5" style={{ backgroundColor: theme.colors.surface }}>
          Space
        </kbd>
      </div>
    </nav>
  );
}
