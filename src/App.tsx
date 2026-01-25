import { AnimatePresence } from 'motion/react';
import { Navigation } from './components/Navigation';
import { SlideContainer } from './components/SlideContainer';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useSlideNavigation } from './hooks/useSlideNavigation';
import { slides } from './slides';

export default function App() {
  const { currentSlide, direction, goToSlide, nextSlide, prevSlide } = useSlideNavigation({
    totalSlides: slides.length,
  });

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

      {/* Navigation */}
      <Navigation currentSlide={currentSlide} totalSlides={slides.length} onGoTo={goToSlide} />
    </div>
  );
}
