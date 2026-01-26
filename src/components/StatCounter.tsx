import { motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { counterVariants, springs } from '@/lib/animations';

type StatColor = 'cyan' | 'purple' | 'green' | 'coral';

interface StatCounterProps {
  value: number | string;
  label: string;
  color?: StatColor;
}

const colorClasses: Record<StatColor, { text: string; glow: string }> = {
  cyan: { text: 'text-neon-cyan', glow: 'text-glow-cyan' },
  purple: { text: 'text-electric-purple', glow: 'text-glow-purple' },
  green: { text: 'text-success-green', glow: 'text-glow-green' },
  coral: { text: 'text-coral', glow: 'text-glow-coral' },
};

/**
 * Animated number counter with glow effect.
 * Animates count from 0 to value when visible.
 * For string values, displays with scale/fade animation.
 */
export function StatCounter({ value, label, color = 'cyan' }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [displayValue, setDisplayValue] = useState<number | string>(
    typeof value === 'number' ? 0 : value
  );

  const { text, glow } = colorClasses[color];

  useEffect(() => {
    if (!isInView || typeof value !== 'number') return;

    const duration = 1500;
    const startTime = performance.now();
    const startValue = 0;
    const endValue = value;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - (1 - progress) ** 3;
      const current = Math.round(startValue + (endValue - startValue) * eased);

      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  const isNumeric = typeof value === 'number';

  return (
    <div ref={ref} className="flex flex-col items-center">
      <motion.div
        variants={counterVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className={`stat-value ${text} ${glow}`}
      >
        {isNumeric ? (
          displayValue
        ) : (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={springs.bouncy}
          >
            {value}
          </motion.span>
        )}
      </motion.div>
      <motion.div
        className="stat-label mt-2"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        {label}
      </motion.div>
    </div>
  );
}
