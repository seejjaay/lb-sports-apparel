import type { ReactNode } from 'react'
import { motion } from 'motion/react'

import { EASE } from '../lib/motion'

type Props = {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

/** Fade-and-rise as an element enters the viewport. Plays once. */
export default function Reveal({ children, delay = 0, y = 28, className }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
