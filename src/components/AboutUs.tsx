import Button from './Button'
import Mosaic from './Mosaic'
import Reveal from './Reveal'
import SplitHeading from './SplitHeading'
import { aboutTiles, aboutUs } from '../data/about'

export default function AboutUs() {
  return (
    <section className="aboutus" aria-labelledby="aboutus-title">
      <div className="aboutus__copy">
        <Reveal y={12}>
          <p className="eyebrow">{aboutUs.eyebrow}</p>
        </Reveal>
        <SplitHeading id="aboutus-title" lines={aboutUs.lines} mutedLast className="aboutus__title" />
        <Reveal y={14} delay={0.1}>
          <p>{aboutUs.text}</p>
        </Reveal>
        <Reveal y={14} delay={0.2}>
          <Button to="/about" variant="light">
            {aboutUs.cta}
          </Button>
        </Reveal>
      </div>

      <div className="aboutus__mosaic">
        <Mosaic tiles={aboutTiles} label="Teams wearing custom apparel made by LB Apparel" />
      </div>
    </section>
  )
}
