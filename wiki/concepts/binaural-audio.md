---
title: Binaural Audio
category: concept
created: 2026-04-12
updated: 2026-04-12
sources: [raw/articles/test-audio.md, mobile_app/CLAUDE.md]
tags: [audio, binaural, focus, expo-av]
confidence: low
---

## Definition

Binaural audio uses slightly different frequencies in each ear to create a perceived "beat" that may influence brainwave activity. In NeuroFocus, binaural rhythms are positioned as a focus aid paired with deliberate reading.

## Three Audio Modes

The system defines three curated soundscape presets, not procedurally generated audio:

| Mode | Character | Use Case |
|------|-----------|----------|
| **Focus** | Stable, analytical | Active comprehension, note-taking |
| **Story** | Emotional, narrative | Immersive fiction, poetry |
| **Deep** | Meditative, sub-bass | Sustained [[wiki/concepts/deep-reading]], contemplation |

## Technical Implementation

- Audio state is driven by paragraph [[wiki/concepts/mood-intensity]] metadata, not Markov chains
- Playback via `expo-av` — chosen over `react-native-track-player` because background playback is not yet required ([test-audio](raw/articles/test-audio.md))
- Each chapter may have an `audio_url` for ambient sound
- The `useChapterAudio` hook manages load/play/pause/stop lifecycle

## Relationship to Other Concepts

- [[wiki/concepts/focused-attention]] is the cognitive state binaural audio aims to support
- [[wiki/concepts/silence]] is the paradoxical complement — binaural audio creates a "sonic silence"
- [[wiki/concepts/mood-intensity]] drives which audio mode is active for each paragraph
- [[wiki/concepts/biological-manuscript]] — audio modulates the physiological state during the inscription process

## Current State

Audio is currently chapter-level only: one `audio_url` per chapter plays ambient sound during reading. The paragraph-level mood-driven audio switching is **not yet implemented** — it's the architectural aspiration documented in CLAUDE.md but not yet built.

## Open Questions

- What evidence base supports binaural effectiveness for reading specifically? Current source is a single low-confidence test note. [UNVERIFIED]
- When will paragraph-level audio transitions be implemented? This is the gap between the current chapter-level audio and the three-mode vision.
- Should binaural audio be opt-in or default? Some readers may find it distracting.
