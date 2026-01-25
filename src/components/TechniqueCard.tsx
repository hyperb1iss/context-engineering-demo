import type { ComponentType } from 'react';
import { theme } from '@/lib/theme';

type IconComponent = ComponentType<{ width?: number; height?: number; color?: string; strokeWidth?: number }>;

interface TechniqueLine {
  speaker: string;
  speakerColor: string;
  text: string;
  textColor?: string;
}

interface TechniqueCardProps {
  accent: string;
  icon: IconComponent;
  title: string;
  lines: TechniqueLine[];
  note: string;
  noteColor?: string;
  size?: 'lg' | 'md';
}

const sizeStyles = {
  lg: {
    labelWidth: 'w-56',
    iconSize: 32,
    iconBox: 'w-14 h-14 rounded-xl',
    title: 'text-2xl',
    text: 'text-lg',
    note: 'text-base',
    lineSpacing: 'space-y-2',
  },
  md: {
    labelWidth: 'w-52',
    iconSize: 26,
    iconBox: 'w-12 h-12 rounded-lg',
    title: 'text-xl',
    text: 'text-base',
    note: 'text-sm',
    lineSpacing: 'space-y-1',
  },
};

export function TechniqueCard({
  accent,
  icon: Icon,
  title,
  lines,
  note,
  noteColor = theme.colors.successGreen,
  size = 'lg',
}: TechniqueCardProps) {
  const styles = sizeStyles[size];

  return (
    <div
      className="flex-1 rounded-xl overflow-hidden flex"
      style={{ backgroundColor: theme.colors.surface, border: `1px solid ${accent}30` }}
    >
      <div
        className={`${styles.labelWidth} shrink-0 p-4 flex flex-col justify-center`}
        style={{ backgroundColor: `${accent}15` }}
      >
        <div
          className={`${styles.iconBox} flex items-center justify-center mb-2`}
          style={{
            backgroundColor: `${accent}25`,
            boxShadow: `0 0 20px ${accent}40`,
          }}
        >
          <Icon width={styles.iconSize} height={styles.iconSize} strokeWidth={2.5} color={theme.colors.textPrimary} />
        </div>
        <h3 className={`font-display font-bold ${styles.title}`} style={{ color: accent }}>
          {title}
        </h3>
      </div>
      <div className="flex-1 p-4 flex flex-col justify-center">
        <div className={styles.lineSpacing}>
          {lines.map((line) => (
            <p key={`${title}-${line.speaker}`} className={`font-mono ${styles.text}`}>
              <span style={{ color: line.speakerColor }}>{line.speaker}:</span>{' '}
              <span style={{ color: line.textColor ?? theme.colors.textPrimary }}>{line.text}</span>
            </p>
          ))}
        </div>
        <p className={`${styles.note} mt-3`} style={{ color: noteColor }}>
          {note}
        </p>
      </div>
    </div>
  );
}
