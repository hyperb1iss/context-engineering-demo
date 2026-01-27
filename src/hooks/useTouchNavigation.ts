import { useCallback, useEffect, useRef } from 'react';

interface UseTouchNavigationOptions {
  onNext: () => void;
  onPrev: () => void;
  /** Called on center tap - return true if handled (e.g., widget started) */
  onTapCenter?: () => boolean;
  /** Minimum swipe distance in pixels to trigger navigation */
  swipeThreshold?: number;
  /** Enable tap zones for navigation */
  enableTapZones?: boolean;
  /** Edge tap zone width as percentage of screen (0-0.5) */
  edgeTapZone?: number;
  enabled?: boolean;
}

export function useTouchNavigation({
  onNext,
  onPrev,
  onTapCenter,
  swipeThreshold = 50,
  enableTapZones = true,
  edgeTapZone = 0.2,
  enabled = true,
}: UseTouchNavigationOptions): void {
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchStartTime = useRef<number>(0);

  const handleTouchStart = useCallback((event: TouchEvent) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
    touchStartTime.current = Date.now();
  }, []);

  const handleTouchEnd = useCallback(
    (event: TouchEvent) => {
      if (touchStartX.current === null || touchStartY.current === null) return;

      const touch = event.changedTouches[0];
      if (!touch) return;
      const deltaX = touch.clientX - touchStartX.current;
      const deltaY = touch.clientY - touchStartY.current;
      const deltaTime = Date.now() - touchStartTime.current;

      // Reset
      const startX = touchStartX.current;
      touchStartX.current = null;
      touchStartY.current = null;

      // Check if it's a horizontal swipe (more horizontal than vertical movement)
      const isHorizontalSwipe = Math.abs(deltaX) > Math.abs(deltaY);

      if (isHorizontalSwipe && Math.abs(deltaX) > swipeThreshold) {
        // Swipe detected
        if (deltaX < 0) {
          // Swipe left = next slide
          onNext();
        } else {
          // Swipe right = previous slide
          onPrev();
        }
        return;
      }

      // Check for tap (quick tap, minimal movement)
      if (enableTapZones && deltaTime < 300 && Math.abs(deltaX) < 10 && Math.abs(deltaY) < 10) {
        const screenWidth = window.innerWidth;
        const tapZoneWidth = screenWidth * edgeTapZone;

        if (startX < tapZoneWidth) {
          // Tap on left edge = previous slide
          onPrev();
        } else if (startX > screenWidth - tapZoneWidth) {
          // Tap on right edge = next slide
          onNext();
        } else {
          // Center tap = try to start widget, then advance
          if (onTapCenter) {
            const handled = onTapCenter();
            if (!handled) {
              onNext();
            }
          } else {
            onNext();
          }
        }
      }
    },
    [onNext, onPrev, onTapCenter, swipeThreshold, enableTapZones, edgeTapZone]
  );

  useEffect(() => {
    if (!enabled) return;

    // Use passive: false to allow preventDefault if needed in future
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [enabled, handleTouchStart, handleTouchEnd]);
}
