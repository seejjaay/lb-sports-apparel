import Accordion from '../components/Accordion'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import SectionHeader from '../components/SectionHeader'
import SplitHeading from '../components/SplitHeading'
import { faq } from '../data/content'
import { site } from '../data/site'
import { usePageTitle } from '../lib/usePageTitle'

export default function Contact() {
  usePageTitle('Contact')

  return (
    <>
      <section className="page-head">
        <div className="container">
          <Reveal y={12}>
            <p className="eyebrow">Contact us</p>
          </Reveal>
          <SplitHeading as="h1" lines={['Say hello.', 'We reply fast.']} className="page-head__title" />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <ul className="contact-grid">
            <li>
              <Reveal>
                <p className="eyebrow">Message</p>
                <p className="contact-grid__value">The quickest way to reach us.</p>
                <Button href={site.messenger} variant="ghost" size="sm">
                  Open Messenger
                </Button>
              </Reveal>
            </li>
            <li>
              <Reveal delay={0.08}>
                <p className="eyebrow">Call or email</p>
                <p className="contact-grid__value">
                  <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
                  <br />
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </p>
              </Reveal>
            </li>
            <li>
              <Reveal delay={0.16}>
                <p className="eyebrow">Visit</p>
                <p className="contact-grid__value">
                  {site.address}
                  <br />
                  {site.hours}
                </p>
              </Reveal>
            </li>
            <li>
              <Reveal delay={0.24}>
                <p className="eyebrow">Follow</p>
                <p className="contact-grid__value">
                  {site.socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label}
                      <br />
                    </a>
                  ))}
                </p>
              </Reveal>
            </li>
          </ul>

          <Reveal>
            <div className="map">
              {site.mapEmbedUrl ? (
                <iframe title="Map to LB Apparel" src={site.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              ) : (
                <p>Map goes here once the address is confirmed.</p>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container two-col">
          <div className="two-col__intro">
            <SectionHeader eyebrow="Questions" lines={['Good to', 'know.']} />
          </div>
          <Reveal>
            <Accordion items={faq} />
          </Reveal>
        </div>
      </section>
    </>
  )
}
