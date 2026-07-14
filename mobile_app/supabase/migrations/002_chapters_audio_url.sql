-- Add audio_url to chapters for chapter-level ambient audio
alter table chapters add column if not exists audio_url text;
