import { AnimatePresence } from 'motion/react';
import { useEffect } from 'react';
import { SlideContainer } from './components/SlideContainer';
import { SlideWidgetProvider, useSlideWidgets } from './contexts/SlideWidgetContext';
import { useFullscreen } from './hooks/useFullscreen';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useSlideNavigation } from './hooks/useSlideNavigation';
import { slides } from './slides';

function AppContent() {
  const { currentSlide, direction, goToSlide, nextSlide, prevSlide } = useSlideNavigation({
    totalSlides: slides.length,
  });

  const { resetWidgets } = useSlideWidgets();
  const { toggleFullscreen, exitFullscreen } = useFullscreen();

  // Reset widgets when slide changes
  useEffect(() => {
    resetWidgets();
  }, [resetWidgets]);

  useKeyboardShortcuts({
    onNext: nextSlide,
    onPrev: prevSlide,
    onGoTo: goToSlide,
    onToggleFullscreen: toggleFullscreen,
    onExitFullscreen: exitFullscreen,
    totalSlides: slides.length,
  });

  const CurrentSlideComponent = slides[currentSlide];

  return (
    <div className="slide-container bg-grid">
      {/* Scanline overlay */}
      <div className="scanlines" />

      {/* Slide content with AnimatePresence */}
      <AnimatePresence mode="wait" custom={direction}>
        <SlideContainer key={currentSlide} direction={direction} slideIndex={currentSlide}>
          {CurrentSlideComponent && <CurrentSlideComponent />}
        </SlideContainer>
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <SlideWidgetProvider>
      <AppContent />
    </SlideWidgetProvider>
  );
}
