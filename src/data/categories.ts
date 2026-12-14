import type { CategorySlug, GarmentKind } from './types'

export type Category = {
  slug: CategorySlug
  name: string
  blurb: string
  kind: GarmentKind
  /** Swap in a real photo path (e.g. '/photos/jerseys.jpg') once you have one. */
  image?: string
}

export const categories: Category[] = [
  { slug: 'jerseys', name: 'Jerseys', kind: 'jersey', blurb: 'Sublimated singlets, cut for movement.' },
  { slug: 'shorts', name: 'Shorts', kind: 'shorts', blurb: 'Light, roomy and built to match.' },
  { slug: 'sets', name: 'Team Sets', kind: 'set', blurb: 'Jersey and shorts, made as a pair.' },
  { slug: 'warmups', name: 'Warm-ups', kind: 'tee', blurb: 'Shooting shirts and tees for before the game.' },
]
