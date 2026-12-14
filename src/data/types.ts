export type GarmentKind = 'jersey' | 'shorts' | 'tee' | 'set'
export type Tone = 'ink' | 'paper' | 'grey'
export type CategorySlug = 'jerseys' | 'shorts' | 'sets' | 'warmups'

export const toneLabel: Record<Tone, string> = {
  ink: 'Black',
  paper: 'White',
  grey: 'Grey',
}
