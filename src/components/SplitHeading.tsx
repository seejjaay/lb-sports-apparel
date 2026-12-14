import { motion } from 'motion/react'

import { EASE } from '../lib/motion'

type Props = {
  lines: string[]
  as?: 'h1' | 'h2' | 'h3'
  id?: string
  className?: string
  delay?: number
  /** Renders the final line in the muted grey. */
  mutedLast?: boolean
}

const inner = { hidden: { y: '108%' }, shown: { y: '0%' } }

/**
 * Headline that rises line by line out of a mask.
 * The viewport trigger sits on the (unclipped) line wrapper — an element translated
 * fully out of an overflow:hidden parent never counts as "in view".
 */
export default function SplitHeading({
  lines,
  as: Tag = 'h2',
  id,
  className = '',
  delay = 0,
  mutedLast = false,
}: Props) {
  return (
    <Tag id={id} className={`split ${className}`.trim()}>
      <span className="visually-hidden">{lines.join(' ')}</span>
      {lines.map((line, i) => (
        <motion.span
          className="split__line"
          key={line}
          aria-hidden="true"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.8 }}
        >
          <motion.span
            className={`split__inner${mutedLast && i === lines.length - 1 ? ' is-muted' : ''}`}
            variants={inner}
            transition={{ duration: 1.05, delay: delay + i * 0.11, ease: EASE }}
          >
            {line}
          </motion.span>
        </motion.span>
      ))}
    </Tag>
  )
}
