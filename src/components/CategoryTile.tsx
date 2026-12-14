import { Link } from 'react-router-dom'

import type { Category } from '../data/categories'
import { Arrow } from './Button'

export default function CategoryTile({ category }: { category: Category }) {
  return (
    <Link className="tile" to={`/collection?cat=${category.slug}`}>
      <img src={category.image} alt="" loading="lazy" decoding="async" />
      <span className="tile__label">
        <span className="tile__name">{category.name}</span>
        <span className="tile__more">
          View <Arrow className="tile__arrow" />
        </span>
      </span>
    </Link>
  )
}
