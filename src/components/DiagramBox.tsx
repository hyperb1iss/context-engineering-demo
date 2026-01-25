interface DiagramBoxProps {
  children: string;
  className?: string;
  title?: string;
}

/**
 * Container for ASCII diagrams with terminal styling.
 * Features optional title bar with terminal dots.
 */
export function DiagramBox({ children, className, title }: DiagramBoxProps) {
  return (
    <div className={`overflow-hidden rounded-lg bg-terminal-black crt-glow ${className ?? ''}`}>
      {title && (
        <div className="flex items-center gap-2 border-b border-grid-line px-4 py-3">
          {/* Terminal dots */}
          <div className="flex gap-2">
            <span className="h-3 w-3 rounded-full bg-error-red" />
            <span className="h-3 w-3 rounded-full bg-electric-yellow" />
            <span className="h-3 w-3 rounded-full bg-success-green" />
          </div>
          <span className="ml-2 font-mono text-sm text-text-muted">{title}</span>
        </div>
      )}
      <pre className="overflow-x-auto p-6">
        <code className="font-mono text-sm leading-relaxed text-neon-cyan">{children}</code>
      </pre>
    </div>
  );
}
