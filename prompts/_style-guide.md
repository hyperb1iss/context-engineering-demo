# Image Generation Style Guide

**Project**: Context Engineering Presentation
**Aesthetic**: Orchestration Terminal (Mission Control meets Cyberpunk)

---

## Opening Prompt (Use Before Every Image Request)

```
You are generating images for a technical presentation about AI agent orchestration and context engineering. The aesthetic is "Orchestration Terminal" — a fusion of NASA mission control and cyberpunk aesthetics.

VISUAL DIRECTION:
- Dark, deep black backgrounds (#050508 to #0a0a0f)
- Neon accent colors punching through darkness:
  - Electric Purple (#e135ff) — primary accent
  - Neon Cyan (#80ffea) — highlights, data
  - Coral Pink (#ff6ac1) — secondary accent
  - Electric Yellow (#f1fa8c) — warnings, attention
- Grid patterns reminiscent of tactical displays
- Subtle scan lines and CRT glow effects
- Data visualization energy — flowing particles, connection lines
- Clean geometric shapes with soft glow halos
- Professional, cinematic quality — NOT generic tech imagery

MOOD:
- Confident, controlled power
- The feeling of orchestrating complex systems
- Technical precision with artistic flair
- Futuristic but grounded, not fantasy

AVOID:
- Generic stock photo aesthetics
- Literal robot/AI imagery
- Overly busy or cluttered compositions
- Bright white backgrounds
- Cliché tech visuals (floating screens, blue circuits)
- Anything that looks like generic AI art

TECHNICAL:
- 16:9 aspect ratio (1920x1080 presentation)
- High contrast for projection
- Text-free (we add text in code)
- Clean edges for compositing
```

---

## Slide-Specific Prompts

### Slide 00: Title Background

```
Abstract visualization of orchestrated intelligence. A central point of brilliant neon cyan light emanating controlled rays outward, connecting to smaller purple and coral nodes arranged in a deliberate pattern. Deep black void background with subtle grid lines. The composition suggests command and control — a maestro conducting an invisible orchestra. Cinematic, minimal, powerful. No text.
```

### Slide 01: The Problem

```
Visual metaphor for development chaos and wasted effort. Fragmented, disconnected geometric shapes in muted reds and grays, floating in disarray against deep black. Broken connection lines. A sense of entropy and disorder. The shapes should suggest incomplete work, false starts, abandoned paths. Moody, slightly ominous, but abstract — not literal. No humans, no computers.
```

### Slide 07: Research Swarm (Background Layer)

```
Abstract visualization of parallel agent work. 20+ small glowing orbs (mix of cyan and purple) arranged in organic flowing patterns, each with subtle motion trails. Thin connection lines between some orbs suggesting communication. A larger central node coordinates them. The composition should feel alive, like watching a hive mind at work. Deep black background with subtle grid. Beautiful, mesmerizing, technical. Particles should be small enough to not compete with overlaid UI elements.
```

### Slide 11: Implementation Success (Background Layer)

```
Triumphant visualization of completed work. Geometric shapes now perfectly aligned and connected, glowing with success green (#50fa7b) and cyan accents. A sense of completion, order, achievement. Clean architectural forms suggesting built systems. Subtle upward energy. The mood is "mission accomplished" — controlled celebration, not chaos. Deep black background. Should work as a subtle background layer behind dashboard UI.
```

### Slide 12: Before/After Comparison

**Left side (Traditional):**
```
Chaotic development visualization. Tangled red and orange lines going in circles, dead ends, backtracking arrows. Fragmented shapes. The visual feeling of "write → fail → debug → rewrite → repeat". Frustrated energy. Dark background with harsh red accents.
```

**Right side (Context-First):**
```
Clean, direct development visualization. A single elegant path from left to right, glowing cyan/green. Minimal, efficient, beautiful. The visual feeling of "research → write → done". Confident, smooth energy. Dark background with success green accents.
```

### Slide 15: Meta/Recursive

```
Abstract representation of recursion and self-reference. A visualization that contains a smaller version of itself, which contains an even smaller version. Concentric geometric frames or nested structures. Neon purple and cyan gradients. The feeling of looking into infinite mirrors or fractals. Mind-bending but elegant, not chaotic. Deep black background.
```

### Slide 17: Q&A / End

```
Calm, inviting abstract visualization. Soft glowing particles settling into rest position. The energy of completion and openness to questions. Gentle cyan glow, peaceful composition. Like the last notes of a symphony fading. Welcoming negative space. Deep black with soft gradients.
```

---

## Usage Notes

1. Generate at 1920x1080 or higher resolution
2. Request PNG with transparency if possible for compositing
3. These are background/accent images — UI overlays on top
4. May need to adjust opacity/blur for text readability
5. Test on projector/large screen for contrast
