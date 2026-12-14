export type MosaicTile = {
  src: string
  alt: string
  /** SVG preserveAspectRatio alignment — where the crop is anchored inside its tile. */
  focus?: string
}

// TODO(CJ): draft copy — edit freely.
export const aboutUs = {
  eyebrow: 'About us',
  lines: ['Made for', 'every team', 'that plays.'],
  text: 'From league nights and school teams to volleyball squads and office shirts, LB Apparel makes custom sports apparel for anyone who suits up. Every piece starts blank and ends as something your team is proud to wear. Here are a few of the teams who did.',
  cta: 'Our story',
}

// Nine tiles fill the mosaic left→right, top→bottom. Swap `src` for new photos any time.
export const aboutTiles: MosaicTile[] = [
  { src: '/photos/about-1.webp', alt: 'A basketball team posing in white custom jerseys with red trim.' },
  { src: '/photos/about-2.webp', alt: 'A volleyball player in a red custom jersey holding the ball.', focus: 'xMidYMin' },
  { src: '/photos/about-3.webp', alt: 'A dark custom jersey and shorts on a mannequin.', focus: 'xMidYMin' },
  { src: '/photos/about-4.webp', alt: 'A team in peach custom jerseys holding their team banner.' },
  { src: '/photos/about-5.webp', alt: 'A player in a white jersey rises for a jump shot.', focus: 'xMidYMin' },
  { src: '/photos/about-6.webp', alt: 'The back of a custom team polo shirt.', focus: 'xMidYMin' },
  { src: '/photos/about-7.webp', alt: 'The Papawis team posing together in black custom jerseys.' },
  { src: '/photos/about-8.webp', alt: 'A blue and yellow jersey and shorts design mock-up.' },
  { src: '/photos/about-9.webp', alt: 'A Papawis player waiting on court in a black custom jersey.', focus: 'xMidYMin' },
]
