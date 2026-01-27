import { AnimatePresence } from 'motion/react';
import { useEffect } from 'react';
import { SlideContainer } from './components/SlideContainer';
import { SlideWidgetProvider, useSlideWidgets } from './contexts/SlideWidgetContext';
import { useFullscreen } from './hooks/useFullscreen';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useSlideNavigation } from './hooks/useSlideNavigation';
import { useSlideScale } from './hooks/useSlideScale';
import { slides } from './slides';

/** Design canvas dimensions */
const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 1280;

function AppContent() {
  const { currentSlide, direction, goToSlide, nextSlide, prevSlide } = useSlideNavigation({
    totalSlides: slides.length,
  });

  const { resetWidgets } = useSlideWidgets();
  const { toggleFullscreen, exitFullscreen } = useFullscreen();
  const { scale, width, height } = useSlideScale({
    designWidth: DESIGN_WIDTH,
    designHeight: DESIGN_HEIGHT,
  });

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
    <div className="slide-viewport">
      {/* Wrapper sized to actual visible dimensions */}
      <div
        className="slide-canvas-wrapper"
        style={{
          width: `${width * scale}px`,
          height: `${height * scale}px`,
        }}
      >
        {/* Canvas at design dimensions, scaled down */}
        <div
          className="slide-canvas"
          style={{
            width: `${width}px`,
            height: `${height}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          {/* Scanline overlay */}
          <div className="scanlines" />

          {/* Slide content with AnimatePresence */}
          <AnimatePresence mode="wait" custom={direction}>
            <SlideContainer key={currentSlide} direction={direction} slideIndex={currentSlide}>
              {CurrentSlideComponent && <CurrentSlideComponent />}
            </SlideContainer>
          </AnimatePresence>
        </div>
      </div>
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
