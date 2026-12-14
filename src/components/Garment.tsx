import type { GarmentKind, Tone } from '../data/types'
import { JERSEY_BODY } from './Jersey'

const SHORTS_BODY = 'M96 140 L304 140 L338 410 L222 410 L200 268 L178 410 L62 410 Z'
const TEE_BODY =
  'M128 92 L156 80 C170 112 230 112 244 80 L272 92 L362 142 L330 204 L292 184 L292 440 L108 440 L108 184 L70 204 L38 142 Z'

const fills: Record<Tone, { fill: string; stroke: string; detail: string }> = {
  ink: { fill: '#0b0b0b', stroke: '#0b0b0b', detail: '#fafaf8' },
  paper: { fill: '#ffffff', stroke: '#0b0b0b', detail: '#0b0b0b' },
  grey: { fill: '#c9c7c0', stroke: '#8a877f', detail: '#0b0b0b' },
}

type Props = { kind: GarmentKind; tone?: Tone; className?: string }

/** Neutral garment silhouettes — stand-ins until real product photography arrives. */
export default function Garment({ kind, tone = 'ink', className }: Props) {
  const t = fills[tone]
  return (
    <svg className={className} viewBox="0 0 400 520" fill="none" aria-hidden="true" focusable="false" strokeLinejoin="round" strokeLinecap="round">
      {kind === 'jersey' && <Jersey t={t} />}
      {kind === 'shorts' && <Shorts t={t} />}
      {kind === 'tee' && <Tee t={t} />}
      {kind === 'set' && (
        <>
          <g transform="translate(6 36) scale(.62)">
            <Jersey t={t} />
          </g>
          <g transform="translate(172 206) scale(.62)">
            <Shorts t={t} />
          </g>
        </>
      )}
    </svg>
  )
}

type Style = (typeof fills)[Tone]

function Jersey({ t }: { t: Style }) {
  return (
    <>
      <path d={JERSEY_BODY} fill={t.fill} stroke={t.stroke} strokeWidth="2" />
      <path d="M168 24 C168 78 182 98 200 98 C218 98 232 78 232 24" stroke={t.detail} strokeWidth="5" />
      <path d="M272 24 C272 96 298 138 342 156 M58 156 C102 138 128 96 128 24" stroke={t.detail} strokeWidth="5" />
      <text x="200" y="262" textAnchor="middle" fontFamily="Bitter, Georgia, serif" fontWeight="700" fontSize="84" fill={t.detail}>
        LB
      </text>
      <path d="M65.4 462 H334.6" stroke={t.detail} strokeWidth="2" />
    </>
  )
}

function Shorts({ t }: { t: Style }) {
  return (
    <>
      <path d={SHORTS_BODY} fill={t.fill} stroke={t.stroke} strokeWidth="2" />
      <path d="M96 168 H304" stroke={t.detail} strokeWidth="2" />
      <path d="M100 176 L72 400 M300 176 L328 400" stroke={t.detail} strokeWidth="2" opacity=".55" />
      <text x="200" y="250" textAnchor="middle" fontFamily="Bitter, Georgia, serif" fontWeight="700" fontSize="34" fill={t.detail}>
        LB
      </text>
    </>
  )
}

function Tee({ t }: { t: Style }) {
  return (
    <>
      <path d={TEE_BODY} fill={t.fill} stroke={t.stroke} strokeWidth="2" />
      <path d="M156 80 C170 112 230 112 244 80" stroke={t.detail} strokeWidth="5" />
      <text x="200" y="258" textAnchor="middle" fontFamily="Bitter, Georgia, serif" fontWeight="700" fontSize="76" fill={t.detail}>
        LB
      </text>
      <path d="M108 414 H292" stroke={t.detail} strokeWidth="2" />
    </>
  )
}
