import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

import AboutUs from '../components/AboutUs'
import Button from '../components/Button'
import Carousel from '../components/Carousel'
import HeroSlides from '../components/HeroSlides'
import Outfitters from '../components/Outfitters'
import Philosophy from '../components/Philosophy'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import SectionHeader from '../components/SectionHeader'
import SplitHeading from '../components/SplitHeading'
import { products } from '../data/products'
import { EASE } from '../lib/motion'
import { usePageTitle } from '../lib/usePageTitle'

const features = [
  {
    title: 'Free custom layout',
    text: 'Your design, laid out for you',
    icon: <path d="M12 4a2 2 0 1 1 2 2c-1 .6-2 1.2-2 2.4V10M3 19l9-7 9 7z" />,
  },
  {
    title: 'Full sublimation',
    text: 'Printed with EPSON SureColor',
    icon: <path d="M4 14c3-4 5 4 8 0s5 4 8 0M4 8c3-4 5 4 8 0s5 4 8 0" />,
  },
  {
    title: 'Free delivery',
    text: 'Within Metro Manila',
    icon: <path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z" />,
  },
]

export default function Home() {
  usePageTitle()
  const hero = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], [0, 40])

  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="hero" ref={hero}>
        <div className="hero__main">
        <motion.div
          className="hero__art"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.15, ease: EASE }}
        >
          <motion.div className="hero__slides" style={{ y: drift }}>
            <HeroSlides />
          </motion.div>
        </motion.div>

        <div className="container hero__grid">
          <div className="hero__copy">
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            >
              Custom sports apparel
            </motion.p>
            <SplitHeading
              as="h1"
              lines={['YOUR TEAM.', 'YOUR NAME.', 'OUR CRAFT.']}
              mutedLast
              className="hero__title"
              delay={0.2}
            />
            <Reveal y={12} delay={0.75}>
              <div className="diamond-rule" aria-hidden="true">
                <span />
              </div>
            </Reveal>
            <Reveal y={16} delay={0.85}>
              <p className="hero__tagline">
                Custom jerseys.
                <br />
                Made for the whole roster.
              </p>
            </Reveal>
            <Reveal y={16} delay={0.95}>
              <Button to="/order">Start your order</Button>
            </Reveal>
          </div>
        </div>
        </div>

        <div className="container">
          <Reveal y={16} delay={1.1}>
            <ul className="hero__features">
              {features.map((f) => (
                <li key={f.title}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {f.icon}
                  </svg>
                  <span className="hero__feature-title">{f.title}</span>
                  <span className="hero__feature-text">{f.text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ───────── Philosophy ───────── */}
      <Philosophy />

      {/* ───────── Collection ───────── */}
      <section className="section section--tint">
        <div className="container">
          <SectionHeader
            eyebrow="The collection"
            lines={['Built for the', 'whole roster.']}
            linkTo="/collection"
            linkLabel="View all"
          />
          <Carousel label="Featured pieces">
            {products.filter((p) => p.featured).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </Carousel>
        </div>
      </section>

      {/* ───────── About us ───────── */}
      <AboutUs />

      {/* ───────── Official outfitter ───────── */}
      <Outfitters />

      {/* ───────── CTA band ───────── */}
      <section className="band">
        <div className="band__copy">
          <p className="eyebrow">Start a project</p>
          <SplitHeading lines={['YOUR TEAM.', 'YOUR STORY.']} mutedLast className="band__title" />
          <Reveal y={14}>
            <p>Tell us about your roster and we will take it from blank to finished.</p>
          </Reveal>
          <Reveal y={14} delay={0.1}>
            <Button to="/order" variant="light">
              Place an inquiry
            </Button>
          </Reveal>
        </div>
        <div className="band__art">
          <img src="/photos/story.webp" alt="A basketball team in matching shirts lifting a championship trophy together on the court." loading="lazy" decoding="async" />
        </div>
      </section>
    </>
  )
}
