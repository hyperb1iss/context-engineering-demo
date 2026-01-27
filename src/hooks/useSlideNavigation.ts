import { useCallback, useEffect, useState } from 'react';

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

// Get initial slide from URL hash (e.g., #8 for slide 8)
function getSlideFromHash(totalSlides: number): number {
  const hash = window.location.hash.slice(1);
  const slideNum = parseInt(hash, 10);
  if (!Number.isNaN(slideNum) && slideNum >= 1 && slideNum <= totalSlides) {
    return slideNum - 1; // Convert to 0-indexed
  }
  return 0;
}

export function useSlideNavigation({
  totalSlides,
  initialSlide,
}: UseSlideNavigationOptions): UseSlideNavigationReturn {
  const [currentSlide, setCurrentSlide] = useState(
    () => initialSlide ?? getSlideFromHash(totalSlides)
  );
  const [direction, setDirection] = useState(0);

  // Update URL hash when slide changes
  useEffect(() => {
    window.location.hash = String(currentSlide + 1); // 1-indexed for URL
  }, [currentSlide]);

  // Listen for hash changes (browser back/forward)
  useEffect(() => {
    const handleHashChange = () => {
      const newSlide = getSlideFromHash(totalSlides);
      if (newSlide !== currentSlide) {
        setDirection(newSlide > currentSlide ? 1 : -1);
        setCurrentSlide(newSlide);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentSlide, totalSlides]);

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
