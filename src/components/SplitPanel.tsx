import type { CSSProperties, ReactNode } from 'react';

interface SplitPanelProps {
  left: ReactNode;
  right: ReactNode;
  ratio?: string;
  className?: string;
  leftClassName?: string;
  rightClassName?: string;
  gapClassName?: string;
  style?: CSSProperties;
}

export function SplitPanel({
  left,
  right,
  ratio = '1fr 1fr',
  className = '',
  leftClassName = '',
  rightClassName = '',
  gapClassName = 'gap-8',
  style,
}: SplitPanelProps) {
  return (
    <div
      className={`grid min-h-0 ${gapClassName} ${className}`}
      style={{ gridTemplateColumns: ratio, ...style }}
    >
      <div className={`min-h-0 ${leftClassName}`}>{left}</div>
      <div className={`min-h-0 ${rightClassName}`}>{right}</div>
    </div>
  );
}
