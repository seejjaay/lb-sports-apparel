import Button from '../components/Button'
import Garment from '../components/Garment'
import ProcessList from '../components/ProcessList'
import Reveal from '../components/Reveal'
import SectionHeader from '../components/SectionHeader'
import SplitHeading from '../components/SplitHeading'
import { about, gallery } from '../data/gallery'
import { usePageTitle } from '../lib/usePageTitle'

export default function About() {
  usePageTitle('About')

  return (
    <>
      <section className="page-head">
        <div className="container">
          <Reveal y={12}>
            <p className="eyebrow">About us</p>
          </Reveal>
          <SplitHeading as="h1" lines={['Built for teams', 'who play in earnest.']} className="page-head__title" />
        </div>
      </section>

      <section className="section about">
        <div className="container about__grid">
          <div className="about__copy">
            <Reveal>
              <h2>Our story</h2>
            </Reveal>
            {about.map((p, i) => (
              <Reveal key={p} delay={0.08 * (i + 1)}>
                <p>{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.4}>
              <Button to="/collection" variant="ghost">
                See the collection
              </Button>
            </Reveal>
          </div>

          <ul className="gallery" aria-label="Gallery">
            {gallery.map((g, i) => (
              <li key={`${g.label}-${i}`}>
                <Reveal delay={(i % 2) * 0.1} y={36}>
                  <figure className="gallery__item">
                    {g.image ? (
                      <img src={g.image} alt={g.label} loading="lazy" />
                    ) : (
                      <>
                        <Garment kind={g.kind} tone={g.tone} />
                        <span className="visually-hidden">{g.label}</span>
                      </>
                    )}
                    <figcaption aria-hidden="true">{g.label}</figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHeader eyebrow="How it works" lines={['From blank', 'to finished.']} />
          <ProcessList />
        </div>
      </section>
    </>
  )
}
