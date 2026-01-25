# SilkCircuit Design System

> Electric meets elegant. A neon-infused dark theme for tech presentations.

---

## Color Palette

### Primary Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Electric Purple** | `#e135ff` | `225, 53, 255` | Primary accent, CTAs, highlights |
| **Neon Cyan** | `#80ffea` | `128, 255, 234` | Headlines, links, interactive |
| **Coral** | `#ff6ac1` | `255, 106, 193` | Code syntax, numbers, hashes |
| **Electric Yellow** | `#f1fa8c` | `241, 250, 140` | Warnings, timestamps, attention |
| **Success Green** | `#50fa7b` | `80, 250, 123` | Success states, confirmations |
| **Error Red** | `#ff6363` | `255, 99, 99` | Errors, danger states |

### Background Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Deep Black** | `#050508` | Base background |
| **Terminal Black** | `#0a0a0f` | Code blocks, terminals |
| **Surface** | `#0d0d14` | Cards, panels |
| **Surface Elevated** | `#121220` | Modals, overlays |
| **Grid Line** | `#1a1a2e` | Subtle dividers, grid |

### Text Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Primary** | `#f0f0f5` | Main text |
| **Muted** | `#6b6b80` | Secondary text, hints |

---

## Typography

### Font Stack

```css
--font-display: 'Clash Display', sans-serif;
--font-body: 'Satoshi', sans-serif;
--font-mono: 'Geist Mono', 'Berkeley Mono', monospace;
```

### Type Scale

| Level | Size | Weight | Font | Usage |
|-------|------|--------|------|-------|
| **Hero** | 72px / 4.5rem | 700 | Clash Display | Slide titles |
| **H1** | 48px / 3rem | 600 | Clash Display | Section headers |
| **H2** | 36px / 2.25rem | 600 | Clash Display | Subsections |
| **H3** | 24px / 1.5rem | 500 | Clash Display | Card titles |
| **Body Large** | 20px / 1.25rem | 450 | Satoshi | Slide content |
| **Body** | 16px / 1rem | 400 | Satoshi | Paragraphs |
| **Code** | 16px / 1rem | 400 | Geist Mono | Code blocks |
| **Small** | 14px / 0.875rem | 400 | Satoshi | Captions, labels |

### Line Heights

- Headlines: 1.1 - 1.2
- Body text: 1.6 - 1.7
- Code blocks: 1.5

---

## Effects & Treatments

### Neon Glow

```css
/* Text glow utilities */
.text-glow-cyan {
  text-shadow:
    0 0 10px rgba(128, 255, 234, 0.5),
    0 0 20px rgba(128, 255, 234, 0.3);
}

.text-glow-purple {
  text-shadow:
    0 0 10px rgba(225, 53, 255, 0.5),
    0 0 20px rgba(225, 53, 255, 0.3);
}
```

### Grid + Scanlines

```css
/* Background grid */
.bg-grid {
  background-image:
    linear-gradient(var(--color-grid-line) 1px, transparent 1px),
    linear-gradient(90deg, var(--color-grid-line) 1px, transparent 1px);
  background-size: 50px 50px;
}

/* Subtle scanline overlay */
.scanlines {
  background: repeating-linear-gradient(
    0deg,
    rgba(128, 255, 234, 0.02) 0px,
    rgba(128, 255, 234, 0.02) 1px,
    transparent 1px,
    transparent 3px
  );
}
```

### Animated Accent Lines

```css
.accent-line {
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent,
    #80ffea,
    #e135ff,
    transparent
  );
  background-size: 200% 100%;
  animation: shimmer 3s ease-in-out infinite;
}

@keyframes shimmer {
  0%, 100% { background-position: 200% 0; }
  50% { background-position: -200% 0; }
}
```

---

## Component Patterns

### Slide Layout

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                                                           │  │
│  │                     SLIDE CONTENT                         │  │
│  │                                                           │  │
│  │   ┌─────────────────────────────────────────────────┐    │  │
│  │   │              Main Content Area                   │    │  │
│  │   │                                                  │    │  │
│  │   │   • Bullet points with staggered reveal         │    │  │
│  │   │   • Code blocks with syntax highlighting        │    │  │
│  │   │   • ASCII diagrams with glow effects            │    │  │
│  │   │                                                  │    │  │
│  │   └─────────────────────────────────────────────────┘    │  │
│  │                                                           │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ○ ○ ● ○ ○ ○ ○ ○ ○ ○                              [3/10]       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Progress Indicator

```tsx
// Dots at bottom center
<div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
  {slides.map((_, i) => (
    <motion.div
      key={i}
      className={`w-2 h-2 rounded-full ${
        i === current ? 'bg-neon-cyan' : 'bg-grid-line'
      }`}
      animate={{ scale: i === current ? 1.5 : 1 }}
    />
  ))}
</div>
```

### Code Block

```tsx
<div
  className="rounded-lg border border-grid-line overflow-hidden"
  style={{ backgroundColor: 'var(--color-terminal-black)' }}
>
  <div className="flex items-center gap-2 px-4 py-2 border-b border-grid-line">
    <div className="w-3 h-3 rounded-full bg-error-red" />
    <div className="w-3 h-3 rounded-full bg-electric-yellow" />
    <div className="w-3 h-3 rounded-full bg-success-green" />
    <span className="ml-2 text-text-muted text-sm">example.ts</span>
  </div>
  <pre className="p-4 overflow-x-auto">
    <code className="font-mono text-coral">{code}</code>
  </pre>
</div>
```

### ASCII Diagram Box

```tsx
<div
  className="rounded-lg border border-grid-line p-6 font-mono text-sm"
  style={{ backgroundColor: 'var(--color-surface)' }}
>
  <pre className="text-neon-cyan whitespace-pre">
{`┌─────────────────────────────────────────────────────┐
│                    WORKFLOW                          │
├─────────────────────────────────────────────────────┤
│                                                      │
│   Brainstorm ──▶ Research ──▶ Implement ──▶ Ship    │
│                                                      │
└─────────────────────────────────────────────────────┘`}
  </pre>
</div>
```

---

## Animation Principles

### Timing

| Type | Duration | Easing |
|------|----------|--------|
| **Micro** (hover, focus) | 150-200ms | ease-out |
| **Small** (reveals) | 300-400ms | ease-out |
| **Medium** (transitions) | 400-600ms | spring |
| **Large** (page) | 600-800ms | spring |

### Spring Configurations

```ts
// Snappy (buttons, small elements)
{ type: 'spring', stiffness: 400, damping: 30 }

// Smooth (slide transitions)
{ type: 'spring', stiffness: 300, damping: 30 }

// Bouncy (attention-grabbing)
{ type: 'spring', stiffness: 200, damping: 15 }
```

### Stagger Patterns

```ts
// Fast stagger (bullet points)
{ staggerChildren: 0.05 }

// Medium stagger (cards)
{ staggerChildren: 0.1 }

// Slow stagger (hero elements)
{ staggerChildren: 0.15 }
```

---

## Responsive Breakpoints

| Breakpoint | Width | Usage |
|------------|-------|-------|
| **sm** | 640px | Small tablets |
| **md** | 768px | Tablets |
| **lg** | 1024px | Laptops |
| **xl** | 1280px | Desktops |
| **2xl** | 1536px | Large screens |

For presentations, optimize for **1920x1080** (Full HD) primary, with graceful scaling.

---

## Accessibility

1. **Contrast ratios**: All text meets WCAG AA (4.5:1 for normal, 3:1 for large)
2. **Reduced motion**: Respect `prefers-reduced-motion`
3. **Keyboard navigation**: All interactive elements focusable
4. **Focus indicators**: Visible focus rings in cyan

```ts
import { useReducedMotion } from 'motion/react'

function AnimatedElement() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      animate={{ opacity: 1, y: shouldReduceMotion ? 0 : 20 }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5 }}
    />
  )
}
```

---

## Assets

### Icons
Use [Lucide React](https://lucide.dev/) for consistent, minimal icons.

```bash
npm install lucide-react
```

### Illustrations
Keep minimal. Use:
- ASCII art diagrams (fits the aesthetic)
- Simple geometric shapes with glow
- Code snippets as visual elements

---

## Do's and Don'ts

### Do
- Use neon colors sparingly for maximum impact
- Let content breathe with generous whitespace
- Animate purposefully (guide attention)
- Keep code blocks readable (not too small)

### Don't
- Overuse glow effects (becomes noisy)
- Use pure white text (too harsh)
- Animate everything (distracting)
- Crowd slides with too much content

---

## Example Slide Styles

### Title Slide
- Centered hero text with cyan glow
- Subtle radial gradient background
- Animated accent line below title

### Content Slide
- Left-aligned headline
- Staggered bullet reveals
- Right-side code block or diagram

### Code Slide
- Full-width code block
- Line-by-line highlight animation
- Terminal-style header

### Stats Slide
- Large numbers with counter animation
- Metric labels in secondary color
- Grid layout for multiple stats

### Diagram Slide
- ASCII art in monospace
- Animated path tracing
- Labels with fade-in
