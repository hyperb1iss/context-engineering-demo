# Presentation Framework Research (2026)

## Recommendation: Custom Build with Motion

After evaluating all options, the best approach for a SilkCircuit-themed presentation is:

```
Vite + React 19 + Motion + Tailwind v4
```

**Why not a dedicated presentation framework?**
- Spectacle: Good but animations aren't as rich as Motion
- reveal.js: React integration is unofficial/awkward
- MDX Deck: Unmaintained (6 years stale)
- Slidev: Vue-only

**Why custom:**
- Full control over SilkCircuit aesthetic
- Motion provides best-in-class animations
- React 19's ViewTransition for slide changes
- Tailwind v4's speed and CSS-first config

---

## Framework Comparison

| Framework | Animation | Customization | Status |
|-----------|-----------|---------------|--------|
| Motion + React | Excellent | Maximum | Active (v12.27) |
| Spectacle | Good | Excellent | Active (v10.2) |
| GSAP + React | Best | Maximum | Very Active |
| reveal.js | Good | Moderate | Active (v5.2) |
| MDX Deck | Basic | Good | **Dead** |
| Slidev | Excellent | Excellent | Vue-only |

---

## Motion (Framer Motion) — The Core

### Key Features for Presentations

1. **AnimatePresence** — Exit animations for slide transitions
2. **Spring physics** — Natural, polished motion
3. **Layout animations** — Automatic FLIP for size/position
4. **Scroll-triggered** — `whileInView` for reveals
5. **Gestures** — `whileHover`, `whileTap`, drag support

### Slide Transition Pattern

```tsx
<AnimatePresence mode="wait" custom={direction}>
  <motion.div
    key={slideIndex}
    custom={direction}
    initial={{ opacity: 0, x: direction * 300 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -direction * 300 }}
    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
  >
    {slideContent}
  </motion.div>
</AnimatePresence>
```

### Staggered Reveals

```tsx
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

<motion.ul variants={containerVariants} initial="hidden" animate="visible">
  {items.map(item => (
    <motion.li key={item} variants={itemVariants}>{item}</motion.li>
  ))}
</motion.ul>
```

---

## Alternative: Remotion (for video export)

If you want to export the presentation as a video for sharing:

- **Remotion** allows React-based video creation
- Frame-perfect control
- Export to MP4, GIF
- New "Remotion Skills" (2026) enables AI-generated videos

Best for: Recorded talks, social media clips, async presentations.

---

## Sources

- [Motion.dev](https://motion.dev/)
- [Spectacle GitHub](https://github.com/FormidableLabs/spectacle)
- [GSAP React Integration](https://gsap.com/resources/React/)
- [Remotion](https://www.remotion.dev/)
