import { useCallback, useEffect } from 'react';
import { useSlideWidgetContext } from '@/contexts/SlideWidgetContext';

interface UseKeyboardShortcutsOptions {
  onNext: () => void;
  onPrev: () => void;
  onGoTo: (index: number) => void;
  onToggleFullscreen?: () => void;
  onExitFullscreen?: () => void;
  totalSlides: number;
  enabled?: boolean;
}

export function useKeyboardShortcuts({
  onNext,
  onPrev,
  onGoTo,
  onToggleFullscreen,
  onExitFullscreen,
  totalSlides,
  enabled = true,
}: UseKeyboardShortcutsOptions): void {
  const widgetContext = useSlideWidgetContext();

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      // Ignore if user is typing in an input
      const target = event.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return;
      }

      switch (event.key) {
        case 'ArrowRight':
        case ' ':
        case 'PageDown':
          event.preventDefault();
          // For space, try to start a widget first
          if (event.key === ' ' && widgetContext?.startNextWidget()) {
            // Widget was started, don't advance slide
            return;
          }
          onNext();
          break;

        case 'ArrowLeft':
        case 'PageUp':
          event.preventDefault();
          onPrev();
          break;

        case 'Home':
          event.preventDefault();
          onGoTo(0);
          break;

        case 'End':
          event.preventDefault();
          onGoTo(totalSlides - 1);
          break;

        case 'f':
        case 'F':
          event.preventDefault();
          onToggleFullscreen?.();
          break;

        case 'Escape':
          onExitFullscreen?.();
          break;

        default:
          // Handle number keys 0-9 for direct slide navigation
          if (/^[0-9]$/.test(event.key)) {
            event.preventDefault();
            const slideIndex = parseInt(event.key, 10);
            if (slideIndex < totalSlides) {
              onGoTo(slideIndex);
            }
          }
          break;
      }
    },
    [onNext, onPrev, onGoTo, onToggleFullscreen, onExitFullscreen, totalSlides, widgetContext]
  );

  useEffect(() => {
    if (!enabled) return;

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [enabled, handleKeyDown]);
}
