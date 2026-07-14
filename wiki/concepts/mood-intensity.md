---
title: Mood and Intensity
category: concept
created: 2026-04-12
updated: 2026-04-12
sources: [mobile_app/src/types/book.ts, mobile_app/supabase/seed.sql, mobile_app/CLAUDE.md]
tags: [content-model, mood, intensity, audio, metadata]
confidence: high
---

## Definition

Mood and intensity are per-paragraph metadata fields that encode the emotional and cognitive character of each text segment. They form the bridge between content and audio experience.

## Schema

Every `Paragraph` in the content model carries:

```
mood: string     — calm | focused | reflective | deep
intensity: number — 1 (gentle) | 2 (engaged) | 3 (immersive)
```

## Mood Values

| Mood | Character | Audio mapping (planned) |
|------|-----------|------------------------|
| `calm` | Resting, receptive | Ambient, low-frequency |
| `focused` | Active attention, analytical | Stable binaural beat, clear |
| `reflective` | Contemplative, connecting ideas | Warm mid-tones, spacious |
| `deep` | Meditative, somatic | Sub-bass, minimal, [[wiki/concepts/silence]]-adjacent |

## Intensity Scale

- **1**: Gentle entry point. Invites [[wiki/concepts/slow-reading]].
- **2**: Engaged state. Reader is active, paragraphs have more density.
- **3**: Peak immersion. Maps to [[wiki/concepts/deep-reading]]. Highest audio expressiveness.

## Relationship to Other Concepts

- [[wiki/concepts/binaural-audio]] consumes mood/intensity to select soundscape parameters
- [[wiki/concepts/deep-reading]] corresponds to `deep` mood at intensity 3
- [[wiki/concepts/focused-attention]] corresponds to `focused` mood at intensity 2
- [[wiki/concepts/biological-manuscript]] — mood/intensity is the digital encoding of what the manuscript records somatically

## Current Implementation

- Supabase `paragraphs` table stores `mood` (text) and `intensity` (int)
- `import-book.mjs` defaults all paragraphs to `mood: calm`, `intensity: 1`
- Custom values must be set manually in Supabase after import
- **Audio does not yet consume mood/intensity** — chapter-level audio is the current state

## Open Questions

- Should mood/intensity be author-assigned in markdown or auto-derived from text analysis?
- Is the 4-mood taxonomy sufficient, or should it expand (e.g., `urgent`, `playful`)?
- Should the reader UI visually indicate mood transitions (subtle background shifts)?
