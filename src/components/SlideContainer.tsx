import { AnimatePresence, motion } from 'motion/react';
import type { ReactNode } from 'react';
import { slideVariants, springs } from '@/lib/animations';

interface SlideContainerProps {
  children: ReactNode;
  direction: number;
}

/**
 * Wrapper component for slide transitions.
 * Handles enter/exit animations with directional awareness.
 */
export function SlideContainer({ children, direction }: SlideContainerProps) {
  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={direction}
        custom={direction}
        variants={slideVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={springs.smooth}
        className="slide-container"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
