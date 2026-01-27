import type { ReactNode } from 'react';

interface PhaseHeaderProps {
  phase: number;
  title: string;
  subtitle?: string;
  color: string;
  label?: string;
  rightSlot?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  align?: 'left' | 'right';
  titleClassName?: string;
  subtitleClassName?: string;
  className?: string;
}

const badgeSizes = {
  sm: 'h-10 w-10 text-base',
  md: 'h-12 w-12 text-xl',
  lg: 'h-16 w-16 text-3xl',
};

/**
 * Consistent phase header with numbered badge, label, title, and optional right-side content.
 */
export function PhaseHeader({
  phase,
  title,
  subtitle,
  color,
  label,
  rightSlot,
  size = 'md',
  align = 'left',
  titleClassName,
  subtitleClassName,
  className = '',
}: PhaseHeaderProps) {
  const badgeSize = badgeSizes[size];
  const phaseLabel = label ?? `Phase ${phase}`;

  const isRightAligned = align === 'right';
  const containerJustify = rightSlot
    ? 'justify-between'
    : isRightAligned
      ? 'justify-end'
      : 'justify-between';
  const textAlignClass = isRightAligned ? 'text-right' : '';

  return (
    <div className={`flex items-center ${containerJustify} ${className}`}>
      <div className={`flex items-center gap-4 ${textAlignClass}`}>
        <span
          className={`flex items-center justify-center rounded-full font-mono font-bold ${badgeSize}`}
          style={{
            backgroundColor: `${color}20`,
            color,
            boxShadow: `0 0 30px ${color}40`,
          }}
        >
          {phase}
        </span>
        <div>
          <p className="font-mono text-sm uppercase tracking-[0.2em]" style={{ color }}>
            {phaseLabel}
          </p>
          <h2
            className={`font-display text-5xl font-bold text-text-primary ${titleClassName ?? ''}`}
          >
            {title}
          </h2>
          {subtitle && (
            <p className={`text-xl text-text-muted mt-2 ${subtitleClassName ?? ''}`}>{subtitle}</p>
          )}
        </div>
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
