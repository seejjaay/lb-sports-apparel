import { useId, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

import type { MosaicTile } from '../data/about'
import { EASE } from '../lib/motion'

/*
 * A 3×3 photo mosaic cut along slanted gutters, drawn as one SVG so every edge is exact.
 *  - Row gutters rise to the right (slope S); column gutters lean right at the top (lean V).
 *  - Outer tiles bleed well past the 1000×1000 viewBox so the collage always runs edge to edge.
 *  - The SVG is anchored to the TOP (xMidYMin) so on wide screens it is the bottom row that is
 *    trimmed, never the heads in the top row.
 *  - Scroll parallax: each photo slides a little inside its fixed frame, columns in opposite
 *    directions. It is tied to scroll position, so it reverses naturally when scrolling back up.
 */
type Pt = [number, number]

const S = 0.075 // row gutter slope
const V = 0.16 // column gutter lean
const G = 18 // gutter width
const ROW_Y = [-60, 330, 670, 1060] // row boundaries, measured at x = 500
const CUTS = [
  [-200, 420, 730, 1200],
  [-200, 450, 720, 1200],
  [-200, 400, 760, 1200],
] // column boundaries per row (staggered, like a collage)
const VIEW = 1010 // image boxes are trimmed to the viewBox (+10) so photos fit the visible part

// Photos are zoomed a touch so there is slack to slide in. The drift must stay inside that slack
// (about 6% of tile height ≈ 20 units) or a gap would show at the frame edge.
const ZOOM = 1.12
const DRIFT: [number, number] = [18, -10] // lean slightly down at rest so tops of heads stay in frame
const REST = 4

/** Where a column gutter (through xc at the row's mid-height) meets a row line at height yj. */
function corner(yj: number, xc: number, ymid: number): Pt {
  const x = (xc + V * ymid - V * yj - 500 * V * S) / (1 - V * S)
  return [x, yj - S * (x - 500)]
}

const GEOMETRY = ROW_Y.slice(0, 3).flatMap((_, r) => {
  const ymid = (ROW_Y[r] + ROW_Y[r + 1]) / 2
  const top = ROW_Y[r] + G / 2
  const bottom = ROW_Y[r + 1] - G / 2
  return [0, 1, 2].map((c) => {
    const xl = CUTS[r][c] + (c === 0 ? 0 : G / 2)
    const xr = CUTS[r][c + 1] - (c === 2 ? 0 : G / 2)
    const pts: Pt[] = [corner(top, xl, ymid), corner(top, xr, ymid), corner(bottom, xr, ymid), corner(bottom, xl, ymid)]
    const xs = pts.map((p) => p[0])
    const ys = pts.map((p) => p[1])
    const x0 = Math.max(Math.min(...xs), -10)
    const y0 = Math.max(Math.min(...ys), -10)
    const x1 = Math.min(Math.max(...xs), VIEW)
    const y1 = Math.min(Math.max(...ys), VIEW)
    return {
      points: pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' '),
      x: x0,
      y: y0,
      w: x1 - x0,
      h: y1 - y0,
    }
  })
})

type TileProps = {
  tile: MosaicTile
  index: number
  clipId: string
  progress: MotionValue<number>
  still: boolean
}

function Tile({ tile, index, clipId, progress, still }: TileProps) {
  const g = GEOMETRY[index]
  // Neighbouring columns slide in opposite directions.
  const range: [number, number] = still ? [REST, REST] : index % 3 === 1 ? [DRIFT[1], DRIFT[0]] : DRIFT
  const y = useTransform(progress, [0, 1], range)

  return (
    <motion.g
      className="mosaic__tile"
      role="img"
      aria-label={tile.alt}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1.1, delay: index * 0.08, ease: EASE }}
    >
      {/* clip on the outer group; slide on a middle group; zoom on the image — each transform stays separate */}
      <g clipPath={`url(#${clipId})`}>
        <motion.g style={{ y }}>
          <image
            className="mosaic__img"
            href={tile.src}
            x={g.x}
            y={g.y}
            width={g.w}
            height={g.h}
            preserveAspectRatio={`${tile.focus ?? 'xMidYMid'} slice`}
            style={{ ['--zoom' as string]: ZOOM }}
          />
        </motion.g>
      </g>
    </motion.g>
  )
}

export default function Mosaic({ tiles, label }: { tiles: MosaicTile[]; label: string }) {
  const uid = useId().replace(/:/g, '')
  const wrap = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start end', 'end start'] })

  return (
    <div className="mosaic-wrap" ref={wrap}>
      <svg className="mosaic" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMin slice" role="group" aria-label={label}>
        <defs>
          {GEOMETRY.map((g, i) => (
            <clipPath id={`${uid}-${i}`} key={i}>
              <polygon points={g.points} />
            </clipPath>
          ))}
        </defs>

        {tiles.slice(0, GEOMETRY.length).map((t, i) => (
          <Tile key={t.src} tile={t} index={i} clipId={`${uid}-${i}`} progress={scrollYProgress} still={!!reduce} />
        ))}
      </svg>
    </div>
  )
}
