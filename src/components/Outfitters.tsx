import Reveal from './Reveal'
import SplitHeading from './SplitHeading'
import { outfitter, partners } from '../data/partners'

export default function Outfitters() {
  return (
    <section className="outfit" aria-labelledby="outfit-title">
      <div className="container outfit__grid">
        <div>
          <Reveal y={12}>
            <p className="eyebrow">{outfitter.eyebrow}</p>
          </Reveal>
          <SplitHeading id="outfit-title" lines={outfitter.lines} mutedLast className="outfit__title" />
        </div>

        <ul className="outfit__list">
          {partners.map((p, i) => (
            <li key={p.team}>
              <Reveal y={16} delay={i * 0.1}>
                <div className="outfit__row">
                  <div className="outfit__logo">
                    <img src={p.logo} alt={`${p.team} logo`} loading="lazy" decoding="async" />
                  </div>
                  <div>
                    <span className="outfit__kicker">Official outfitter of</span>
                    <h3 className="outfit__team">{p.team}</h3>
                    <p className="outfit__league">{p.league}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
