import { Link } from 'react-router-dom'

import type { Product } from '../data/products'
import { Arrow } from './Button'

/** A photo-only square card: no title, no price. The whole card links to the order form. */
export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card">
      <Link className="card__media" to={`/order?item=${product.category}`}>
        <img src={product.image} alt={product.alt} loading="lazy" decoding="async" />
        <span className="card__cta">
          Order this <Arrow className="card__cta-icon" />
        </span>
      </Link>
    </article>
  )
}
