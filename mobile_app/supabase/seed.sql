-- Seed: matches the current mock data

insert into books (id, title) values
  ('book-1', 'The Biological Manuscript'),
  ('book-2', 'Cartography of Silence')
on conflict (id) do nothing;

insert into chapters (id, book_id, title, sort_order, audio_url) values
  ('chapter-1', 'book-1', 'The Weight of Attention', 0, 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'),
  ('chapter-2', 'book-1', 'The Architecture of Slow Thought', 1, null),
  ('chapter-3', 'book-2', 'The First Quiet', 0, 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'),
  ('chapter-4', 'book-2', 'Listening Below Language', 1, null)
on conflict (id) do nothing;

insert into paragraphs (id, chapter_id, text, mood, intensity, sort_order) values
  ('p-1',  'chapter-1', 'There is a kind of reading that changes the texture of time. It begins not with comprehension, but with stillness — the quiet negotiation between a wandering mind and the patience of a sentence.', 'calm', 1, 0),
  ('p-2',  'chapter-1', 'The first word matters less than the space before it. That pause, barely a breath, is where attention gathers itself. It is the threshold between noise and thought.', 'focused', 2, 1),
  ('p-3',  'chapter-1', 'We speak of paying attention as though it costs something. It does. Every sentence you truly enter demands a small withdrawal from the bank of distraction. What you get in return is harder to name.', 'reflective', 2, 2),
  ('p-4',  'chapter-1', 'A paragraph, read deeply, leaves a residue. Not of information — of feeling. The body registers what the mind skims over. A shift in rhythm. A phrase that sticks without reason.', 'calm', 1, 3),
  ('p-5',  'chapter-1', 'This is the biological manuscript: the record your nervous system keeps of every encounter with language. It is written in attention, revised by memory, and read back in dreams.', 'deep', 3, 4),
  ('p-6',  'chapter-2', 'Speed is the enemy of depth. The faster you move through a text, the less it moves through you. Slow reading is not inefficiency — it is a different kind of processing entirely.', 'focused', 2, 0),
  ('p-7',  'chapter-2', 'Consider how a building feels different when you walk through it slowly. The proportions reveal themselves. The light shifts. A doorway becomes a transition, not just an opening.', 'calm', 1, 1),
  ('p-8',  'chapter-2', 'Text has architecture too. Sentences bear weight. Paragraphs create rooms. A well-placed line break is a window — a moment where the reader is invited to look up and see where they are.', 'reflective', 2, 2),
  ('p-9',  'chapter-3', 'Silence is not the absence of sound. It is the presence of space — a clearing in the forest of stimulation where something older and slower can finally speak.', 'calm', 1, 0),
  ('p-10', 'chapter-3', 'We fear silence because it asks us to meet ourselves. Without the hum of notification, the scroll of content, we are left with a question we have been avoiding.', 'deep', 3, 1),
  ('p-11', 'chapter-3', 'The cartographer of silence does not draw borders. She maps the spaces between things — the held breath before a decision, the long exhale after understanding.', 'reflective', 2, 2),
  ('p-12', 'chapter-4', 'Beneath every sentence there is a rhythm that predates words. It is the pulse of intention — the reason someone began to speak before they knew what they would say.', 'focused', 2, 0),
  ('p-13', 'chapter-4', 'To listen below language is to attend to this pulse. Not what is said, but what is meant. Not the argument, but the need behind it.', 'calm', 1, 1),
  ('p-14', 'chapter-4', 'A reader who learns this skill carries it beyond the page. Conversations deepen. Conflicts soften. The world becomes legible in a way that has nothing to do with literacy.', 'deep', 3, 2)
on conflict (id) do nothing;
