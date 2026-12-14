export type GalleryItem = {
  src: string
  /** Read by screen readers only; the gallery shows photos with no captions. */
  alt: string
}

const photo = (n: number) => `/photos/collection-${String(n).padStart(2, '0')}.webp`

// Swap any `src` for a new square photo in /public/photos.
export const gallery: GalleryItem[] = [
  { src: photo(5), alt: 'Navy pinstripe basketball jersey and shorts with stars.' },
  { src: photo(7), alt: 'White basketball jersey and shorts fading to gold, with black and gold tribal graphics.' },
  { src: photo(11), alt: 'Black basketball jersey and shorts with blue dots and red streaks.' },
  { src: photo(13), alt: 'White basketball jersey with a skyline print and a league crest.' },
  { src: photo(15), alt: 'Navy pinstripe T-shirt and shorts with stars.' },
  { src: photo(12), alt: 'Black polo shirt with gold stripes and a club crest.' },
]

export const about = [
  'A team should look like one the moment it steps on the floor. That is the whole idea behind LB Apparel.',
  'We design and make custom sports apparel to order — sublimated jerseys, shorts and warm-ups, produced to your layout, your colours and your roster.',
  'Everything begins as a plain blank and ends as a piece your team is proud to wear. Nothing is rushed past you: you approve the mock-up before a single piece is printed.',
]
