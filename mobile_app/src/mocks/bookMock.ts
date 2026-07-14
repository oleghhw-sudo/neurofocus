import type { Book } from '@/types'

export const booksMock: Book[] = [
  {
    id: 'book-1',
    title: 'The Biological Manuscript',
    chapters: [
      {
        id: 'chapter-1',
        title: 'The Weight of Attention',
        audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        paragraphs: [
          {
            id: 'p-1',
            text: 'There is a kind of reading that changes the texture of time. It begins not with comprehension, but with stillness — the quiet negotiation between a wandering mind and the patience of a sentence.',
            mood: 'calm',
            intensity: 1,
          },
          {
            id: 'p-2',
            text: 'The first word matters less than the space before it. That pause, barely a breath, is where attention gathers itself. It is the threshold between noise and thought.',
            mood: 'focused',
            intensity: 2,
          },
          {
            id: 'p-3',
            text: 'We speak of paying attention as though it costs something. It does. Every sentence you truly enter demands a small withdrawal from the bank of distraction. What you get in return is harder to name.',
            mood: 'reflective',
            intensity: 2,
          },
          {
            id: 'p-4',
            text: 'A paragraph, read deeply, leaves a residue. Not of information — of feeling. The body registers what the mind skims over. A shift in rhythm. A phrase that sticks without reason.',
            mood: 'calm',
            intensity: 1,
          },
          {
            id: 'p-5',
            text: 'This is the biological manuscript: the record your nervous system keeps of every encounter with language. It is written in attention, revised by memory, and read back in dreams.',
            mood: 'deep',
            intensity: 3,
          },
        ],
      },
      {
        id: 'chapter-2',
        title: 'The Architecture of Slow Thought',
        paragraphs: [
          {
            id: 'p-6',
            text: 'Speed is the enemy of depth. The faster you move through a text, the less it moves through you. Slow reading is not inefficiency — it is a different kind of processing entirely.',
            mood: 'focused',
            intensity: 2,
          },
          {
            id: 'p-7',
            text: 'Consider how a building feels different when you walk through it slowly. The proportions reveal themselves. The light shifts. A doorway becomes a transition, not just an opening.',
            mood: 'calm',
            intensity: 1,
          },
          {
            id: 'p-8',
            text: 'Text has architecture too. Sentences bear weight. Paragraphs create rooms. A well-placed line break is a window — a moment where the reader is invited to look up and see where they are.',
            mood: 'reflective',
            intensity: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'book-2',
    title: 'Cartography of Silence',
    chapters: [
      {
        id: 'chapter-3',
        title: 'The First Quiet',
        paragraphs: [
          {
            id: 'p-9',
            text: 'Silence is not the absence of sound. It is the presence of space — a clearing in the forest of stimulation where something older and slower can finally speak.',
            mood: 'calm',
            intensity: 1,
          },
          {
            id: 'p-10',
            text: 'We fear silence because it asks us to meet ourselves. Without the hum of notification, the scroll of content, we are left with a question we have been avoiding.',
            mood: 'deep',
            intensity: 3,
          },
          {
            id: 'p-11',
            text: 'The cartographer of silence does not draw borders. She maps the spaces between things — the held breath before a decision, the long exhale after understanding.',
            mood: 'reflective',
            intensity: 2,
          },
        ],
      },
      {
        id: 'chapter-4',
        title: 'Listening Below Language',
        paragraphs: [
          {
            id: 'p-12',
            text: 'Beneath every sentence there is a rhythm that predates words. It is the pulse of intention — the reason someone began to speak before they knew what they would say.',
            mood: 'focused',
            intensity: 2,
          },
          {
            id: 'p-13',
            text: 'To listen below language is to attend to this pulse. Not what is said, but what is meant. Not the argument, but the need behind it.',
            mood: 'calm',
            intensity: 1,
          },
          {
            id: 'p-14',
            text: 'A reader who learns this skill carries it beyond the page. Conversations deepen. Conflicts soften. The world becomes legible in a way that has nothing to do with literacy.',
            mood: 'deep',
            intensity: 3,
          },
        ],
      },
    ],
  },
]
