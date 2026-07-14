# Content Authoring Guide

Add books to NeuroFocus by writing markdown files and importing them into Supabase.

## Setup (once)

Create `mobile_app/.env.local`:

```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Get the service role key from: Supabase Dashboard → Settings → API → `service_role` (secret).  
This file is gitignored. Do not commit it.

---

## Book format

```markdown
---
id: book-slug
title: Book Title
---

## Chapter: First Chapter Title

First paragraph — inherits chapter defaults (calm, intensity 1).

Second paragraph.

## Chapter: Dense Analytical Chapter
audio: https://example.com/ambient-track.mp3
mood: focused
intensity: 3

This chapter is dense, analytical content — all paragraphs at focused/3.

Another paragraph, also focused/3.

## Chapter: Mixed Chapter
mood: reflective
intensity: 1

{mood: deep, intensity: 3}
This paragraph breaks from the chapter default — explicitly deep/3.

Back to the chapter default of reflective/1.

{mood: calm}
This paragraph overrides only the mood — intensity stays at the chapter default of 1.
```

---

## Chapter directives

Each chapter heading (`## Chapter: Title`) can be followed by any combination of directive lines before the first blank line. Directives can appear in any order.

| Directive | Values | Default | Effect |
|-----------|--------|---------|--------|
| `audio: <url>` | any URL | none | Attaches the chapter's narration/ambient track |
| `audio-reduced: <url>` | any URL | none | Pre-filtered variant played when Reduce Load is on |
| `mood: <mood>` | `calm` `focused` `reflective` `deep` | `calm` | Default mood for all paragraphs in this chapter |
| `intensity: <n>` | `1` `2` `3` | `1` | Default intensity for all paragraphs in this chapter |
| `pacing: <p>` | `slow` `moderate` `fast` | none | Default rhythm for all paragraphs — drives crossfade duration |

A blank line after the directives begins the chapter body. Paragraphs are separated by blank lines.

If `audio-reduced` is absent, Reduce Load falls back to a playback-rate proxy (0.82×) on the main track.

---

## Per-paragraph annotations

A paragraph can override the chapter defaults with an annotation on its own line immediately before the paragraph text (no blank line between annotation and text):

```
{mood: deep, intensity: 3, pacing: slow}
The paragraph text begins here. The annotation line is stripped before import.
```

**Annotation syntax** — every field is independent; anything you omit inherits the chapter default:
- `{mood: X}` — mood only
- `{intensity: Y}` — intensity only
- `{pacing: Z}` — pacing only
- `{transition}` — bare flag, marks an explicit scene boundary
- `{mood: X, intensity: Y, pacing: Z, transition}` — any combination (commas optional)

### Why `pacing` and `transition` matter

These two fields are what make the audio react **paragraph by paragraph** rather than chapter by chapter. Without them the scene engine still runs, but flat.

**`pacing`** sets how long the crossfade takes when the scene changes here:

| pacing | crossfade | use for |
|---|---|---|
| `slow` | 6000 ms | contemplative passages — the field drifts, never cuts |
| `moderate` | 3000 ms | ordinary narrative rhythm (also the fallback when unset) |
| `fast` | 1200 ms | propulsive or urgent text — the field snaps |

**`transition`** marks a deliberate scene boundary. Normally a mood change must hold for **two consecutive paragraphs** before the audio commits — this filters out one-off anomalies. A paragraph marked `{transition}` bypasses that threshold and switches immediately.

Use it where the text itself turns: a scene break, a shift in vantage, the sentence where the argument reverses. Do not use it for every mood change, or the stabiliser stops doing its job.

### How paragraph annotations reach the audio

Two separate paths, and they behave differently:

1. **Scene audio** (the ambient layer) reads paragraph data **live** as you scroll. `mood`, `intensity`, `pacing`, `transition` on *this* paragraph shape what you hear *right now*.
2. **Chapter audio** (the narration track) uses the **derived chapter profile** — the dominant mood across all paragraphs and the rounded average intensity. Annotating a minority of paragraphs will not move it; annotating most of them will.

This is why the dry-run prints both the per-paragraph overrides and the derived effective profile.

---

## Mood guide

| Mood | Sonic character | Use for |
|------|----------------|---------|
| `calm` | Minimal spectral activity, slow modulation | Introductory material, gentle pacing |
| `focused` | Stable masking layer, supports sustained attention | Dense or technical content |
| `reflective` | Receding background, leaves room to think | Contemplative or introspective passages |
| `deep` | Broad spectral texture, meditative density | Immersive or peak-depth material |

Each mood maps to its own looping scene asset. Changing mood crossfades between assets — that is the audible event.

---

## Intensity guide

| Intensity | Meaning |
|-----------|---------|
| `1` | Light — introductory or transitional |
| `2` | Moderate — average density |
| `3` | Dense — complex or climactic content |

---

## Volume: the Stable-Volume Principle

**Volume does not encode meaning.** Every mood plays at the same level (`0.4`), and every intensity multiplier is `1.0`. Turning up the volume is not how the system says "this passage is intense."

Scene difference is meant to come from **texture, timbre and spectral density** — not loudness. The structure for per-intensity variation exists in the code (`INTENSITY_VOLUME_CURVES` in `src/lib/mood.ts`), but every value is deliberately `1.0` until real clinical audio assets exist.

Practical consequence for you as an author: **`intensity` currently changes nothing audible.** Annotate it honestly anyway — it is recorded, it feeds the derived chapter profile, and it becomes load-bearing the moment the multi-layer mixer lands. What *is* audible today is `mood` (which asset plays), `pacing` (how long the crossfade takes) and `transition` (whether the switch is immediate).

---

## Importing

Preview what will be imported (no writes):

```
node scripts/import-book.mjs content/my-book.md --dry-run
```

Import for real:

```
node scripts/import-book.mjs content/my-book.md
```

### Reading the dry-run output

For each chapter the dry-run prints:

```
3. "The Density of Thought" — 4 paragraphs [audio]
   chapter default: mood=focused  intensity=3
   audio: https://...
   effective: mood=focused  intensity=3  volume=56%
```

And for chapters where paragraph overrides shift the result:

```
4. "What Stillness Reveals" — 4 paragraphs [audio]
   chapter default: mood=reflective  intensity=1
   paragraph overrides: 1 of 4
     p3: mood=reflective  intensity=3
   effective: mood=reflective  intensity=2  volume=40%
   ⚠ effective differs from default: intensity 1 → 2
```

**What each line means:**

| Line | What it represents |
|------|--------------------|
| `chapter default` | The `mood:` / `intensity:` directives you wrote on the chapter heading — or `calm`/`1` if omitted |
| `paragraph overrides` | Paragraphs whose `{mood:, intensity:}` annotation differs from the chapter default |
| `effective` | What the app actually uses: dominant paragraph mood + rounded average intensity → final volume |
| `⚠ effective differs from default` | The authored default and the derived result diverge — the chapter will play at a different profile than the heading suggests |

The warning is not an error. It is editorial information: if the divergence is intentional, ignore it. If it is surprising, adjust the paragraph annotations or the chapter directive to bring them into agreement.

---

## Re-importing

Running the import again on the same book ID **replaces** all chapters and paragraphs. Edit the markdown source and re-run.

Chapter IDs are deterministic (`{book-id}-ch-{index}`), so reader progress and audio position are preserved as long as chapter order stays the same.

---

## Validation

The importer validates and collects all errors before writing anything. Common errors:

- Missing or malformed frontmatter (`id`, `title` required)
- `mood` value not in `calm | focused | reflective | deep`
- `intensity` value not in `1 | 2 | 3`
- Empty `audio:` directive
- Chapter with no paragraphs
- Bad mood/intensity value inside a paragraph `{...}` annotation

Fix errors and re-run — the import is atomic (all or nothing per run).
