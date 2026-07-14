/** Rhythm/pacing character of a paragraph. Feeds transition duration in the scene manager. */
export type Pacing = 'slow' | 'moderate' | 'fast'

export interface Paragraph {
  id: string
  text: string
  mood: string
  intensity: number
  /** Rhythm signal — undefined when not yet annotated. */
  pacing?: Pacing
  /** True when this paragraph explicitly marks a mood/scene boundary. */
  isTransition?: boolean
}

export interface Chapter {
  id: string
  title: string
  audioUrl?: string
  /**
   * Pre-filtered reduced-load variant of the chapter audio.
   * Populated from `chapters.audio_reduced_url` when the column exists and an
   * asset has been uploaded. Undefined when absent — reader falls back to
   * the rate-based proxy in that case.
   */
  audioReducedUrl?: string
  paragraphs: Paragraph[]
}

export interface Book {
  id: string
  title: string
  chapters: Chapter[]
}
