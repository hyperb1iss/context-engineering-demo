import type { ThemeRegistration } from 'shiki';
import { type BundledLanguage, createHighlighter, type Highlighter } from 'shiki';

/**
 * SilkCircuit theme for Shiki
 * Custom dark theme matching the presentation's design language
 */
const silkCircuitTheme: ThemeRegistration = {
  name: 'silk-circuit',
  type: 'dark',
  colors: {
    'editor.background': '#0a0a0f',
    'editor.foreground': '#f0f0f5',
    'editorLineNumber.foreground': '#6b6b80',
    'editorLineNumber.activeForeground': '#80ffea',
    'editor.selectionBackground': '#e135ff40',
    'editor.lineHighlightBackground': '#80ffea15',
  },
  tokenColors: [
    // Comments
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: { foreground: '#6b6b80', fontStyle: 'italic' },
    },
    // Strings
    {
      scope: ['string', 'string.quoted', 'string.template'],
      settings: { foreground: '#50fa7b' },
    },
    // Keywords
    {
      scope: [
        'keyword',
        'keyword.control',
        'keyword.operator.new',
        'keyword.operator.expression',
        'storage.type',
        'storage.modifier',
      ],
      settings: { foreground: '#e135ff' },
    },
    // Functions
    {
      scope: [
        'entity.name.function',
        'support.function',
        'meta.function-call',
        'variable.function',
      ],
      settings: { foreground: '#80ffea' },
    },
    // Variables and parameters
    {
      scope: ['variable', 'variable.parameter', 'variable.other'],
      settings: { foreground: '#f0f0f5' },
    },
    // Numbers
    {
      scope: ['constant.numeric', 'constant.language.boolean'],
      settings: { foreground: '#ff6ac1' },
    },
    // Operators
    {
      scope: ['keyword.operator', 'punctuation.accessor'],
      settings: { foreground: '#f1fa8c' },
    },
    // Punctuation
    {
      scope: ['punctuation', 'meta.brace', 'meta.bracket'],
      settings: { foreground: '#6b6b80' },
    },
    // Types and classes
    {
      scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class'],
      settings: { foreground: '#80ffea', fontStyle: 'italic' },
    },
    // Constants
    {
      scope: ['constant', 'constant.other'],
      settings: { foreground: '#ff6ac1' },
    },
    // Properties
    {
      scope: ['variable.other.property', 'support.variable.property'],
      settings: { foreground: '#f0f0f5' },
    },
    // JSX/TSX tags
    {
      scope: ['entity.name.tag', 'support.class.component'],
      settings: { foreground: '#ff6ac1' },
    },
    // JSX attributes
    {
      scope: ['entity.other.attribute-name'],
      settings: { foreground: '#80ffea' },
    },
    // Imports
    {
      scope: ['keyword.control.import', 'keyword.control.export'],
      settings: { foreground: '#e135ff' },
    },
    // Template literals
    {
      scope: ['punctuation.definition.template-expression'],
      settings: { foreground: '#e135ff' },
    },
    // JSON keys
    {
      scope: ['support.type.property-name.json'],
      settings: { foreground: '#80ffea' },
    },
  ],
};

let highlighterInstance: Highlighter | null = null;

/**
 * Get or create the cached Shiki highlighter with SilkCircuit theme
 */
export async function getHighlighter(): Promise<Highlighter> {
  if (highlighterInstance) {
    return highlighterInstance;
  }

  highlighterInstance = await createHighlighter({
    themes: [silkCircuitTheme],
    langs: [
      'typescript',
      'javascript',
      'tsx',
      'jsx',
      'json',
      'yaml',
      'markdown',
      'bash',
      'shell',
      'python',
      'rust',
      'go',
    ],
  });

  return highlighterInstance;
}

/**
 * Highlight code with the SilkCircuit theme
 */
export async function highlightCode(
  code: string,
  language: BundledLanguage = 'typescript'
): Promise<string> {
  const highlighter = await getHighlighter();
  return highlighter.codeToHtml(code, {
    lang: language,
    theme: 'silk-circuit',
  });
}

export type { BundledLanguage };
