/**
 * Rambla Logo — SVG recreation of the restaurant sign.
 *
 * variant="sign"   → full arch version with black background (footer, splash)
 * variant="inline" → transparent background, compact (navbar)
 * variant="mark"   → lettermark only, for favicon/small contexts
 */
export default function Logo({ variant = 'inline', className = '', width, height }) {
  if (variant === 'mark') return <LogoMark width={width || 40} height={height || 40} className={className} />
  if (variant === 'sign') return <LogoSign width={width || 220} height={height || 148} className={className} />
  return <LogoInline width={width || 164} height={height || 58} className={className} />
}

/* ─── Full arch sign (footer / hero watermark) ─────────────────────────── */
function LogoSign({ width, height, className }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 280 188"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Рамбла Ресторант"
      role="img"
      className={className}
    >
      <defs>
        <clipPath id="arch-clip">
          <path d="M4,188 L4,72 Q4,4 140,2 Q276,4 276,72 L276,188 Z" />
        </clipPath>
      </defs>

      {/* Arch background */}
      <path
        d="M4,188 L4,72 Q4,4 140,2 Q276,4 276,72 L276,188 Z"
        fill="#111111"
        stroke="#2a2a2a"
        strokeWidth="1.5"
      />

      {/* Subtle inner border */}
      <path
        d="M12,188 L12,74 Q12,14 140,10 Q268,14 268,74 L268,188 Z"
        fill="none"
        stroke="#2e2e2e"
        strokeWidth="1"
      />

      {/* "Рамбла" — red script */}
      <text
        x="138"
        y="96"
        textAnchor="middle"
        fill="#A51C30"
        fontFamily="'Marck Script', 'Dancing Script', cursive"
        fontSize="60"
        fontWeight="400"
        letterSpacing="1"
      >
        Рамбла
      </text>

      {/* Red swoosh underline — hand-drawn feel */}
      <path
        d="M22,108 C 60,101 120,99 180,103 C 210,105 238,110 258,114"
        stroke="#A51C30"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />

      {/* "Ресторант" — white script, offset right like the sign */}
      <text
        x="162"
        y="152"
        textAnchor="middle"
        fill="rgba(255,255,255,0.92)"
        fontFamily="'Marck Script', 'Dancing Script', cursive"
        fontSize="30"
        fontWeight="400"
        letterSpacing="0.5"
      >
        Ресторант
      </text>
    </svg>
  )
}

/* ─── Inline / navbar version (transparent bg) ─────────────────────────── */
function LogoInline({ width, height, className }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 64"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Рамбла Ресторант"
      role="img"
      className={className}
    >
      {/* "Рамбла" */}
      <text
        x="96"
        y="38"
        textAnchor="middle"
        fill="#A51C30"
        fontFamily="'Marck Script', 'Dancing Script', cursive"
        fontSize="42"
        fontWeight="400"
        letterSpacing="1"
      >
        Рамбла
      </text>

      {/* Red swoosh */}
      <path
        d="M10,45 C 50,40 130,40 186,46"
        stroke="#A51C30"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />

      {/* "Ресторант" */}
      <text
        x="128"
        y="61"
        textAnchor="middle"
        fill="rgba(255,255,255,0.80)"
        fontFamily="'Marck Script', 'Dancing Script', cursive"
        fontSize="21"
        fontWeight="400"
        letterSpacing="0.3"
      >
        Ресторант
      </text>
    </svg>
  )
}

/* ─── Lettermark — for favicon ──────────────────────────────────────────── */
function LogoMark({ width, height, className }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Rambla"
      role="img"
      className={className}
    >
      <rect width="40" height="40" rx="4" fill="#111111" />
      <text
        x="20"
        y="28"
        textAnchor="middle"
        fill="#A51C30"
        fontFamily="'Marck Script', 'Dancing Script', cursive"
        fontSize="28"
        fontWeight="400"
      >
        Р
      </text>
      <line x1="4" y1="35" x2="36" y2="35" stroke="#A51C30" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
