import { useSearchParams } from 'react-router-dom'

import CategoryTile from '../components/CategoryTile'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import SectionHeader from '../components/SectionHeader'
import SplitHeading from '../components/SplitHeading'
import { categories } from '../data/categories'
import { products } from '../data/products'
import type { CategorySlug } from '../data/types'
import { usePageTitle } from '../lib/usePageTitle'

export default function Collection() {
  usePageTitle('Collection')
  const [params, setParams] = useSearchParams()
  const active = categories.find((c) => c.slug === params.get('cat'))?.slug ?? 'all'
  const shown = active === 'all' ? products : products.filter((p) => p.category === active)

  const choose = (slug: CategorySlug | 'all') =>
    setParams(slug === 'all' ? {} : { cat: slug }, { replace: true, preventScrollReset: true })

  return (
    <>
      <section className="page-head">
        <div className="container">
          <Reveal y={12}>
            <p className="eyebrow">The collection</p>
          </Reveal>
          <SplitHeading as="h1" lines={['Made to order.', 'Made to last.']} className="page-head__title" />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <ul className="tiles">
            {categories.map((c, i) => (
              <li key={c.slug}>
                <Reveal delay={i * 0.08} y={36}>
                  <CategoryTile category={c} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHeader eyebrow="All pieces" lines={['Choose a piece', 'to start from.']} />

          <div className="chips" role="group" aria-label="Filter by category">
            {[{ slug: 'all' as const, name: 'All' }, ...categories].map((c) => (
              <button key={c.slug} type="button" aria-pressed={active === c.slug} onClick={() => choose(c.slug)}>
                {c.name}
              </button>
            ))}
          </div>

          <ul className="grid" key={active}>
            {shown.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={(i % 4) * 0.08} y={24}>
                  <ProductCard product={p} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
