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
| `audio: <url>` | any URL | none | Attaches an ambient audio track to this chapter |
| `mood: <mood>` | `calm` `focused` `reflective` `deep` | `calm` | Sets the default mood for all paragraphs in this chapter |
| `intensity: <n>` | `1` `2` `3` | `1` | Sets the default intensity for all paragraphs in this chapter |

A blank line after the directives begins the chapter body. Paragraphs are separated by blank lines.

---

## Per-paragraph annotations

A paragraph can override the chapter defaults with an annotation on its own line immediately before the paragraph text (no blank line between annotation and text):

```
{mood: deep, intensity: 3}
The paragraph text begins here. The annotation line is stripped before import.
```

**Annotation syntax:**
- `{mood: X}` — override mood only; intensity inherits from chapter
- `{intensity: Y}` — override intensity only; mood inherits from chapter
- `{mood: X, intensity: Y}` — override both (comma is optional)

Per-paragraph annotations shape the **derived chapter mood**. The reader computes the chapter's effective mood by taking the dominant mood across all its paragraphs. Annotating a minority of paragraphs with a different mood won't change the chapter mood — but annotating most of them will. This is how paragraph-level tagging drives audio behavior indirectly.

---

## Mood guide

| Mood | Audio character | Volume curve | Use for |
|------|----------------|-------------|---------|
| `calm` | Quiet, peripheral | Nearly flat (±5%) | Introductory material, gentle pacing |
| `focused` | Firm, analytical floor | Tracks density (+12% at 3) | Dense or technical content |
| `reflective` | Receding — *quieter at higher intensity* | **Inverted** (−8% at 3) | Contemplative or introspective passages |
| `deep` | Wide, meditative | Amplified (+22% at 3) | Immersive or peak-depth material |

> **Reflective is intentionally inverted**: intensity 3 produces *quieter* audio than intensity 1,
> leaving more mental space for the reader to think.

---

## Intensity guide

| Intensity | Meaning |
|-----------|---------|
| `1` | Light — introductory or transitional |
| `2` | Moderate — average density (the 1.0 baseline for all mood curves) |
| `3` | Dense — complex or climactic content |

---

## Effective volume table

The actual playback volume produced by each mood + intensity combination:

| | intensity 1 | intensity 2 | intensity 3 |
|--|--|--|--|
| **calm** | 0.33 | 0.35 | 0.37 |
| **focused** | 0.44 | 0.50 | 0.56 |
| **reflective** | 0.42 | 0.40 | 0.37 |
| **deep** | 0.47 | 0.60 | 0.73 |

Key contrasts to design for:
- **calm/1 → deep/3**: 0.33 → 0.73, a 2.2× increase — maximum contrast for a build toward climax
- **focused/2 → focused/3**: 0.50 → 0.56 — subtle density signal
- **reflective/1 → reflective/3**: 0.42 → 0.37 — the inversion: denser text quiets the field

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
