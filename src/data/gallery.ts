import type { GarmentKind, Tone } from './types'

export type GalleryItem = {
  kind: GarmentKind
  tone: Tone
  label: string
  /** Swap in a real photo path (e.g. '/photos/team-01.jpg') once you have one. */
  image?: string
}

// TODO(CJ): placeholder tiles — replace with real team and product photography.
export const gallery: GalleryItem[] = [
  { kind: 'jersey', tone: 'ink', label: 'Home jersey' },
  { kind: 'set', tone: 'paper', label: 'Team set' },
  { kind: 'shorts', tone: 'grey', label: 'Game shorts' },
  { kind: 'tee', tone: 'ink', label: 'Warm-up tee' },
  { kind: 'jersey', tone: 'paper', label: 'Away jersey' },
  { kind: 'set', tone: 'ink', label: 'Full kit' },
]

export const about = [
  'A team should look like one the moment it steps on the floor. That is the whole idea behind LB Apparel.',
  'We design and make custom sports apparel to order — sublimated jerseys, shorts and warm-ups, produced to your layout, your colours and your roster.',
  'Everything begins as a plain blank and ends as a piece your team is proud to wear. Nothing is rushed past you: you approve the mock-up before a single piece is printed.',
]
