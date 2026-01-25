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
A futuristic holographic interface floating in a dark space, showing interconnected
glowing nodes representing AI agents. Electric purple (#e135ff) and neon cyan (#80ffea)
color scheme. Abstract neural network visualization with flowing data streams.
Minimalist, clean, no text. Dark background (#0a0a0f). High contrast, volumetric
lighting, subtle particle effects. 16:9 aspect ratio, presentation hero image style.
No watermarks, no logos.
```

### 2. Research Swarm Visualization
```
Top-down view of 20+ glowing orbs (representing AI agents) spawning from a central
bright point, spreading outward in a starburst pattern. Each orb trails a colored
light stream - electric purple, neon cyan, coral, yellow, green. Dark background.
The orbs are at different stages of their journey, some near the center, others at
the edges researching different topics. Sci-fi holographic aesthetic. Abstract, no
text. Very wide aspect ratio (21:9). Ethereal, energetic mood.
```

### 3. Haven Architecture Diagram
```
Isometric technical diagram of a smart home system architecture. Central server hub
glowing with purple light, connected via glowing lines to 3 tablet/phone devices in
different rooms (living room, kitchen, bedroom). Above the server: Claude AI brain
icon. Below: Home Assistant logo area. MQTT message indicators flowing between devices.
Clean vector style, dark background (#0a0a0f), neon cyan and coral accent colors.
Technical but beautiful. No text labels (we'll add those). Blueprint aesthetic with
modern glow effects.
```

### 4. Zero Rework Comparison
```
Split screen comparison diagram. LEFT SIDE (red-tinted, chaotic): tangled arrows
showing "Write → Test → Fail → Debug → Rewrite" cycle, frustrated emoji vibes,
messy. RIGHT SIDE (green/cyan-tinted, clean): straight arrows showing
"Research → Specify → Write → Test → Pass" flow, checkmarks, organized.
Minimalist infographic style, dark background, high contrast. The left side should
feel stressful, the right side should feel zen. No text (we'll overlay). Abstract
representations of the workflows.
```

### 5. Distributed MCP Architecture
```
Futuristic network visualization showing a central "brain" node (server) connected
to multiple device nodes arranged in a circle. Each device node has smaller tool
icons orbiting it. Lines between nodes pulse with data. Color coding: server in
purple, devices in cyan, tool servers in coral. Holographic projection aesthetic,
floating in dark space. Clean, technical, beautiful. Wide aspect ratio. No text.
```

### 6. Browser Automation Flow
```
Sequential visualization of AI controlling a browser. 5 connected panels arranged
horizontally: 1) Voice wave icon 2) Brain thinking icon 3) Browser window with
highlighted element 4) Cursor clicking 5) Success checkmark. Flowing arrows connect
each panel. Neon cyan and coral colors on dark background. Clean, minimal,
infographic style. Abstract representations, no actual browser UI. Conveys the
"see → think → act" loop.
```

### 7. Stats Hero Image
```
Large glowing numbers floating in 3D space against a dark background. The numbers
"175K", "4.8K", "55+", and "0" arranged in a dynamic composition with subtle depth.
Each number has a different accent glow color (purple, cyan, green, coral). Particles
and light rays emanating from the numbers. Futuristic data visualization aesthetic.
Very clean, premium feel. The "0" should feel triumphant (zero rework). No other
text or labels.
```

### 8. Parallel Agents Implementation
```
Abstract visualization of 4 parallel work streams converging. Four vertical "lanes"
of flowing light/energy, each a different color (purple, cyan, coral, yellow),
running in parallel then merging at the bottom into a single unified stream (white/
bright). Represents parallel agents working simultaneously then combining results.
Futuristic, abstract, no icons or text. Vertical composition. Dark background with
the colored streams as the focus.
```

### 9. Knowledge Feedback Loop
```
Circular/spiral diagram showing continuous flow. Starting point labeled area flows
to "Decisions" area flows to "Tasks" area flows to "Implementation" area flows to
"Learnings" area which loops back to the start. Golden spiral or nautilus shell
inspiration. Glowing nodes at each stage, connected by flowing light paths.
Electric purple and neon cyan gradient. Dark background. Represents perpetual
improvement. Abstract, beautiful, no text.
```

### 10. Privacy Shield / Local Processing
```
A glowing shield icon in the center, with a house silhouette inside it. Around the
shield, abstract representations of data/voice waves trying to escape but being
contained within the shield boundary. Inside the shield: calm, organized, cyan glow.
Outside: chaotic, red-tinted, representing "the cloud" or external threats. Conveys
"private until spoken to" concept. Dark background, high contrast.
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
