# Context Engineering Demo - Development Plan

## Current Status
- ✅ 18 slides created
- ✅ ConversationPlayer with autoplay and auto-scroll
- ✅ 8-Phase Workflow slide with detailed examples
- ✅ Problem slide with noob conversation mock
- ✅ Modular conversation data files
- ✅ Optimized for 4K presentation

## Outstanding Work

### New Slides Needed

#### 1. Agent Browser Validation Slide
Show how to use agent-browser to visually verify work in real-time.

**Content:**
- Live steering example: "let me check how that looks"
- Screenshot → analyze → iterate loop
- Visual verification workflow
- Demo: building UI and checking in browser

#### 2. Codex Cross-Check Slide
Show Codex MCP integration for parallel code review.

**Content:**
- The Codex Hybrid Orchestration pattern from case study
- Claude + Codex running in parallel
- Background task code review while implementing
- Cross-verification workflow

#### 3. CLAUDE.md Best Practices Slide
**TODO: Add slide about creating effective CLAUDE.md files**
- Project conventions
- Tool preferences
- Safety boundaries (Sacred Boundaries pattern)
- How context injection works at session start

---

## Image Assets Needed

### Research: SOTA Image Generation (GPT-5.2)

**Key Techniques ([OpenAI Cookbook](https://cookbook.openai.com/examples/gpt-5/gpt-5-2_prompting_guide)):**
- **CTCO Framework**: Context, Task, Constraints, Output
- **Structure**: "Subject, medium, style, lighting, framing, mood, palette"
- **Explicit exclusions**: "no watermark, no text unless specified"
- **Iterative refinement**: Start simple, add detail in follow-ups

**For Technical Diagrams ([Eraser DiagramGPT](https://www.eraser.io/ai/architecture-diagram-generator)):**
- List structural components first
- Define hierarchical groupings
- Specify connections between components
- Use specialized tools (Eraser, Miro, Visily) for precise control

---

## Image Prompts for GPT-5.2

### 1. Title Slide Hero
```
Context: Create a cinematic hero slide image in the “Orchestration Terminal” aesthetic (NASA mission control + cyberpunk) with deep black background (#050508–#0a0a0f), subtle grid/scanlines/CRT glow, and premium data‑viz energy.
Task: Depict a futuristic holographic AI-orchestration interface: a central cluster of interconnected glowing nodes (AI agents) with branching connection lines and flowing data streams, rendered as an abstract neural network in 3D space.
Constraints: Text-free; no logos/watermarks; avoid stock-photo look, literal robots, clutter, bright whites, floating UI screens, or generic blue circuit boards; use neon accents primarily Electric Purple #e135ff and Neon Cyan #80ffea with soft glow halos, high contrast, volumetric lighting, subtle particles.
Output: One 16:9 presentation hero image, clean geometric composition, sharp focus with controlled bloom and cinematic depth.
```

### 2. Research Swarm Visualization
```
Context: Wide cinematic visualization in the “Orchestration Terminal” aesthetic on deep black (#050508–#0a0a0f) with subtle grid/scanlines/CRT glow and energetic particles.
Task: Show a top-down starburst event where 20+ glowing orbs (AI agents) originate from a single intense central point and radiate outward; each orb leaves a distinct luminous trail indicating direction and momentum, with agents at varied distances (some near center, some near edges) to imply parallel exploration.
Constraints: Text-free; no logos/watermarks; abstract sci‑fi holographic look (not literal planets); avoid clutter and bright white backgrounds; color trails must include Electric Purple #e135ff, Neon Cyan #80ffea, Coral Pink #ff6ac1, Electric Yellow #f1fa8c, Success Green #50fa7b; maintain clean negative space and high contrast.
Output: One ultra-wide 21:9 image with a clear central focal point, crisp trails, subtle volumetric glow, and an ethereal energetic mood.
```

### 3. Haven Architecture Diagram
```
Context: Technical architecture slide illustration in “Orchestration Terminal” style: dark background (#0a0a0f), blueprint-meets-cyberpunk, subtle grid, scanlines, soft CRT glow, premium vector/isometric clarity.
Task: Create an isometric smart-home system diagram: a central glowing server hub (purple) connected via luminous lines to three device endpoints (tablet/phone silhouettes) placed in distinct isometric room vignettes (living room, kitchen, bedroom). Include animated-feel message flow indicators along the lines to suggest MQTT traffic (small pulses/dots moving). Reserve two icon placeholder zones: above the server a simplified “AI brain” emblem placeholder; below the server a rectangular badge placeholder for a “Home Assistant” mark (placeholders only, no real logos).
Constraints: No text labels; no actual brand logos; avoid photoreal interiors—use minimal geometric room cues; keep composition clean and readable; accent colors Neon Cyan #80ffea and Coral Pink #ff6ac1 with purple core glow #e135ff; no clutter, no bright whites.
Output: One 16:9 isometric diagram illustration with crisp lines, controlled neon bloom, and a polished technical-cinematic finish.
```

### 4. Zero Rework Comparison
```
Context: Infographic comparison slide in “Orchestration Terminal” aesthetic with deep black background (#050508–#0a0a0f), subtle grid/scanlines, high contrast, clean geometry.
Task: Design a split-screen workflow comparison: LEFT half conveys chaos and rework with tangled looping arrows, jittery scribble-like paths, warning symbols, and stressed visual energy; RIGHT half conveys calm efficiency with straight aligned arrows, orderly nodes, and success indicators (checkmark shapes). Use abstract iconography only (no words).
Constraints: Text-free; no emojis; avoid clutter while still making left feel messy; left color mood red/magenta-tinted with harsh glow, right mood cyan/green-tinted with smooth glow; maintain clear vertical split and balanced composition; no logos/watermarks; no bright white backgrounds.
Output: One 16:9 minimalist infographic image where the emotional contrast (stress vs zen) is immediately legible without text.
```

### 5. Distributed MCP Architecture
```
Context: Premium network-orchestration visualization in “Orchestration Terminal” style: dark space (#050508–#0a0a0f), subtle grid/scanlines, CRT glow, cinematic data-viz particles.
Task: Depict a central “brain/server” node (dominant, purple glow) connected to multiple device nodes arranged in a clean circular ring; around each device node, show smaller orbiting tool glyphs (simple geometric tool icons) to imply capabilities. Connection lines should pulse with traveling light packets to suggest live data flow.
Constraints: Text-free; no logos/watermarks; avoid literal brains/robots—use abstract node shapes; color coding: server purple (#e135ff), devices cyan (#80ffea), tool servers/capabilities coral (#ff6ac1); keep composition uncluttered with strong hierarchy and negative space; avoid generic blue circuitry.
Output: One wide (16:9 or wider) holographic projection-style image with crisp nodes, subtle motion cues, and controlled neon bloom.
```

### 6. Browser Automation Flow
```
Context: Clean process infographic in “Orchestration Terminal” aesthetic on deep black (#050508–#0a0a0f) with subtle grid/scanlines and soft CRT glow.
Task: Create a horizontal 5-panel sequence illustrating an AI “see → think → act” loop using abstract icons: (1) voice waveform symbol, (2) thinking/processing node cluster, (3) simplified browser-window frame with a highlighted target element (abstract rectangle highlight, not real UI), (4) cursor/hand click symbol, (5) success state with a checkmark badge. Connect panels with flowing arrows or light paths that imply progression.
Constraints: No text; no real browser UI, no brand marks; minimalist geometric icon style; neon palette emphasizing Neon Cyan #80ffea and Coral Pink #ff6ac1 with subtle purple accents; maintain consistent stroke weights, spacing, and alignment; avoid clutter and bright whites.
Output: One 16:9 (or wide) infographic image with five clearly separated panels, readable at slide distance, premium glow and high contrast.
```

### 7. Stats Hero Image
```
Context: Data-metrics hero visual in “Orchestration Terminal” style: deep black background (#050508–#0a0a0f), subtle grid/scanlines, cinematic particles and light rays, premium 3D glow.
Task: Render four large 3D numeric figures as the sole typography elements: “175K”, “4.8K”, “55+”, and “0”, arranged in a dynamic but balanced composition with depth layering and subtle perspective. Make each number emit a distinct neon halo: purple, cyan, green, and coral respectively; ensure the “0” reads as triumphant and celebratory (stronger glow, upward light rays, confident placement).
Constraints: No other text, labels, logos, or watermarks; avoid clutter; keep numbers crisp and legible with controlled bloom (no overblown whites); maintain cinematic contrast and clean negative space.
Output: One 16:9 premium metrics image with floating 3D numbers, subtle particle field, and polished neon lighting.
```

### 8. Parallel Agents Implementation
```
Context: Abstract parallelization concept slide in “Orchestration Terminal” aesthetic with deep black background (#050508–#0a0a0f), subtle grid/scanlines, soft CRT glow, cinematic energy.
Task: Visualize four parallel work streams as four vertical lanes of flowing light/energy running top-to-bottom, each lane a distinct neon color (Electric Purple #e135ff, Neon Cyan #80ffea, Coral Pink #ff6ac1, Electric Yellow #f1fa8c). Near the lower third, have the four lanes converge smoothly into one unified brighter stream (near-white but not pure white; slightly tinted) to represent synthesis.
Constraints: No icons, no text, no logos; keep composition minimal with strong symmetry and clear convergence; avoid clutter and harsh whites; include subtle particles/connection filaments to enhance data-viz feel.
Output: One vertical composition (e.g., 9:16 or poster-like) with the colored streams as the primary focal element and a clean, premium glow finish.
```

### 9. Knowledge Feedback Loop
```
Context: Continuous improvement loop visual in “Orchestration Terminal” style: deep black (#050508–#0a0a0f), subtle grid/scanlines, CRT glow, elegant data-viz lighting.
Task: Create a circular spiral/nautilus-inspired flow diagram without text: a golden-spiral-like path made of glowing segments and nodes that clearly indicates cyclical progression and return to start. Place distinct glowing nodes at key waypoints (5–6 nodes) and connect them with a smooth luminous path; use an Electric Purple #e135ff to Neon Cyan #80ffea gradient along the flow to imply evolution over time.
Constraints: Text-free; no arrows with labels; avoid clutter; keep the spiral readable and centered with ample negative space; no logos/watermarks; maintain premium cinematic glow without bright white background.
Output: One 16:9 abstract spiral-loop diagram image with clear directional flow implied by lighting, node intensity, and gradient progression.
```

### 10. Privacy Shield / Local Processing
```
Context: Security/privacy concept slide in “Orchestration Terminal” aesthetic: deep black background (#050508–#0a0a0f), subtle grid/scanlines, CRT glow, high-contrast cinematic lighting.
Task: Illustrate a central glowing shield emblem containing a simplified house silhouette; inside the shield, show calm ordered cyan energy (smooth waves, tidy particles). Outside the shield boundary, show chaotic red-tinted signals (no text) such as jagged waveforms, scattered particles, and fragmented lines pressing toward the shield but contained/deflected at the perimeter.
Constraints: Text-free; no logos/watermarks; avoid literal cloud icons—use abstract “external threat” energy; keep composition clean with strong central focus; color contrast: inside cyan/green calm (#80ffea / #50fa7b), outside red/magenta chaos (tinted toward coral/pink #ff6ac1 but darker); no bright white backgrounds.
Output: One 16:9 security hero image with a crisp shield boundary, clear inside-vs-outside contrast, and premium neon glow.
```

---

## Coded Animations / SVG Diagrams

Some visuals are better built as animated React components:

### 1. Agent Spawn Animation (React + Motion)
- Particles spawn from center
- Each particle is an "agent" with a label
- They fly outward to different research topics
- Progress indicators show completion
- Already have the pattern in Workflow slide

### 2. Conversation Flow Animation
- Messages appearing in sequence
- Tool use expanding/collapsing
- Thinking indicators
- Already implemented in ConversationPlayer

### 3. Architecture Diagram (SVG + Animation)
- Interactive Haven architecture
- Hover states showing data flow
- Animated MQTT message indicators
- Could be a dedicated slide component

### 4. Token Counter Animation
- Numbers counting up
- Research: 175K lines
- Code: 4,860 lines
- Tests: 55+
- Rework: 0 (dramatic pause, then confetti)

---

## Slides to Update

### Problem Slide (01)
- ✅ Noob conversation working
- ✅ Auto-scroll implemented
- Consider: Add more "and make it pretty!!" humor

### Workflow Slide (03)
- ✅ Detailed examples in each phase
- Consider: Make the active phase more dramatic

### Implementation Slide (11)
- Add animated stats counter
- Show git commit timeline
- Parallel agent visualization

### ROI Slide (13)
- Add the stats hero image
- Animate the numbers

---

## New Conversation Data Needed

### agent-browser validation conversation
```typescript
// In src/data/conversations/tools.ts
export const agentBrowserConversation: ConversationMessage[] = [
  // User: "check how the slide looks"
  // Tool: agent-browser screenshot
  // Assistant: analyzes, suggests fixes
  // Tool: agent-browser click to interact
  // Continue iteration...
];
```

### Codex cross-check conversation
```typescript
// Show Codex MCP being used in parallel
export const codexCrossCheckConversation: ConversationMessage[] = [
  // Main agent working on implementation
  // Background: Codex reviewing code
  // Results come back with suggestions
  // Agent incorporates feedback
];
```

### CLAUDE.md setup conversation
```typescript
// Show creating/improving CLAUDE.md
export const claudeMdConversation: ConversationMessage[] = [
  // User asks about CLAUDE.md best practices
  // Tool use to read existing
  // Suggestions for improvements
  // Nova personality example
];
```

---

## Technical Notes

### Image Generation Workflow
1. Write prompts using CTCO framework
2. Generate with GPT-5.2 / gpt-image-1.5
3. Iterate with follow-up refinements
4. Export at 4K resolution (3840x2160 or appropriate aspect ratio)
5. Optimize for web (WebP format, reasonable file size)
6. Place in `public/images/`

### For Technical Diagrams
- Consider using Eraser DiagramGPT for precise architecture diagrams
- Or build as animated React/SVG components
- Hybrid approach: AI generates base, we animate in code

---

## Priority Order

### Phase 1: Core Slides (This Session)
1. ✅ Fix spacing issues
2. ✅ Speed up ConversationPlayer
3. ✅ Add detailed workflow examples
4. Add agent-browser slide
5. Add Codex cross-check slide

### Phase 2: Images
1. Generate hero images with GPT-5.2
2. Create stats animation
3. Build architecture diagram component

### Phase 3: Polish
1. Add CLAUDE.md best practices slide
2. Create more conversation examples
3. Final spacing/typography pass
4. Test at 4K

---

## Sources

- [OpenAI GPT-5.2 Prompting Guide](https://cookbook.openai.com/examples/gpt-5/gpt-5-2_prompting_guide)
- [GPT-Image-1.5 Prompting Guide](https://cookbook.openai.com/examples/multimodal/image-gen-1.5-prompting_guide)
- [Eraser DiagramGPT](https://www.eraser.io/ai/architecture-diagram-generator)
- [GLM-Image Guide](https://ghost.codersera.com/blog/glm-image-complete-guide/)
- [4o Image Generation Guide](https://www.promptingguide.ai/guides/4o-image-generation)

---

*Last updated: 2026-01-24*
