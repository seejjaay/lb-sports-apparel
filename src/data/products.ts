import type { CategorySlug, GarmentKind, Tone } from './types'

export type Product = {
  slug: string
  name: string
  category: CategorySlug
  kind: GarmentKind
  tones: Tone[]
  /** Swap in a real photo path once you have one. */
  image?: string
}

// TODO(CJ): placeholder catalogue — replace names with real pieces and add `image` paths.
export const products: Product[] = [
  { slug: 'court-jersey', name: 'Court Jersey', category: 'jerseys', kind: 'jersey', tones: ['ink', 'paper', 'grey'] },
  { slug: 'classic-mesh-jersey', name: 'Classic Mesh Jersey', category: 'jerseys', kind: 'jersey', tones: ['paper', 'ink'] },
  { slug: 'pro-shorts', name: 'Pro Shorts', category: 'shorts', kind: 'shorts', tones: ['ink', 'grey', 'paper'] },
  { slug: 'training-shorts', name: 'Training Shorts', category: 'shorts', kind: 'shorts', tones: ['grey', 'ink'] },
  { slug: 'team-set-home', name: 'Team Set — Home', category: 'sets', kind: 'set', tones: ['paper', 'ink'] },
  { slug: 'team-set-away', name: 'Team Set — Away', category: 'sets', kind: 'set', tones: ['ink', 'grey'] },
  { slug: 'warm-up-tee', name: 'Warm-up Tee', category: 'warmups', kind: 'tee', tones: ['ink', 'paper', 'grey'] },
  { slug: 'shooting-shirt', name: 'Shooting Shirt', category: 'warmups', kind: 'tee', tones: ['grey', 'paper'] },
]
