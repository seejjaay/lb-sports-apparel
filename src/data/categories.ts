import type { CategorySlug, GarmentKind } from './types'

export type Category = {
  slug: CategorySlug
  name: string
  kind: GarmentKind
  /** The matching option in the order form's item list. */
  orderItem: string
  /** Square photo shown on the category tile. */
  image: string
}

export const categories: Category[] = [
  { slug: 'basketball', name: 'Basketball', kind: 'jersey', orderItem: 'Basketball uniform', image: '/photos/collection-01.webp' },
  { slug: 'tshirts', name: 'T-shirts', kind: 'tee', orderItem: 'T-shirt', image: '/photos/collection-02.webp' },
  { slug: 'polos', name: 'Polo shirts', kind: 'tee', orderItem: 'Polo shirt', image: '/photos/collection-03.webp' },
  { slug: 'hoodies', name: 'Hoodies', kind: 'set', orderItem: 'Hoodie and jacket', image: '/photos/collection-06.webp' },
]
