/**
 * SilkCircuit + Orchestration Terminal Theme
 * Mission Control meets Cyberpunk
 */

export const theme = {
  colors: {
    // SilkCircuit Core
    electricPurple: '#e135ff',
    neonCyan: '#80ffea',
    coral: '#ff6ac1',
    electricYellow: '#f1fa8c',
    successGreen: '#50fa7b',
    errorRed: '#ff6363',

    // Orchestration Terminal additions
    deepBlack: '#050508',
    terminalBlack: '#0a0a0f',
    gridLine: '#1a1a2e',
    scanLine: 'rgba(128, 255, 234, 0.03)',

    // Semantic
    background: '#050508',
    surface: '#0d0d14',
    surfaceElevated: '#121220',
    textPrimary: '#f0f0f5',
    textMuted: '#6b6b80',
  },

  glow: {
    cyan: '0 0 20px rgba(128, 255, 234, 0.4), 0 0 40px rgba(128, 255, 234, 0.2)',
    purple: '0 0 20px rgba(225, 53, 255, 0.4), 0 0 40px rgba(225, 53, 255, 0.2)',
    coral: '0 0 15px rgba(255, 106, 193, 0.3)',
    green: '0 0 20px rgba(80, 250, 123, 0.4), 0 0 40px rgba(80, 250, 123, 0.2)',
    yellow: '0 0 15px rgba(241, 250, 140, 0.3)',
  },

  fonts: {
    display: '"Clash Display", sans-serif',
    body: '"Satoshi", sans-serif',
    mono: '"Geist Mono", "Berkeley Mono", monospace',
  },

  // Z-index layers
  layers: {
    background: 0,
    grid: 1,
    scanlines: 2,
    content: 10,
    particles: 20,
    navigation: 30,
    overlay: 40,
  },
} as const;

export type Theme = typeof theme;
