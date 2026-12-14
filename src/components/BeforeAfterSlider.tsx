import { useCallback, useEffect, useRef } from 'react'
import { animate } from 'motion/react'

import { EASE, prefersReducedMotion } from '../lib/motion'

type Props = {
  /** Element that receives the --p custom property so surrounding copy can react to the slider. */
  scopeRef: React.RefObject<HTMLElement | null>
}

const STEP = 4

/**
 * Drag to reveal the designed jersey over the blank one.
 * Position lives in a CSS variable, never React state, so dragging causes zero renders.
 */
export default function BeforeAfterSlider({ scopeRef }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const handleRef = useRef<HTMLDivElement>(null)
  const pos = useRef(50)
  const sweep = useRef<ReturnType<typeof animate> | null>(null)
  const dragging = useRef(false)

  const set = useCallback(
    (p: number) => {
      const v = Math.min(100, Math.max(0, p))
      pos.current = v
      const num = v.toFixed(2)
      rootRef.current?.style.setProperty('--p', num)
      scopeRef.current?.style.setProperty('--p', num)
      handleRef.current?.setAttribute('aria-valuenow', String(Math.round(v)))
    },
    [scopeRef],
  )

  const stopSweep = () => {
    sweep.current?.stop()
    sweep.current = null
  }

  const fromPointer = (clientX: number) => {
    const r = rootRef.current!.getBoundingClientRect()
    set(((clientX - r.left) / r.width) * 100)
  }

  // One slow sweep the first time it scrolls into view, so people see it is draggable.
  useEffect(() => {
    set(50)
    const el = rootRef.current
    if (!el || prefersReducedMotion()) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        let from = 50
        const run = (to: number, next?: () => void) => {
          sweep.current = animate(from, to, {
            duration: 1.5,
            ease: EASE,
            onUpdate: set,
            onComplete: () => {
              from = to
              next?.()
            },
          })
        }
        run(14, () => run(86, () => run(50)))
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      stopSweep()
    }
  }, [set])

  return (
    <div
      ref={rootRef}
      className="compare"
      onPointerDown={(e) => {
        stopSweep()
        dragging.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
        fromPointer(e.clientX)
      }}
      onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <div className="compare__layer compare__layer--blank">
        <img className="compare__jersey" src="/photos/tank-blank.webp" alt="" width={480} height={800} draggable={false} />
      </div>
      <div className="compare__layer compare__layer--designed">
        <img className="compare__jersey" src="/photos/tank-designed.webp" alt="" width={480} height={800} draggable={false} />
      </div>

      <span className="compare__tag compare__tag--l">Blank</span>
      <span className="compare__tag compare__tag--r">Designed</span>

      <div
        ref={handleRef}
        className="compare__handle"
        role="slider"
        tabIndex={0}
        aria-label="Compare the blank jersey with the designed jersey"
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={50}
        aria-valuetext="Halfway between blank and designed"
        onKeyDown={(e) => {
          const keys: Record<string, number> = {
            ArrowLeft: pos.current - STEP,
            ArrowDown: pos.current - STEP,
            ArrowRight: pos.current + STEP,
            ArrowUp: pos.current + STEP,
            Home: 0,
            End: 100,
          }
          if (e.key in keys) {
            e.preventDefault()
            stopSweep()
            set(keys[e.key])
          }
        }}
      >
        <span className="compare__knob">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {[8, 12, 16].flatMap((y) => [9, 15].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.3" />))}
          </svg>
        </span>
      </div>
    </div>
  )
}
