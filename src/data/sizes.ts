// TODO(CJ): placeholder measurements (flat, in cm). Replace with LB Apparel's real size chart.
export type SizeRow = { size: string; a: number; b: number }

export type SizeTable = {
  columns: [string, string]
  rows: SizeRow[]
}

export type Garment = 'jersey' | 'shorts'
export type AgeGroup = 'adult' | 'kids'

export const sizeTables: Record<Garment, Record<AgeGroup, SizeTable>> = {
  jersey: {
    adult: {
      columns: ['Chest', 'Length'],
      rows: [
        { size: 'XS', a: 46, b: 66 },
        { size: 'S', a: 49, b: 69 },
        { size: 'M', a: 52, b: 72 },
        { size: 'L', a: 55, b: 75 },
        { size: 'XL', a: 58, b: 78 },
        { size: '2XL', a: 61, b: 81 },
        { size: '3XL', a: 64, b: 84 },
      ],
    },
    kids: {
      columns: ['Chest', 'Length'],
      rows: [
        { size: '4', a: 32, b: 42 },
        { size: '6', a: 35, b: 46 },
        { size: '8', a: 38, b: 50 },
        { size: '10', a: 41, b: 54 },
        { size: '12', a: 43, b: 58 },
        { size: '14', a: 46, b: 62 },
      ],
    },
  },
  shorts: {
    adult: {
      columns: ['Waist', 'Length'],
      rows: [
        { size: 'XS', a: 64, b: 46 },
        { size: 'S', a: 68, b: 48 },
        { size: 'M', a: 72, b: 50 },
        { size: 'L', a: 76, b: 52 },
        { size: 'XL', a: 80, b: 54 },
        { size: '2XL', a: 84, b: 56 },
        { size: '3XL', a: 88, b: 58 },
      ],
    },
    kids: {
      columns: ['Waist', 'Length'],
      rows: [
        { size: '4', a: 48, b: 32 },
        { size: '6', a: 52, b: 34 },
        { size: '8', a: 56, b: 36 },
        { size: '10', a: 60, b: 38 },
        { size: '12', a: 64, b: 40 },
        { size: '14', a: 68, b: 42 },
      ],
    },
  },
}

export const orderSizes = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL']
