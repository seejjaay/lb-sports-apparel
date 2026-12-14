import { useRef } from 'react'

import { philosophy } from '../data/content'
import BeforeAfterSlider from './BeforeAfterSlider'
import Reveal from './Reveal'
import SplitHeading from './SplitHeading'

type Point = { n: string; title: string; text: string }

function Points({ items, side }: { items: Point[]; side: 'l' | 'r' }) {
  return (
    <ul className={`philo__points philo__points--${side}`}>
      {items.map((p, i) => (
        <li key={p.n}>
          <Reveal delay={i * 0.12}>
            <span className="philo__n">{p.n}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}

export default function Philosophy() {
  const scope = useRef<HTMLDivElement>(null)

  return (
    <section className="section philo-section" aria-labelledby="philosophy-title">
      <div className="container">
        <header className="philo-head">
          <Reveal y={12}>
            <p className="eyebrow">Our philosophy</p>
          </Reveal>
          <SplitHeading id="philosophy-title" lines={['Every piece', 'starts blank.']} className="philo-head__title" />
        </header>

        <div className="philo" ref={scope}>
          <Points items={philosophy.left} side="l" />
          <div className="philo__stage">
            <BeforeAfterSlider scopeRef={scope} />
            <p className="philo__hint">
              <span aria-hidden="true">←</span> Drag the line to compare <span aria-hidden="true">→</span>
            </p>
          </div>
          <Points items={philosophy.right} side="r" />
        </div>
      </div>
    </section>
  )
}
