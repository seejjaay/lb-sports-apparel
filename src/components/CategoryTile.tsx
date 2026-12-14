import { Link } from 'react-router-dom'

import type { Category } from '../data/categories'
import { Arrow } from './Button'
import Garment from './Garment'

export default function CategoryTile({ category }: { category: Category }) {
  return (
    <Link className="tile" to={`/collection?cat=${category.slug}`}>
      {category.image ? (
        <img src={category.image} alt="" loading="lazy" />
      ) : (
        <Garment kind={category.kind} tone="grey" className="tile__art" />
      )}
      <span className="tile__label">
        <span className="tile__name">{category.name}</span>
        <span className="tile__more">
          View <Arrow className="tile__arrow" />
        </span>
      </span>
    </Link>
  )
}
