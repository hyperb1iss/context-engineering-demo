# Typography Research for SilkCircuit Theme

## Recommended Font Stack

### Display (Headlines)
```css
font-family: 'Clash Display', sans-serif;
```
- Bold, geometric display face
- Strong contrast at large sizes
- Fontshare hosted

### Body
```css
font-family: 'Satoshi', sans-serif;
```
- Clean, modern sans
- Great legibility at slide distances
- Fontshare hosted

### Code
```css
font-family: 'Geist Mono', 'Berkeley Mono', monospace;
```
- Precise, modern mono
- Crisp at small sizes

---

## Type Scale

| Level | Size | Weight | Font |
|-------|------|--------|------|
| Hero | 72px | 700 | Clash Display |
| H1 | 48px | 600 | Clash Display |
| H2 | 36px | 600 | Clash Display |
| H3 | 24px | 500 | Clash Display |
| Body Large | 20px | 450 | Satoshi |
| Body | 16px | 400 | Satoshi |
| Code | 16px | 400 | Geist Mono |

---

## Dark Mode Considerations

1. **Increase font weight** — Use 450-500 for body text (light weights disappear)
2. **Avoid pure black** — Use `#0a0a0a` for depth
3. **Neon colors for accents only** — Headlines, highlights, syntax
4. **High contrast but not extreme** — Aim for 15:1, not 21:1

---

## Font Imports

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
<link href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=satoshi@400,500,700&display=swap" rel="stylesheet" />
```

---

## Variable Font Animation

```css
.hero-title {
  font-family: 'Clash Display', sans-serif;
  transition: letter-spacing 0.3s ease;
}

.hero-title:hover {
  letter-spacing: 0.01em;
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
