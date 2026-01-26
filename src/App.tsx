import { AnimatePresence } from 'motion/react';
import { useEffect } from 'react';
import { SlideContainer } from './components/SlideContainer';
import { SlideWidgetProvider, useSlideWidgets } from './contexts/SlideWidgetContext';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useSlideNavigation } from './hooks/useSlideNavigation';
import { slides } from './slides';

function AppContent() {
  const { currentSlide, direction, goToSlide, nextSlide, prevSlide } = useSlideNavigation({
    totalSlides: slides.length,
  });

  const { resetWidgets } = useSlideWidgets();

  // Reset widgets when slide changes
  useEffect(() => {
    resetWidgets();
  }, [currentSlide, resetWidgets]);

  useKeyboardShortcuts({
    onNext: nextSlide,
    onPrev: prevSlide,
    onGoTo: goToSlide,
    totalSlides: slides.length,
  });

  const CurrentSlideComponent = slides[currentSlide];

  return (
    <div className="slide-container bg-grid">
      {/* Scanline overlay */}
      <div className="scanlines" />

      {/* Slide content with AnimatePresence */}
      <AnimatePresence mode="wait" custom={direction}>
        <SlideContainer key={currentSlide} direction={direction}>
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
