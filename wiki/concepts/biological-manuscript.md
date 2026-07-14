---
title: The Biological Manuscript
category: concept
created: 2026-04-12
updated: 2026-04-12
sources: [mobile_app/src/mocks/bookMock.ts, mobile_app/CLAUDE.md]
tags: [somatic, memory, reading, design-system]
confidence: medium
---

## Definition

The Biological Manuscript is a dual concept in NeuroFocus:

1. **As reading philosophy**: "the record your nervous system keeps of every encounter with language. It is written in attention, revised by memory, and read back in dreams" ([The Weight of Attention, p-5](mobile_app/src/mocks/bookMock.ts))
2. **As design system codename**: the visual language of the entire product — tonal layering, organic colors, no pure black, heartbeat easing curves

## The Somatic Reading Record

The concept posits that reading creates a physiological inscription beyond conscious memory:

- Written through [[wiki/concepts/focused-attention]] — the quality of attention determines the depth of inscription
- The body "registers what the mind skims over" — rhythm, pacing, and emotional texture leave physical traces
- [[wiki/concepts/deep-reading]] at intensity 3 creates the deepest inscriptions
- This record persists and resurfaces involuntarily (in dreams, in sudden recognitions)

## As Design System

The metaphor extends into visual and interaction design:

- **No 1px borders** — tonal layering only, like organic tissue rather than mechanical grids
- **No pure black** — `on-surface` (#30332f) mimics natural surfaces
- **Heartbeat easing**: `cubic-bezier(0.4, 0, 0.2, 1)` — animations that feel alive
- **Glassmorphism**: `backdrop-blur(22px)` — depth through translucency, not sharp edges
- **Typography**: Parastoo (display) for organic warmth; sans for readability

## Relationship to Other Concepts

- [[wiki/concepts/deep-reading]] is the process that writes the biological manuscript
- [[wiki/concepts/focused-attention]] determines the quality of what gets written
- [[wiki/concepts/mood-intensity]] is the digital approximation of the manuscript's emotional layers
- [[wiki/concepts/binaural-audio]] modulates the physiological state during inscription

## Open Questions

- How literally should the design system embody the manuscript metaphor? (Paper textures? Ink-like animations?)
- Should the reading stats screen reference this concept explicitly — "Your biological manuscript: 47 hours inscribed"?
