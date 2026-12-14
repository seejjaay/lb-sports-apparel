import { useState } from 'react'

import { sizeTables, type AgeGroup, type Garment } from '../data/sizes'

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (v: T) => void
}) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export default function SizeChart() {
  const [garment, setGarment] = useState<Garment>('jersey')
  const [age, setAge] = useState<AgeGroup>('adult')
  const [unit, setUnit] = useState<'cm' | 'in'>('cm')

  const table = sizeTables[garment][age]
  const fmt = (cm: number) => (unit === 'cm' ? String(cm) : (cm / 2.54).toFixed(1))

  return (
    <div className="size-chart">
      <div className="size-chart__controls">
        <Segmented
          label="Garment"
          value={garment}
          onChange={setGarment}
          options={[
            { value: 'jersey', label: 'Jersey' },
            { value: 'shorts', label: 'Shorts' },
          ]}
        />
        <Segmented
          label="Age group"
          value={age}
          onChange={setAge}
          options={[
            { value: 'adult', label: 'Adult' },
            { value: 'kids', label: 'Kids' },
          ]}
        />
        <Segmented
          label="Units"
          value={unit}
          onChange={setUnit}
          options={[
            { value: 'cm', label: 'cm' },
            { value: 'in', label: 'in' },
          ]}
        />
      </div>

      <div className="size-chart__scroll">
        <table>
          <caption className="visually-hidden">
            {age} {garment} sizes in {unit === 'cm' ? 'centimetres' : 'inches'}
          </caption>
          <thead>
            <tr>
              <th scope="col">Size</th>
              <th scope="col">{table.columns[0]}</th>
              <th scope="col">{table.columns[1]}</th>
            </tr>
          </thead>
          <tbody>
            {table.rows.map((r) => (
              <tr key={r.size}>
                <th scope="row">{r.size}</th>
                <td>{fmt(r.a)}</td>
                <td>{fmt(r.b)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="size-chart__note">Flat measurements in {unit === 'cm' ? 'centimetres' : 'inches'}. Between sizes? Size up.</p>
    </div>
  )
}
