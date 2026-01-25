import type { ReactNode } from 'react';
import { theme } from '@/lib/theme';

interface TagPillProps {
  children: ReactNode;
  accent?: string;
  className?: string;
}

export function TagPill({ children, accent, className = '' }: TagPillProps) {
  const borderColor = accent ? `${accent}40` : theme.colors.gridLine;
  const backgroundColor = accent ? `${accent}10` : theme.colors.surface;

  return (
    <div
      className={`px-5 py-3 rounded-xl font-display text-xl ${className}`}
      style={{ backgroundColor, border: `1px solid ${borderColor}` }}
    >
      <span className="text-text-muted">{children}</span>
    </div>
  );
}
