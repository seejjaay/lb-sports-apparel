import { useEffect, useRef, useState } from 'react'

import { heroSlides } from '../data/hero'
import { prefersReducedMotion } from '../lib/motion'

const HOLD_MS = 6500

/**
 * Hero photo slideshow: crossfade, with a slow "camera move" on each photo.
 * The pan direction alternates every slide (left→right, then right→left, …),
 * driven by a running tick so it stays strictly alternating even across the loop.
 */
export default function HeroSlides() {
  const root = useRef<HTMLDivElement>(null)
  const [reduced] = useState(prefersReducedMotion)
  const [{ index, prev, tick }, setState] = useState({ index: 0, prev: -1, tick: 0 })

  useEffect(() => {
    if (reduced || heroSlides.length < 2) return
    let visible = true
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    if (root.current) io.observe(root.current)

    const id = window.setInterval(() => {
      if (!visible || document.hidden) return // don't cycle (or burn CPU) while nobody is looking
      setState((s) => ({ index: (s.index + 1) % heroSlides.length, prev: s.index, tick: s.tick + 1 }))
    }, HOLD_MS)

    return () => {
      window.clearInterval(id)
      io.disconnect()
    }
  }, [reduced])

  return (
    <div className="hero-slides" ref={root}>
      {heroSlides.map((s, i) => {
        const active = i === index
        const leaving = i === prev
        // The outgoing slide was active one tick ago, so it keeps that tick's direction.
        const dir = active ? tick % 2 : (tick + 1) % 2
        return (
          <div
            key={s.src}
            className={`hero-slide dir-${dir}${active ? ' is-active' : ''}${leaving ? ' is-leaving' : ''}`}
            aria-hidden={active ? undefined : true}
          >
            <img
              className="hero-slide__img"
              src={s.src}
              width={s.width}
              height={s.height}
              alt={active ? s.alt : ''}
              style={{ objectPosition: s.position }}
              fetchPriority={i === 0 ? 'high' : undefined}
              decoding="async"
            />
          </div>
        )
      })}
    </div>
  )
}
