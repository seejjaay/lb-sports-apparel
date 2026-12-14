/**
 * The brand jersey, drawn once in SVG so the "blank" and "designed" versions
 * share identical geometry and line up perfectly inside the before/after slider.
 */
export const JERSEY_BODY =
  'M128 24 L168 24 C168 78 182 98 200 98 C218 98 232 78 232 24 L272 24 C272 96 298 138 342 156 L334 488 L66 488 L58 156 C102 138 128 96 128 24 Z'

const NECK = 'M168 24 C168 78 182 98 200 98 C218 98 232 78 232 24'
const ARM_R = 'M272 24 C272 96 298 138 342 156'
const ARM_L = 'M58 156 C102 138 128 96 128 24'

type Props = { variant: 'blank' | 'designed'; className?: string }

export default function Jersey({ variant, className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 520"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {variant === 'blank' ? <Blank /> : <Designed />}
    </svg>
  )
}

function Blank() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={JERSEY_BODY} fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.6" />
      {/* inset stitch line */}
      <path
        d={JERSEY_BODY}
        transform="translate(200 260) scale(.955) translate(-200 -260)"
        stroke="#8a877f"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      {/* print area */}
      <rect x="128" y="168" width="144" height="196" stroke="#0b0b0b" strokeWidth="1" strokeDasharray="6 5" />
      <text x="200" y="272" textAnchor="middle" fontFamily="Raleway, sans-serif" fontSize="9" fontWeight="600" letterSpacing="3.5" fill="#6b6862">
        PRINT AREA
      </text>
      {/* chest dimension */}
      <g stroke="#0b0b0b" strokeWidth="1">
        <path d="M58 396 H342" />
        <path d="M58 389 V403 M342 389 V403" />
      </g>
      <rect x="150" y="386" width="100" height="20" fill="#ffffff" />
      <text x="200" y="400" textAnchor="middle" fontFamily="Raleway, sans-serif" fontSize="10" fontWeight="600" letterSpacing="2.5" fill="#0b0b0b">
        CHEST 52 CM
      </text>
      {/* length dimension */}
      <g stroke="#0b0b0b" strokeWidth="1">
        <path d="M374 24 V488" />
        <path d="M367 24 H381 M367 488 H381" />
      </g>
      <rect x="364" y="232" width="20" height="56" fill="#ffffff" />
      <text transform="translate(378 260) rotate(-90)" textAnchor="middle" fontFamily="Raleway, sans-serif" fontSize="10" fontWeight="600" letterSpacing="2.5" fill="#0b0b0b">
        72 CM
      </text>
    </g>
  )
}

function Designed() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={JERSEY_BODY} fill="#0b0b0b" />
      {/* binding */}
      <g stroke="#fafaf8" strokeWidth="5">
        <path d={NECK} />
        <path d={ARM_R} />
        <path d={ARM_L} />
      </g>
      {/* side panels */}
      <g stroke="#fafaf8" strokeWidth="1.5">
        <path d="M82 170 L90 488" />
        <path d="M318 170 L310 488" />
        <path d="M89 170 L97 488" opacity=".45" />
        <path d="M311 170 L303 488" opacity=".45" />
      </g>
      {/* hem */}
      <g stroke="#fafaf8" strokeWidth="1.5">
        <path d="M65.4 462 H334.6" />
        <path d="M65.7 470 H334.3" opacity=".45" />
      </g>
      {/* chest mark */}
      <text x="200" y="244" textAnchor="middle" fontFamily="Bitter, Georgia, serif" fontWeight="700" fontSize="84" fill="#fafaf8">
        LB
      </text>
      <text x="200" y="272" textAnchor="middle" fontFamily="Raleway, sans-serif" fontWeight="600" fontSize="10" letterSpacing="7" fill="#fafaf8">
        APPAREL
      </text>
      <text x="200" y="372" textAnchor="middle" fontFamily="Bitter, Georgia, serif" fontWeight="600" fontSize="76" fill="#fafaf8">
        23
      </text>
    </g>
  )
}
