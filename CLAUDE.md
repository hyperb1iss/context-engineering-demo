# Context Engineering Presentation

React presentation demonstrating context engineering patterns using Project Haven as a case study.

## Development

- **Dev server**: `pnpm dev` runs on **port 5678**
- **Build**: `pnpm build`
- **Package manager**: pnpm

## Project Structure

```
src/
├── slides/           # Individual slide components (00-Title.tsx, etc.)
│   └── index.ts      # Slide ordering - add new slides here
├── components/       # Shared UI components
├── hooks/            # Custom React hooks (navigation, keyboard)
├── lib/              # Utilities (theme.ts, animations.ts, shiki.ts)
├── styles/           # Global CSS (index.css)
└── data/             # Static data (conversations/)
docs/                 # Planning documents
research/             # Reference materials
prompts/              # Style guides
public/images/        # Static assets
```

## Tech Stack

- React + TypeScript + Vite
- Motion (`motion/react`) for animations
- Tailwind CSS
- Iconoir icons (`strokeWidth={2.5}` for chonkier icons)
- Shiki for code syntax highlighting

## Design System

**Theme** (`src/lib/theme.ts`):
- `electricPurple` - Primary accent
- `neonCyan` - Secondary accent
- `coral` - Tertiary accent
- `successGreen` / `errorRed` / `electricYellow` - Semantic

**Fonts**: Clash Display (display), Satoshi (body), Geist Mono (code)

## Slide Conventions

**Structure**: Each slide in `src/slides/` follows this pattern:
```tsx
<div className="slide-content flex flex-col h-full">
  <motion.div variants={fadeInUp} initial="hidden" animate="visible">
    <PhaseHeader phase={1} title="..." color={theme.colors.X} />
  </motion.div>
  {/* Content with stagger animations */}
  <motion.div variants={staggerContainer} ...>
    <motion.div variants={staggerItem}>...</motion.div>
  </motion.div>
</div>
```

**PhaseHeader component** (`src/components/PhaseHeader.tsx`):
- `phase` - Badge number
- `title` / `subtitle` - Header text
- `color` - Theme color for accent
- `rightSlot` - Optional right-aligned content
- `size` - sm/md/lg badge sizes
- `label` - Override "Phase N" text

**Animations** (`src/lib/animations.ts`):
- `fadeInUp`, `staggerContainer`, `staggerItem` - Standard reveals
- `scaleIn`, `glowPulse` - Emphasis effects
- `springs.snappy/smooth/bouncy/gentle` - Physics presets

**Spacing**: Use `mb-4` bottom margin to avoid slider overlap

## Navigation

- Arrow keys / spacebar for next/prev
- Hash-based URLs: `#1`, `#2`, etc. (1-indexed)
- Slide order defined in `src/slides/index.ts`

## Adding Slides

1. Create `src/slides/NN-Name.tsx` with exported component
2. Import and add to array in `src/slides/index.ts`
3. Use `PhaseHeader` for consistency, Iconoir for icons (not emojis)
