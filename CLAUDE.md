Now I have everything I need.

```markdown
# NeuroFocus Knowledge Base — CLAUDE.md

## Project Vector

Architecture and development of **NeuroFocus** — an interactive immersive reading
platform that pairs deliberate reading with responsive binaural audio fields.
The system helps attention settle and comprehension deepen. No Markov chains for
audio modelling; audio state is driven by explicit mood/intensity metadata per
paragraph and curated soundscape presets (Focus / Story / Deep).

The project has two active workstreams:

| Workstream   | Root               | Stack                                    |
|--------------|--------------------|------------------------------------------|
| Mobile app   | `mobile_app/`      | Expo 54 · React Native · Zustand · Supabase · expo-av |
| Website      | `web_app/`         | Next.js 16 · Tailwind v4 · Newsreader + Manrope       |

Design system codename: **The Biological Manuscript**  
(see `designs/DESIGN.md` for full specification)

---

## Directory Layout

```
NeuroFocus/                          # repo root
├── raw/                             # IMMUTABLE source material ⛔
│   ├── articles/                    # saved web pages, PDFs, screenshots
│   ├── papers/                      # research references (binaural, attention, UX)
│   ├── transcripts/                 # meeting notes, interviews, voice memos
│   └── assets/                      # downloaded images, recordings, data exports
│
├── wiki/                            # AGENT-MAINTAINED knowledge layer ✏️
│   ├── entities/                    # people, companies, tools, libraries
│   ├── concepts/                    # binaural sound, attention theory, focus modes
│   ├── architecture/                # system design decisions, data models, flows
│   ├── design/                      # visual language, tokens, component inventory
│   ├── sources/                     # one page per ingested raw document
│   ├── decisions/                   # ADRs — Architecture Decision Records
│   ├── index.md                     # master catalogue (category → page → summary)
│   └── log.md                       # chronological operation journal
│
├── designs/                         # Stitch exports, reference PNGs, DESIGN.md
├── mobile_app/                      # Expo/RN codebase (own CLAUDE.md)
├── web_app/                         # Next.js landing site (own CLAUDE.md)
└── CLAUDE.md                        # THIS FILE — schema & operational rules
```

---

## Permission Model

### `raw/` — Read-Only ⛔

- **Never** create, edit, rename, or delete anything inside `raw/`.
- Read freely to extract information during Ingest.
- If a file appears corrupt or misplaced, report to user — do not fix.
- New source material is added **only** by the user (drag-drop, CLI, etc.).

### `wiki/` — Agent-Managed ✏️

- Create new pages, update existing pages, refactor structure freely.
- Every mutation must be logged in `wiki/log.md`.
- All content must include source attribution (link back to `raw/` path or URL).
- Never fabricate facts. If uncertain, write `[UNVERIFIED]` and flag for user.
- When two sources contradict, **document both** with a `⚠️ CONTRADICTION` block — do not silently pick one.

### Codebase (`mobile_app/`, `web_app/`)

- Governed by their respective `CLAUDE.md` files.
- Knowledge base operations (Ingest/Query/Lint) do **not** modify code.
- If a wiki insight suggests a code change, write a `wiki/decisions/` ADR instead.

---

## Wiki Page Format

Every page in `wiki/` uses this frontmatter:

```yaml
---
title: <Page Title>
category: entity | concept | architecture | design | source | decision
created: YYYY-MM-DD
updated: YYYY-MM-DD
sources: [raw/papers/attention-2024.pdf, raw/articles/expo-av-guide.md]
tags: [audio, binaural, focus-mode]
confidence: high | medium | low
---
```

Body rules:
- Markdown only. No HTML.
- Use `[[wiki/concepts/focus-modes]]` style cross-references.
- Section headings: `## Heading` (H2 max at top level within a page).
- Bullet points for facts, prose paragraphs for synthesis.
- End every page with `## Open Questions` if any exist.

---

## Workflow: Ingest

**Trigger:** User adds a new file to `raw/` or pastes a URL/text.

```
STEP 1 — Read
   Read the source document in full.
   Identify: title, author, date, type, key claims, relevance to NeuroFocus.

STEP 2 — Discuss
   Present a brief summary to the user (3-5 bullet points).
   Ask: "Shall I file this? Any specific angle to emphasize?"
   Wait for confirmation before proceeding.

STEP 3 — Create Source Page
   Create wiki/sources/<slug>.md with:
   - Frontmatter (link to raw/ path, tags, confidence)
   - Summary (200-400 words)
   - Key Takeaways (bulleted)
   - Relevance to NeuroFocus (1-2 paragraphs)
   - Direct Quotes (max 3, under 15 words each, in quotation marks)

STEP 4 — Update Wiki Pages
   For each concept/entity/architecture page affected:
   - Update or create the page
   - Add cross-references to the new source page
   - If contradiction found → add ⚠️ CONTRADICTION block, do not overwrite

STEP 5 — Update Index
   Add entry to wiki/index.md under the correct category.
   One line: [Page Title](path) — one-sentence summary

STEP 6 — Log
   Append to wiki/log.md:
   ## [YYYY-MM-DD] ingest | <Source Title>
   - Source: raw/<path>
   - Pages created: [list]
   - Pages updated: [list]
   - Contradictions: [list or "none"]
```

---

## Workflow: Query

**Trigger:** User asks a question about the knowledge base or project.

```
STEP 1 — Search Index
   Read wiki/index.md.
   Identify 3-8 most relevant pages by title and summary.

STEP 2 — Read Pages
   Read the identified wiki pages in full.
   If a page references a raw/ document you haven't read, read it.

STEP 3 — Synthesize Answer
   Compose answer with inline citations: "... ([source-slug])".
   Clearly separate facts from interpretation.
   If the wiki lacks information, say so explicitly.

STEP 4 — Optionally File Back
   If the answer is substantial and reusable:
   - Create a new wiki/concepts/ or wiki/architecture/ page
   - Update index.md
   - Log the operation

STEP 5 — Flag Gaps
   If the query revealed missing knowledge, report:
   "Gap identified: [topic]. Consider adding a source about [X]."
```

---

## Workflow: Lint

**Trigger:** User requests `/lint`, or after every 5th Ingest, or weekly.

```
CHECK 1 — Orphan Pages
   Find wiki pages not referenced by index.md.
   → Add to index or flag for deletion.

CHECK 2 — Dead References
   Find [[cross-references]] that point to non-existent pages.
   → Create stub page or remove reference.

CHECK 3 — Stale Content
   Find pages where `updated` is older than 60 days and
   the underlying source has known newer versions.
   → Flag for re-ingest.

CHECK 4 — Contradictions
   Scan for ⚠️ CONTRADICTION blocks.
   → Present to user for resolution.

CHECK 5 — Confidence Audit
   Find pages with confidence: low that have been
   referenced by 3+ other pages.
   → Flag: "Low-confidence page is load-bearing. Verify."

CHECK 6 — Formatting
   Verify all pages have valid frontmatter.
   Verify all source pages link to an existing raw/ file.
   Verify index.md is sorted and complete.

OUTPUT — Lint Report
   Append to wiki/log.md:
   ## [YYYY-MM-DD] lint
   - Orphan pages: [count]
   - Dead references: [count]
   - Stale pages: [count]
   - Open contradictions: [count]
   - Low-confidence load-bearing: [count]
   - Formatting issues: [count]
   - Status: CLEAN | NEEDS ATTENTION
```

---

## NeuroFocus-Specific Domain Rules

### Audio Architecture
- Three modes: **Focus** (stable, analytical), **Story** (emotional, narrative), **Deep** (meditative, sub-bass)
- Audio state is driven by paragraph `mood` + `intensity` fields, not Markov chains
- Soundscapes are curated presets, not procedurally generated
- expo-av for playback; no react-native-track-player yet

### Content Model
- Book → Chapter → Paragraph (Supabase tables)
- Each chapter may have an `audio_url` for ambient sound
- Each paragraph has `mood` (calm/focused/reflective/deep) and `intensity` (1-3)
- Content imported via `scripts/import-book.mjs` from `content/*.md` files

### Design System
- Codename: "The Biological Manuscript"
- No 1px borders — tonal layering only
- No pure black — use `on-surface` (#30332f)
- Typography: Newsreader (headlines) + Manrope (body) on web; Parastoo + sans on mobile
- Heartbeat easing: `cubic-bezier(0.4, 0, 0.2, 1)`
- Glassmorphism for floating elements: `backdrop-blur(22px)` + semi-transparent bg
- Stitch exports in `web_app/public/images/stitch_neurofocus/` are the visual source of truth

### Architecture Decisions to Document
- Why expo-av over track-player (no background playback needed yet)
- Why Zustand over Context (slice pattern, persistence, devtools)
- Why Supabase over Firebase (RLS, Postgres, row-level auth)
- Why static Next.js over dynamic (no backend needed for landing)
- Why Newsreader over Noto Serif (Stitch design authority)

---

## Index & Log Conventions

### index.md

```markdown
# NeuroFocus Wiki Index

## Concepts
- [Focus Modes](concepts/focus-modes.md) — Three reading states and their audio profiles
- [Binaural Principles](concepts/binaural-principles.md) — How frequency differentials affect attention

## Architecture
- [Content Model](architecture/content-model.md) — Book/Chapter/Paragraph schema in Supabase
- [Audio Pipeline](architecture/audio-pipeline.md) — From chapter.audio_url to expo-av playback

## Entities
- [Supabase](entities/supabase.md) — Auth + content backend
- [Expo AV](entities/expo-av.md) — Audio playback on native and web

## Sources
- [DESIGN.md](sources/design-system.md) — The Biological Manuscript design spec
- ...
```

### log.md

```markdown
# Wiki Operations Log

## [2026-04-11] init | Knowledge base created
- Schema: CLAUDE.md v1
- Pages created: index.md, log.md
- Status: empty wiki, ready for first ingest

## [YYYY-MM-DD] ingest | <title>
- Source: raw/<path>
- Pages created: [list]
- Pages updated: [list]

## [YYYY-MM-DD] query | <question summary>
- Pages consulted: [list]
- Filed back: yes/no

## [YYYY-MM-DD] lint
- Status: CLEAN | NEEDS ATTENTION
```

---

## Operating Principles

1. **User directs. Agent maintains.** You choose what to read and what matters. I handle summarizing, cross-referencing, filing, and bookkeeping.
2. **Never fabricate.** If a claim isn't in the sources, say so. Mark uncertain content `[UNVERIFIED]`.
3. **Contradictions are features.** Document both sides. Don't silently resolve.
4. **Wiki compounds.** Every ingest makes future queries richer. Maintenance cost is near zero.
5. **raw/ is sacred.** The original source is never touched. The wiki is the interpretation layer.
6. **Log everything.** If it's not in `log.md`, it didn't happen.
```

## graphify

This project has a graphify knowledge graph at graphify-out/.

Rules:
- Before answering architecture or codebase questions, read graphify-out/GRAPH_REPORT.md for god nodes and community structure
- If graphify-out/wiki/index.md exists, navigate it instead of reading raw files
- After modifying code files in this session, run `python3 -c "from graphify.watch import _rebuild_code; from pathlib import Path; _rebuild_code(Path('.'))"` to keep the graph current
