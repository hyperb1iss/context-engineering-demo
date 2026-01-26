import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { getTransitionSpring, getTransitionVariants, slideTransitions } from '@/lib/animations';

interface SlideContainerProps {
  children: ReactNode;
  direction: number;
  slideIndex?: number;
}

/**
 * Wrapper component for slide transitions.
 * Handles enter/exit animations with directional awareness.
 * Each slide gets a unique transition based on its narrative role.
 */
export function SlideContainer({ children, direction, slideIndex = 0 }: SlideContainerProps) {
  // Get the transition type for this specific slide
  const transitionType = slideTransitions[slideIndex] || 'slide';
  const variants = getTransitionVariants(transitionType);
  const spring = getTransitionSpring(transitionType);

  return (
    <motion.div
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={spring}
      className="slide-container"
      style={{
        // Enable 3D transforms for portal/spiral effects
        perspective: '1200px',
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
    </motion.div>
  );
}
