import { useState } from 'react'
import { Link } from 'react-router-dom'

import { categories } from '../data/categories'
import type { Product } from '../data/products'
import { toneLabel } from '../data/types'
import { Arrow } from './Button'
import Garment from './Garment'

const dotColour = { ink: '#0b0b0b', paper: '#ffffff', grey: '#c9c7c0' } as const

export default function ProductCard({ product }: { product: Product }) {
  const [tone, setTone] = useState(product.tones[0])
  const href = `/order?item=${product.slug}`
  const category = categories.find((c) => c.slug === product.category)?.name

  return (
    <article className="card">
      <Link className="card__media" to={href} tabIndex={-1} aria-hidden="true">
        {product.image ? (
          <img src={product.image} alt="" loading="lazy" />
        ) : (
          <Garment kind={product.kind} tone={tone} />
        )}
        <span className="card__cta">
          Order this <Arrow className="card__cta-icon" />
        </span>
      </Link>

      <div className="card__body">
        <p className="eyebrow">{category}</p>
        <h3>
          <Link to={href}>{product.name}</Link>
        </h3>
        <div className="dots" role="group" aria-label={`${product.name} colours`}>
          {product.tones.map((t) => (
            <button
              key={t}
              type="button"
              className="dot"
              style={{ background: dotColour[t] }}
              aria-label={toneLabel[t]}
              aria-pressed={t === tone}
              onClick={() => setTone(t)}
            />
          ))}
        </div>
      </div>
    </article>
  )
}
