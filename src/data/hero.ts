export type HeroSlide = {
  src: string
  alt: string
  /** CSS object-position — where the crop is anchored inside the frame. */
  position: string
  width: number
  height: number
}

// TODO(CJ): swap in LB Apparel's own team photos as they come in. Add or reorder freely — any count works.
export const heroSlides: HeroSlide[] = [
  {
    src: '/photos/hero.webp',
    alt: 'An LB Apparel player in a white custom jersey drives the ball up the court.',
    position: '50% 6%',
    width: 1100,
    height: 1393,
  },
  {
    src: '/photos/hero-2.webp',
    alt: 'Two players in black custom jerseys walk back up the court.',
    position: '50% 22%',
    width: 1000,
    height: 1102,
  },
  {
    src: '/photos/hero-3.webp',
    alt: 'A guard in a gold custom jersey drives past a defender in front of a packed crowd.',
    position: '50% 30%',
    width: 1100,
    height: 1146,
  },
]
