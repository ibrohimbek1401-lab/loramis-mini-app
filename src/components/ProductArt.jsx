import { useId } from 'react'

// Rangga moslashuvchi moda-illyustratsiya (haqiqiy rasm bo'lmaganda ishlatiladi).
// Fon — do'kon interyeridagi kabi yoritilgan ark.

const SKIN = '#e8c8a6'

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16)
  const f = (c) => Math.max(0, Math.min(255, Math.round(c + amt * 255)))
  const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255)
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}

export default function ProductArt({ kind = 'abaya', variant, color = '#1d1a1c', hijab, className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const hc = hijab || shade(color, 0.08)
  const dark = shade(color, -0.08)

  return (
    <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id={`sh${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0.04" />
          <stop offset="1" stopColor="#000" stopOpacity="0.12" />
        </linearGradient>
        <radialGradient id={`gl${uid}`} cx="0.5" cy="0.35" r="0.6">
          <stop offset="0" stopColor="#fff8ea" />
          <stop offset="1" stopColor="#efe1ca" />
        </radialGradient>
        <radialGradient id={`vv${uid}`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Interyer: devor, yorug' ark, pol */}
      <rect width="300" height="400" fill="#e9dcc7" />
      <path d="M44 400 V172 A106 106 0 0 1 256 172 V400 Z" fill={`url(#gl${uid})`} />
      <path d="M58 400 V174 A92 92 0 0 1 242 174 V400" fill="none" stroke="#c9a46a" strokeWidth="2.5" opacity="0.75" />
      <rect y="362" width="300" height="38" fill="#e2d2ba" />
      <ellipse cx="150" cy="392" rx="92" ry="7" fill="#000" opacity="0.13" />

      {kind === 'abaya' ? (
        <g>
          {/* Yenglar */}
          <path d="M114 158 C96 186 84 236 80 300 L104 304 C108 258 116 214 126 184 Z" fill={dark} />
          <path d="M186 158 C204 186 216 236 220 300 L196 304 C192 258 184 214 174 184 Z" fill={dark} />
          <ellipse cx="92" cy="307" rx="9" ry="7" fill={SKIN} />
          <ellipse cx="208" cy="307" rx="9" ry="7" fill={SKIN} />
          {/* Libos */}
          <path d="M112 150 C100 172 95 205 92 245 L70 392 L230 392 L208 245 C205 205 200 172 188 150 Z" fill={color} />
          {variant === 'kimono' && (
            <>
              <path d="M140 160 L128 392 L172 392 L160 160 Z" fill={hc} />
              <path d="M140 160 L128 392 M160 160 L172 392" stroke={shade(color, -0.15)} strokeWidth="3" />
            </>
          )}
          <path d="M112 150 C100 172 95 205 92 245 L70 392 L230 392 L208 245 C205 205 200 172 188 150 Z" fill={`url(#sh${uid})`} />
          {variant === 'velvet' && (
            <path d="M112 150 C100 172 95 205 92 245 L70 392 L230 392 L208 245 C205 205 200 172 188 150 Z" fill={`url(#vv${uid})`} />
          )}
          {/* Burmalar */}
          <g stroke="#000" strokeOpacity="0.18" strokeWidth="2" fill="none" strokeLinecap="round">
            {variant !== 'kimono' && <path d="M150 180 L150 388" />}
            <path d="M126 245 L112 388" />
            <path d="M174 245 L188 388" />
          </g>
          {variant === 'belt' && (
            <g>
              <path d="M95 232 L205 232 L206 242 L94 242 Z" fill="#c9a46a" />
              <rect x="143" y="229" width="14" height="16" rx="3" fill="none" stroke="#f3e2bd" strokeWidth="2.5" />
            </g>
          )}
          {(variant === 'velvet' || variant === 'embroidery') && (
            <g fill="#d9b874">
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={i}>
                  <circle cx={84 + i * 5} cy={293 + (i % 2) * 3} r="1.8" />
                  <circle cx={196 + i * 5} cy={293 + (i % 2) * 3} r="1.8" />
                </g>
              ))}
              {variant === 'embroidery' &&
                [
                  [134, 196], [140, 190], [146, 198], [138, 204], [128, 206], [160, 212], [166, 206], [170, 216], [162, 222], [131, 222],
                ].map(([x, y], i) => <circle key={`e${i}`} cx={x} cy={y} r={i % 3 === 0 ? 3 : 2} opacity="0.9" />)}
            </g>
          )}
        </g>
      ) : (
        <path d="M118 160 C106 190 100 230 98 270 L84 392 L216 392 L202 270 C200 230 194 190 182 160 Z" fill="#d6c6ae" />
      )}

      {/* Hijob */}
      {kind === 'abaya' ? (
        <path d="M150 56 C124 56 110 76 112 104 C113 126 106 146 100 168 C120 180 180 180 200 168 C194 146 187 126 188 104 C190 76 176 56 150 56 Z" fill={hc} />
      ) : (
        <g>
          <path d="M150 50 C120 50 104 74 106 104 C108 140 86 190 72 266 C110 290 190 290 228 266 C214 190 192 140 194 104 C196 74 180 50 150 50 Z" fill={color} />
          <path d="M150 50 C120 50 104 74 106 104 C108 140 86 190 72 266 C110 290 190 290 228 266 C214 190 192 140 194 104 C196 74 180 50 150 50 Z" fill={`url(#sh${uid})`} />
          <path d="M120 150 C130 200 126 240 118 276 M178 150 C170 200 174 240 182 276" stroke="#000" strokeOpacity="0.15" strokeWidth="2" fill="none" />
          {variant === 'pattern' && (
            <g fill="#e6c785" opacity="0.9">
              {Array.from({ length: 18 }).map((_, i) => {
                const x = 100 + (i % 6) * 20 + (Math.floor(i / 6) % 2) * 10
                const y = 196 + Math.floor(i / 6) * 22
                return <path key={i} d={`M${x} ${y - 5} L${x + 4} ${y} L${x} ${y + 5} L${x - 4} ${y} Z`} />
              })}
            </g>
          )}
        </g>
      )}
      {/* Yuz (minimalist, chehrasiz uslub) */}
      <ellipse cx="150" cy="101" rx="15.5" ry="19.5" fill={SKIN} />
      <ellipse cx="150" cy="101" rx="18" ry="22" fill="none" stroke={kind === 'abaya' ? hc : color} strokeWidth="5" />
    </svg>
  )
}
