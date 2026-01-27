import { motion } from 'motion/react';
import { useMemo } from 'react';
import { theme } from '@/lib/theme';

type Star = {
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
  color: string;
};

interface StarfieldProps {
  count?: number;
  className?: string;
  palette?: string[];
}

export function Starfield({ count = 32, className = '', palette }: StarfieldProps) {
  const colors = palette ?? [
    theme.colors.neonCyan,
    theme.colors.electricPurple,
    theme.colors.coral,
  ];

  const stars = useMemo<Star[]>(() => {
    return Array.from({ length: count }).map((_, index) => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + (index % 3),
      opacity: 0.18 + Math.random() * 0.4,
      duration: 8 + Math.random() * 10,
      delay: Math.random() * 3,
      driftX: (Math.random() - 0.5) * 60,
      driftY: (Math.random() - 0.5) * 80,
      color: colors[index % colors.length] ?? theme.colors.neonCyan,
    }));
  }, [count, colors]);

  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`}>
      {stars.map((star, index) => (
        <motion.div
          key={`star-${index}`}
          className="absolute rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.color,
            opacity: star.opacity,
          }}
          animate={{
            x: [0, star.driftX, 0],
            y: [0, star.driftY, 0],
            opacity: [star.opacity * 0.6, star.opacity, star.opacity * 0.6],
          }}
          transition={{
            duration: star.duration,
            repeat: Number.POSITIVE_INFINITY,
            delay: star.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
