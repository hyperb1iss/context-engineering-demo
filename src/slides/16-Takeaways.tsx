import { motion } from 'motion/react';
import { RevealList } from '@/components/RevealList';
import { fadeInUp, springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

interface Takeaway {
  text: string;
  emphasis: string;
}

const takeaways: Takeaway[] = [
  { text: 'Start broad, go', emphasis: 'deep where it matters' },
  { text: 'Force', emphasis: 'decisions, not just research' },
  { text: 'Organize tasks,', emphasis: 'coordinate execution' },
  { text: 'The system gets', emphasis: 'smarter over time' },
];

/**
 * Slide 16: Key Takeaways
 * Final summary with glowing bullet points.
 */
export function Takeaways() {
  return (
    <div className="slide-content flex flex-col items-center justify-center px-16">
      {/* Title */}
      <motion.h1
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="mb-16 font-display text-5xl font-bold"
        style={{ color: theme.colors.textPrimary }}
      >
        Key{' '}
        <span style={{ color: theme.colors.successGreen }} className="text-glow-green">
          Takeaways
        </span>
      </motion.h1>

      {/* Takeaways List */}
      <div className="w-full max-w-3xl">
        <RevealList className="flex flex-col gap-6">
          {takeaways.map((takeaway, index) => (
            <TakeawayItem key={index} takeaway={takeaway} index={index} />
          ))}
        </RevealList>
      </div>

      {/* Bottom flourish */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ ...springs.smooth, delay: 1.5 }}
        className="mt-16 h-1 w-64 rounded-full"
        style={{
          background: `linear-gradient(90deg, ${theme.colors.electricPurple}, ${theme.colors.neonCyan}, ${theme.colors.successGreen})`,
        }}
      />
    </div>
  );
}

function TakeawayItem({ takeaway, index }: { takeaway: Takeaway; index: number }) {
  const colors = [
    theme.colors.neonCyan,
    theme.colors.electricPurple,
    theme.colors.coral,
    theme.colors.successGreen,
  ];
  const color = colors[index % colors.length];

  return (
    <div className="flex items-center gap-5">
      {/* Glowing bullet */}
      <motion.div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
        style={{
          backgroundColor: `${color}20`,
          boxShadow: `0 0 20px ${color}40`,
        }}
        animate={{
          boxShadow: [`0 0 20px ${color}40`, `0 0 30px ${color}60`, `0 0 20px ${color}40`],
        }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: index * 0.3 }}
      >
        <div className="h-3 w-3 rounded-full" style={{ backgroundColor: color }} />
      </motion.div>

      {/* Text */}
      <p className="font-display text-2xl" style={{ color: theme.colors.textPrimary }}>
        {takeaway.text}{' '}
        <span style={{ color }} className="font-semibold">
          {takeaway.emphasis}
        </span>
      </p>
    </div>
  );
}
