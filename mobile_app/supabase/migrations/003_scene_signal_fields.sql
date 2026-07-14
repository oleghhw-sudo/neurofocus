-- Scene-signal fields.
--
-- These columns are read by src/repositories/bookRepository.ts and consumed by the
-- paragraph-level scene engine (useStableSoundState → sceneManager → useSceneAudio),
-- and written by scripts/import-book.mjs. They were introduced in the app layer but
-- never landed as a migration, so the schema existed only in the live database and
-- could not be reproduced from the repo.
--
-- Idempotent: safe to run whether or not the columns were previously added by hand.

-- Paragraph rhythm signal. Drives scene crossfade duration:
--   slow → 6000ms, moderate → 3000ms, fast → 1200ms, null → 3000ms (default).
alter table paragraphs add column if not exists pacing text;

alter table paragraphs drop constraint if exists paragraphs_pacing_check;
alter table paragraphs add constraint paragraphs_pacing_check
  check (pacing is null or pacing in ('slow', 'moderate', 'fast'));

-- Explicit scene boundary. When true, useStableSoundState commits the new mood
-- immediately instead of requiring STABLE_PARAGRAPH_THRESHOLD consecutive paragraphs.
alter table paragraphs add column if not exists is_transition boolean not null default false;

-- Pre-filtered reduced-cognitive-load variant of the chapter audio. When present and
-- reduceLoad is on, the reader plays this instead of the 0.82 rate proxy.
alter table chapters add column if not exists audio_reduced_url text;

-- Chapter-level authoring defaults, written by import-book.mjs. The app does not read
-- these — it derives the effective profile from paragraph data via deriveChapterMood().
-- Kept because the importer writes them and they are useful for authoring/debug.
alter table chapters add column if not exists mood text not null default 'calm';
alter table chapters add column if not exists intensity int not null default 1;
alter table chapters add column if not exists pacing text;

alter table chapters drop constraint if exists chapters_pacing_check;
alter table chapters add constraint chapters_pacing_check
  check (pacing is null or pacing in ('slow', 'moderate', 'fast'));

alter table chapters drop constraint if exists chapters_mood_check;
alter table chapters add constraint chapters_mood_check
  check (mood in ('calm', 'focused', 'reflective', 'deep'));

alter table chapters drop constraint if exists chapters_intensity_check;
alter table chapters add constraint chapters_intensity_check
  check (intensity between 1 and 3);

alter table paragraphs drop constraint if exists paragraphs_mood_check;
alter table paragraphs add constraint paragraphs_mood_check
  check (mood in ('calm', 'focused', 'reflective', 'deep'));

alter table paragraphs drop constraint if exists paragraphs_intensity_check;
alter table paragraphs add constraint paragraphs_intensity_check
  check (intensity between 1 and 3);
