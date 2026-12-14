export type Partner = {
  team: string
  league: string
  logo: string
}

export const outfitter = {
  eyebrow: 'Official outfitter',
  lines: ['Worn by teams', 'you cheer for.'],
}

// Logos are cut out to transparent in /public/partners — add a row here to add a team.
export const partners: Partner[] = [
  { team: 'Laguna Krah Heroes', league: 'MPBL Season 2', logo: '/partners/krah.webp' },
  { team: 'UST Growling Tigers', league: 'UAAP Men’s Basketball Season 84', logo: '/partners/ust.webp' },
  { team: 'Muntinlupa Cagers', league: 'MPBL', logo: '/partners/cagers.webp' },
]
