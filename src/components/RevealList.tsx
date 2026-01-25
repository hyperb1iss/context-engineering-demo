import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { staggerContainer, staggerItem } from '@/lib/animations';

interface RevealListProps {
  children: ReactNode[];
  className?: string;
}

/**
 * Staggered reveal animation for bullet lists.
 * Each item fades in, slides up, and deblurs with 80ms stagger.
 */
export function RevealList({ children, className }: RevealListProps) {
  return (
    <motion.ul variants={staggerContainer} initial="hidden" animate="visible" className={className}>
      {children.map((child, index) => (
        <motion.li key={index} variants={staggerItem}>
          {child}
        </motion.li>
      ))}
    </motion.ul>
  );
}
