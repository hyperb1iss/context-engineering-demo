# Typography Research for SilkCircuit Theme

## Recommended Font Stack

### Display (Headlines)
```css
font-family: 'Space Grotesk', system-ui, sans-serif;
```
- Tech-forward, quirky geometry
- Variable font (weight 300-700)
- Google Fonts available

### Body
```css
font-family: 'Inter', system-ui, sans-serif;
```
- Designed for screens
- Excellent at all sizes
- 2000+ glyphs

### Code
```css
font-family: 'JetBrains Mono', 'Fira Code', monospace;
```
- 138 programming ligatures
- Purpose-built for developers
- 8 weights available

---

## Type Scale

| Level | Size | Weight | Font |
|-------|------|--------|------|
| Hero | 72px | 700 | Space Grotesk |
| H1 | 48px | 600 | Space Grotesk |
| H2 | 36px | 600 | Space Grotesk |
| H3 | 24px | 500 | Space Grotesk |
| Body Large | 20px | 450 | Inter |
| Body | 16px | 400 | Inter |
| Code | 16px | 400 | JetBrains Mono |

---

## Dark Mode Considerations

1. **Increase font weight** — Use 450-500 for body text (light weights disappear)
2. **Avoid pure black** — Use `#0a0a0a` for depth
3. **Neon colors for accents only** — Headlines, highlights, syntax
4. **High contrast but not extreme** — Aim for 15:1, not 21:1

---

## Google Fonts Import

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
```

---

## Variable Font Animation

```css
.hero-title {
  font-family: 'Space Grotesk', sans-serif;
  font-variation-settings: 'wght' 700;
  transition: font-variation-settings 0.3s ease;
}

.hero-title:hover {
  font-variation-settings: 'wght' 400;
}
```

---

## Special: Tilt Neon (accent font)

For extra neon energy on accent text:

```css
@import url('https://fonts.googleapis.com/css2?family=Tilt+Neon&display=swap');

.neon-accent {
  font-family: 'Tilt Neon', cursive;
  animation: neon-tilt 3s ease-in-out infinite;
}

@keyframes neon-tilt {
  0%, 100% { font-variation-settings: 'XROT' 0, 'YROT' 0; }
  50% { font-variation-settings: 'XROT' 15, 'YROT' -15; }
}
```
