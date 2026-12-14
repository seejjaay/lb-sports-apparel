import type { CategorySlug } from './types'

export type Product = {
  slug: string
  category: CategorySlug
  /** Square photo in /public/photos. Cards show the photo only — no title. */
  image: string
  /** Describes the photo for screen readers; it is not shown on the page. */
  alt: string
  /** Shown in the home page carousel. */
  featured?: boolean
}

const photo = (n: number) => `/photos/collection-${String(n).padStart(2, '0')}.webp`

// Add a piece by dropping a square photo into /public/photos and adding a row here.
export const products: Product[] = [
  { slug: 'basketball-1', category: 'basketball', image: photo(1), alt: 'Black basketball jersey and shorts with orange and white trim, number 22.', featured: true },
  { slug: 'tshirt-1', category: 'tshirts', image: photo(2), alt: 'Green sublimated T-shirt with a dotted pattern and teal trim.', featured: true },
  { slug: 'polo-1', category: 'polos', image: photo(3), alt: 'Black polo shirt with grey side panels.', featured: true },
  { slug: 'basketball-2', category: 'basketball', image: photo(4), alt: 'Navy basketball jersey and shorts with gold trim, number 7.', featured: true },
  { slug: 'basketball-3', category: 'basketball', image: photo(5), alt: 'Navy pinstripe basketball jersey and shorts with stars.' },
  { slug: 'hoodie-1', category: 'hoodies', image: photo(6), alt: 'Navy pinstripe zip-up hoodie with a large star.', featured: true },
  { slug: 'basketball-4', category: 'basketball', image: photo(7), alt: 'White basketball jersey and shorts fading to gold, with black and gold tribal graphics.', featured: true },
  { slug: 'polo-2', category: 'polos', image: photo(8), alt: 'Black and royal blue zip polo shirt.' },
  { slug: 'basketball-5', category: 'basketball', image: photo(9), alt: 'White basketball jersey with an orange collar and a large team crest.', featured: true },
  { slug: 'tshirt-2', category: 'tshirts', image: photo(10), alt: 'Magenta sublimated T-shirt with a dotted pattern.' },
  { slug: 'basketball-6', category: 'basketball', image: photo(11), alt: 'Black basketball jersey and shorts with blue dots and red streaks.' },
  { slug: 'polo-3', category: 'polos', image: photo(12), alt: 'Black polo shirt with gold stripes and a club crest.' },
  { slug: 'basketball-7', category: 'basketball', image: photo(13), alt: 'White basketball jersey with a skyline print and a league crest.' },
  { slug: 'tshirt-3', category: 'tshirts', image: photo(14), alt: 'Black champions T-shirt with a trophy and skyline print.' },
  { slug: 'tshirt-4', category: 'tshirts', image: photo(15), alt: 'Navy pinstripe T-shirt and shorts with stars.' },
  { slug: 'polo-4', category: 'polos', image: photo(16), alt: 'The back of a black polo shirt with gold stripes and printed lettering.' },
  { slug: 'tshirt-5', category: 'tshirts', image: photo(17), alt: 'Yellow sublimated T-shirt with a dotted pattern.' },
  { slug: 'tshirt-6', category: 'tshirts', image: photo(18), alt: 'White T-shirt with green trim and a large chest print.' },
  { slug: 'polo-5', category: 'polos', image: photo(19), alt: 'Orange, white and blue polo shirt design, front and back.' },
  { slug: 'polo-6', category: 'polos', image: photo(20), alt: 'Black polo shirt design with orange accents, front and back.' },
]
