# Context Engineering Demo — Build Instructions

> A beautiful, animated React presentation showcasing context engineering principles.

## Tech Stack (2026 Best Practices)

| Layer | Choice | Why |
|-------|--------|-----|
| **Framework** | Vite + React 19 | Sub-second HMR, no SSR overhead |
| **Language** | TypeScript (strict) | Catch bugs at compile time |
| **Styling** | Tailwind CSS v4 | 100x faster builds, CSS-first config |
| **Animation** | Motion (Framer) v12 | Spring physics, layout animations |
| **Fonts** | Space Grotesk + JetBrains Mono | Tech-forward, code-ready |
| **Deployment** | Vercel | Zero-config, global CDN |

---

## Quick Start

```bash
cd ~/dev/context-eng-demo

# Create Vite project
npm create vite@latest . -- --template react-ts

# Install dependencies
npm install motion tailwindcss @tailwindcss/vite

# Dev server
npm run dev
```

---

## Project Structure

```
src/
├── components/           # Reusable UI
│   ├── SlideContainer/   # Wrapper with animations
│   ├── Navigation/       # Keyboard nav, progress dots
│   ├── CodeBlock/        # Syntax highlighted code
│   ├── DiagramBox/       # ASCII art renderer
│   └── RevealList/       # Staggered bullet reveals
│
├── slides/               # Individual slides
│   ├── 00-title/
│   ├── 01-problem/
│   ├── 02-workflow/
│   ├── 03-research-swarm/
│   ├── 04-deep-dives/
│   ├── 05-decisions/
│   ├── 06-sibyl/
│   ├── 07-implementation/
│   ├── 08-results/
│   ├── 09-meta/
│   └── index.ts          # Slide registry
│
├── hooks/
│   ├── useSlideNavigation.ts
│   ├── useKeyboardShortcuts.ts
│   └── useFullscreen.ts
│
├── lib/
│   ├── animations.ts     # Motion variants
│   └── theme.ts          # SilkCircuit colors
│
├── styles/
│   └── index.css         # Tailwind + custom
│
├── App.tsx
└── main.tsx
```

---

## Configuration Files

### vite.config.ts
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

### tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    },
    "skipLibCheck": true,
    "isolatedModules": true,
    "esModuleInterop": true
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
```

### src/styles/index.css
```css
@import "tailwindcss";

/* SilkCircuit Theme */
@theme {
  /* Core Palette */
  --color-electric-purple: #e135ff;
  --color-neon-cyan: #80ffea;
  --color-coral: #ff6ac1;
  --color-electric-yellow: #f1fa8c;
  --color-success-green: #50fa7b;
  --color-error-red: #ff6363;

  /* Backgrounds */
  --color-bg-dark: #0a0a0a;
  --color-bg-card: #121218;
  --color-bg-elevated: #1a1a24;

  /* Text */
  --color-text-primary: #f8f8f2;
  --color-text-secondary: #a0a0a0;

  /* Fonts */
  --font-display: 'Space Grotesk', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

/* Global Styles */
body {
  background: var(--color-bg-dark);
  color: var(--color-text-primary);
  font-family: var(--font-body);
}

/* Neon Glow Utilities */
.glow-cyan {
  text-shadow: 0 0 10px var(--color-neon-cyan),
               0 0 20px rgba(128, 255, 234, 0.5);
}

.glow-purple {
  text-shadow: 0 0 10px var(--color-electric-purple),
               0 0 20px rgba(225, 53, 255, 0.5);
}

/* Code Block Styling */
pre, code {
  font-family: var(--font-mono);
  background: var(--color-bg-card);
  border-radius: 8px;
}
```

---

## Animation Patterns

### Slide Transitions (src/lib/animations.ts)
```ts
import { Variants } from 'motion/react'

export const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
  }),
}

export const slideTransition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
}

export const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}
```

### SlideContainer Component
```tsx
import { motion, AnimatePresence } from 'motion/react'
import { slideVariants, slideTransition } from '@/lib/animations'

interface SlideContainerProps {
  slideKey: string
  direction: number
  children: React.ReactNode
}

export function SlideContainer({ slideKey, direction, children }: SlideContainerProps) {
  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={slideKey}
        custom={direction}
        variants={slideVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={slideTransition}
        className="absolute inset-0 flex items-center justify-center p-12"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
```

---

## Keyboard Navigation

```ts
// src/hooks/useKeyboardShortcuts.ts
import { useEffect } from 'react'

interface NavigationHandlers {
  next: () => void
  prev: () => void
  first: () => void
  last: () => void
  toggleFullscreen: () => void
}

export function useKeyboardShortcuts(handlers: NavigationHandlers) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
          e.preventDefault()
          handlers.next()
          break
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault()
          handlers.prev()
          break
        case 'Home':
          handlers.first()
          break
        case 'End':
          handlers.last()
          break
        case 'f':
          handlers.toggleFullscreen()
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handlers])
}
```

---

## Font Loading

Add to `index.html`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
```

---

## Deployment

```bash
# Build
npm run build

# Deploy to Vercel
npx vercel

# Or GitHub Pages
# Add base: '/context-eng-demo/' to vite.config.ts
```

---

## Development Workflow

1. **Start dev server**: `npm run dev`
2. **Navigate slides**: Arrow keys, Space, Home/End
3. **Fullscreen**: Press `f`
4. **Hot reload**: Edits reflect instantly

---

## Next Steps

1. Read `DESIGN.md` for visual specifications
2. Read `SLIDES.md` for content structure
3. Run `npm run dev` and start building!
