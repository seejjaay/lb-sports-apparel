import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import useEmblaCarousel from 'embla-carousel-react'

type Props = { children: ReactNode[]; label: string }

/** Drag / arrow-button carousel with a thin progress rule. Progress writes to a CSS variable, not state. */
export default function Carousel({ children, label }: Props) {
  const [viewport, embla] = useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps', dragFree: true })
  const bar = useRef<HTMLSpanElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const onScroll = useCallback(() => {
    if (!embla || !bar.current) return
    bar.current.style.setProperty('--progress', String(Math.max(0, Math.min(1, embla.scrollProgress()))))
  }, [embla])

  const onSelect = useCallback(() => {
    if (!embla) return
    setCanPrev(embla.canScrollPrev())
    setCanNext(embla.canScrollNext())
  }, [embla])

  useEffect(() => {
    if (!embla) return
    onScroll()
    const first = requestAnimationFrame(onSelect)
    embla.on('scroll', onScroll).on('reInit', onScroll).on('select', onSelect).on('reInit', onSelect)
    return () => {
      cancelAnimationFrame(first)
      embla.off('scroll', onScroll).off('reInit', onScroll).off('select', onSelect).off('reInit', onSelect)
    }
  }, [embla, onScroll, onSelect])

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="carousel__viewport" ref={viewport}>
        <ul className="carousel__track">
          {children.map((child, i) => (
            <li className="carousel__slide" key={i}>
              {child}
            </li>
          ))}
        </ul>
      </div>

      <div className="carousel__controls">
        <span className="carousel__rule" aria-hidden="true">
          <span ref={bar} className="carousel__bar" />
        </span>
        <div className="carousel__buttons">
          <button type="button" aria-label="Previous" disabled={!canPrev} onClick={() => embla?.scrollPrev()}>
            <svg viewBox="0 0 22 10" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
              <path d="M22 5H2M6 1L2 5l4 4" />
            </svg>
          </button>
          <button type="button" aria-label="Next" disabled={!canNext} onClick={() => embla?.scrollNext()}>
            <svg viewBox="0 0 22 10" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
              <path d="M0 5h20M16 1l4 4-4 4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
