import type { ComponentType } from 'react';
import { theme } from '@/lib/theme';

type IconComponent = ComponentType<{
  width?: number;
  height?: number;
  color?: string;
  strokeWidth?: number;
}>;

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
    iconSize: 36,
    iconBox: 'w-14 h-14 rounded-xl',
    title: 'text-3xl leading-tight',
    text: 'text-xl',
    note: 'text-lg',
    lineSpacing: 'space-y-2',
  },
  md: {
    labelWidth: 'w-60',
    iconSize: 30,
    iconBox: 'w-12 h-12 rounded-lg',
    title: 'text-2xl leading-tight',
    text: 'text-lg',
    note: 'text-base',
    lineSpacing: 'space-y-1',
  },
};

export function TechniqueCard({
  accent,
  icon: Icon,
  title,
  lines,
  note,
  noteColor = accent,
  size = 'lg',
}: TechniqueCardProps) {
  const styles = sizeStyles[size];

  return (
    <div
      className="relative flex-1 rounded-2xl overflow-hidden border shadow-[0_16px_40px_rgba(0,0,0,0.4)] card-hover"
      style={{
        borderColor: `${accent}40`,
        background: `linear-gradient(145deg, ${theme.colors.surface}f0, ${theme.colors.surface}c8)`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background: `radial-gradient(60% 80% at 0% 0%, ${accent}16, transparent 65%),
            radial-gradient(45% 55% at 100% 100%, ${theme.colors.electricPurple}0f, transparent 70%)`,
        }}
      />
      <div
        className="pointer-events-none absolute left-0 top-0 h-full w-[3px]"
        style={{ background: `linear-gradient(180deg, ${accent}, transparent)` }}
      />
      <div className="relative flex h-full">
        <div
          className={`${styles.labelWidth} shrink-0 p-4 flex flex-col justify-center`}
          style={{
            background: `linear-gradient(160deg, ${accent}28, transparent 80%)`,
            borderRight: `1px solid ${theme.colors.gridLine}`,
          }}
        >
          <div
            className={`${styles.iconBox} flex items-center justify-center mb-2`}
            style={{
              backgroundColor: `${accent}28`,
              boxShadow: `0 0 16px ${accent}40`,
            }}
          >
            <Icon
              width={styles.iconSize}
              height={styles.iconSize}
              strokeWidth={2.5}
              color={theme.colors.textPrimary}
            />
          </div>
          <h3 className={`font-display font-bold ${styles.title}`} style={{ color: accent }}>
            {title}
          </h3>
        </div>
        <div className="flex-1 p-4 flex flex-col justify-center">
          <div className={styles.lineSpacing}>
            {lines.map(line => (
              <p key={`${title}-${line.speaker}`} className={`font-mono ${styles.text}`}>
                <span style={{ color: line.speakerColor }}>{line.speaker}:</span>{' '}
                <span style={{ color: line.textColor ?? theme.colors.textPrimary }}>
                  {line.text}
                </span>
              </p>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: noteColor }} />
            <p className={styles.note} style={{ color: noteColor }}>
              {note}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
