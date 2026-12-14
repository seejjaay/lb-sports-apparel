import { Link } from 'react-router-dom'

import { Arrow } from './Button'
import Reveal from './Reveal'
import SplitHeading from './SplitHeading'

type Props = {
  eyebrow: string
  lines: string[]
  linkTo?: string
  linkLabel?: string
  as?: 'h1' | 'h2'
}

export default function SectionHeader({ eyebrow, lines, linkTo, linkLabel, as = 'h2' }: Props) {
  return (
    <header className="section-header">
      <div>
        <Reveal y={12}>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
        <SplitHeading as={as} lines={lines} className="section-header__title" />
      </div>
      {linkTo && linkLabel && (
        <Reveal y={12} delay={0.15}>
          <Link className="link-arrow" to={linkTo}>
            <span>{linkLabel}</span>
            <Arrow className="link-arrow__icon" />
          </Link>
        </Reveal>
      )}
    </header>
  )
}
