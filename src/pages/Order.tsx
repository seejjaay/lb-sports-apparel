import OrderForm from '../components/OrderForm'
import ProcessList from '../components/ProcessList'
import Reveal from '../components/Reveal'
import SectionHeader from '../components/SectionHeader'
import SizeChart from '../components/SizeChart'
import SplitHeading from '../components/SplitHeading'
import Button from '../components/Button'
import { alsoOffer, offers, terms } from '../data/content'
import { site } from '../data/site'
import { usePageTitle } from '../lib/usePageTitle'

export default function Order() {
  usePageTitle('Order')

  return (
    <>
      <section className="page-head">
        <div className="container">
          <Reveal y={12}>
            <p className="eyebrow">Order</p>
          </Reveal>
          <SplitHeading as="h1" lines={['Let’s make your', 'team’s kit.']} className="page-head__title" />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeader eyebrow="What we offer" lines={['Quality is', 'our priority.']} />
          <ul className="terms">
            {terms.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="offer-detail">
            <ul className="offers offers--stack">
              {offers.map((o, i) => (
                <li key={o.n}>
                  <Reveal delay={i * 0.08}>
                    <span className="offers__n">{o.n}</span>
                    <h3>{o.title}</h3>
                    <p>{o.text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal className="addons">
              <h3>We also make</h3>
              <ul>
                {alsoOffer.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHeader eyebrow="How it works" lines={['Five steps,', 'no surprises.']} />
          <ProcessList />
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div className="two-col__intro">
            <Reveal y={12}>
              <p className="eyebrow">Size chart</p>
            </Reveal>
            <SplitHeading lines={['Find the', 'right fit.']} className="section-header__title" />
            <Reveal delay={0.1}>
              <p>Measurements are taken flat. Not sure which size to pick? Send us your team’s measurements and we will advise.</p>
            </Reveal>
          </div>
          <Reveal>
            <SizeChart />
          </Reveal>
        </div>
      </section>

      <section className="section section--tint" id="inquiry">
        <div className="container two-col">
          <div className="two-col__intro two-col__intro--sticky">
            <Reveal y={12}>
              <p className="eyebrow">Place an inquiry</p>
            </Reveal>
            <SplitHeading lines={['Tell us about', 'your team.']} className="section-header__title" />
            <Reveal delay={0.1}>
              <p>Send the details and we will reply with next steps and a mock-up for approval. Prefer to chat? Message us directly.</p>
            </Reveal>
            <Reveal delay={0.2}>
              <Button href={site.messenger} variant="ghost">
                Message us on Messenger
              </Button>
            </Reveal>
          </div>
          <Reveal>
            <OrderForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
