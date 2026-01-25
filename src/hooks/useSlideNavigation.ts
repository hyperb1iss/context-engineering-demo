import { useCallback, useState } from 'react';

interface SlideNavigationState {
  currentSlide: number;
  direction: number;
}

interface SlideNavigationActions {
  goToSlide: (index: number) => void;
  nextSlide: () => void;
  prevSlide: () => void;
}

interface UseSlideNavigationOptions {
  totalSlides: number;
  initialSlide?: number;
}

type UseSlideNavigationReturn = SlideNavigationState & SlideNavigationActions;

export function useSlideNavigation({
  totalSlides,
  initialSlide = 0,
}: UseSlideNavigationOptions): UseSlideNavigationReturn {
  const [currentSlide, setCurrentSlide] = useState(initialSlide);
  const [direction, setDirection] = useState(0);

  const goToSlide = useCallback(
    (index: number) => {
      const clampedIndex = Math.max(0, Math.min(index, totalSlides - 1));
      setDirection(clampedIndex > currentSlide ? 1 : -1);
      setCurrentSlide(clampedIndex);
    },
    [currentSlide, totalSlides]
  );

  const nextSlide = useCallback(() => {
    if (currentSlide < totalSlides - 1) {
      setDirection(1);
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide, totalSlides]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  return {
    currentSlide,
    direction,
    goToSlide,
    nextSlide,
    prevSlide,
  };
}
