import { type Variants, motion } from 'motion/react';
import { drawLine, springs } from '@/lib/animations';
import { theme } from '@/lib/theme';

interface Phase {
  label: string;
  subtitle?: string;
  icon: string;
}

interface FlowDiagramProps {
  activePhase?: number;
  onPhaseClick?: (phase: number) => void;
  className?: string;
}

const phases: Phase[] = [
  { label: 'Brainstorm', subtitle: 'claude.ai', icon: '💭' },
  { label: 'Handoff', subtitle: 'prompt', icon: '📋' },
  { label: 'Clarify', subtitle: 'questions', icon: '❓' },
  { label: 'Research', subtitle: 'swarm', icon: '🔍' },
  { label: 'Deep Dives', icon: '🏊' },
  { label: 'Decisions', icon: '⚖️' },
  { label: 'Sibyl', subtitle: 'tasks', icon: '📝' },
  { label: 'Implement', icon: '🚀' },
];

// Box dimensions and spacing
const BOX_WIDTH = 100;
const BOX_HEIGHT = 60;
const BOX_SPACING = 30;
const TOTAL_WIDTH = phases.length * BOX_WIDTH + (phases.length - 1) * BOX_SPACING;
const SVG_WIDTH = TOTAL_WIDTH + 60; // padding
const SVG_HEIGHT = 140;
const START_X = 30;
const CENTER_Y = SVG_HEIGHT / 2;

const boxVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      ...springs.bouncy,
      delay: 0.1 + i * 0.08,
    },
  }),
};

const pulseVariants: Variants = {
  idle: {
    boxShadow: `0 0 0px ${theme.colors.neonCyan}00`,
  },
  active: {
    boxShadow: [
      `0 0 15px ${theme.colors.neonCyan}66`,
      `0 0 30px ${theme.colors.neonCyan}44`,
      `0 0 15px ${theme.colors.neonCyan}66`,
    ],
    transition: {
      duration: 2,
      repeat: Number.POSITIVE_INFINITY,
      ease: 'easeInOut',
    },
  },
};

export function FlowDiagram({ activePhase, onPhaseClick, className }: FlowDiagramProps) {
  const getBoxX = (index: number) => START_X + index * (BOX_WIDTH + BOX_SPACING);

  return (
    <div className={className}>
      <svg
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        className="w-full h-auto"
        style={{ maxHeight: '180px' }}
        role="img"
        aria-label="8-phase workflow diagram showing: Brainstorm, Handoff, Clarify, Research, Deep Dives, Decisions, Sibyl, Implement"
      >
        <defs>
          {/* Arrow marker - default */}
          <marker
            id="arrowhead"
            markerWidth="8"
            markerHeight="6"
            refX="7"
            refY="3"
            orient="auto"
          >
            <polygon
              points="0 0, 8 3, 0 6"
              fill={theme.colors.gridLine}
            />
          </marker>
          {/* Arrow marker - active */}
          <marker
            id="arrowhead-active"
            markerWidth="8"
            markerHeight="6"
            refX="7"
            refY="3"
            orient="auto"
          >
            <polygon
              points="0 0, 8 3, 0 6"
              fill={theme.colors.neonCyan}
            />
          </marker>
          {/* Glow filter for active box */}
          <filter id="glow-cyan" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Connection lines */}
        {phases.slice(0, -1).map((_, i) => {
          const x1 = getBoxX(i) + BOX_WIDTH;
          const x2 = getBoxX(i + 1);
          const isConnectedToActive = activePhase !== undefined && (i === activePhase || i + 1 === activePhase);

          return (
            <motion.line
              key={`line-${i}`}
              x1={x1}
              y1={CENTER_Y}
              x2={x2}
              y2={CENTER_Y}
              stroke={isConnectedToActive ? theme.colors.neonCyan : theme.colors.gridLine}
              strokeWidth={isConnectedToActive ? 2 : 1.5}
              markerEnd={isConnectedToActive ? 'url(#arrowhead-active)' : 'url(#arrowhead)'}
              variants={drawLine}
              initial="hidden"
              animate="visible"
              custom={i}
              style={{
                filter: isConnectedToActive ? 'drop-shadow(0 0 4px rgba(128, 255, 234, 0.5))' : 'none',
              }}
            />
          );
        })}

        {/* Phase boxes */}
        {phases.map((phase, i) => {
          const x = getBoxX(i);
          const isActive = activePhase === i;
          const boxY = CENTER_Y - BOX_HEIGHT / 2;

          return (
            <motion.g
              key={`phase-${i}`}
              variants={boxVariants}
              initial="hidden"
              animate="visible"
              custom={i}
              onClick={() => onPhaseClick?.(i)}
              style={{ cursor: onPhaseClick ? 'pointer' : 'default' }}
            >
              {/* Box background with glow */}
              <motion.rect
                x={x}
                y={boxY}
                width={BOX_WIDTH}
                height={BOX_HEIGHT}
                rx={6}
                fill={isActive ? theme.colors.surface : theme.colors.terminalBlack}
                stroke={isActive ? theme.colors.neonCyan : theme.colors.gridLine}
                strokeWidth={isActive ? 2 : 1}
                filter={isActive ? 'url(#glow-cyan)' : undefined}
                variants={pulseVariants}
                animate={isActive ? 'active' : 'idle'}
              />

              {/* Phase number badge */}
              <circle
                cx={x + 14}
                cy={boxY + 12}
                r={8}
                fill={isActive ? theme.colors.neonCyan : theme.colors.gridLine}
              />
              <text
                x={x + 14}
                y={boxY + 16}
                fontSize="9"
                fontFamily={theme.fonts.mono}
                fontWeight="bold"
                fill={isActive ? theme.colors.terminalBlack : theme.colors.textMuted}
                textAnchor="middle"
              >
                {i + 1}
              </text>

              {/* Icon */}
              <text
                x={x + BOX_WIDTH - 16}
                y={boxY + 16}
                fontSize="12"
                textAnchor="middle"
              >
                {phase.icon}
              </text>

              {/* Label */}
              <text
                x={x + BOX_WIDTH / 2}
                y={boxY + 36}
                fontSize="11"
                fontFamily={theme.fonts.body}
                fontWeight="600"
                fill={isActive ? theme.colors.neonCyan : theme.colors.textPrimary}
                textAnchor="middle"
              >
                {phase.label}
              </text>

              {/* Subtitle */}
              {phase.subtitle && (
                <text
                  x={x + BOX_WIDTH / 2}
                  y={boxY + 50}
                  fontSize="9"
                  fontFamily={theme.fonts.mono}
                  fill={theme.colors.textMuted}
                  textAnchor="middle"
                >
                  {phase.subtitle}
                </text>
              )}
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
