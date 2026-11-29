import type { ReactNode } from 'react'

/**
 * ORIGINAL, fictional manga covers drawn in SVG for illustrative previews. Titles are invented; any resemblance to a
 * real series is coincidental. These are NOT screenshots and are always labelled "Illustrative" where shown.
 */
export interface CoverDef { id: string; title: string; kanji: string; c1: string; c2: string; ink: string; motif: (ink: string) => ReactNode }

const stars = (ink: string, pts: [number, number, number][]) => pts.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={ink} opacity=".8" />)

export const covers: CoverDef[] = [
  { id: 'veilbound', title: 'Veilbound', kanji: '影', c1: '#2b1b4d', c2: '#7c5ce0', ink: '#F5F5F5', motif: ink => (<>
      <circle cx="104" cy="104" r="58" fill={ink} opacity=".92" />
      <path d="M20 190 L70 120 L110 170 L150 110 L190 190 Z" fill="#150d2b" />
      <path d="M40 40 L168 176" stroke="#0C0C0E" strokeWidth="5" strokeLinecap="round" />
      <path d="M52 30 L176 150" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" opacity=".8" /></>) },
  { id: 'lantern', title: 'Hollow Lantern', kanji: '灯', c1: '#3a0f1f', c2: '#e4572e', ink: '#FFE9B8', motif: ink => (<>
      <circle cx="100" cy="115" r="70" fill={ink} opacity=".18" /><circle cx="100" cy="115" r="42" fill={ink} opacity=".25" />
      <path d="M100 20 V62" stroke={ink} strokeWidth="3" /><rect x="72" y="62" width="56" height="78" rx="14" fill="#7a1d1d" stroke={ink} strokeWidth="3" />
      <path d="M72 90 H128 M72 112 H128" stroke={ink} strokeWidth="2" opacity=".7" /><rect x="88" y="140" width="24" height="14" rx="3" fill={ink} />
      {stars(ink, [[30, 50, 2], [168, 70, 3], [150, 150, 2], [40, 160, 3]])}</>) },
  { id: 'stormline', title: 'Stormline Academy', kanji: '嵐', c1: '#0b2545', c2: '#13a8c4', ink: '#EAFBFF', motif: ink => (<>
      <path d="M0 70 Q60 20 120 60 T200 40" stroke={ink} strokeWidth="3" fill="none" opacity=".6" /><path d="M0 100 Q60 50 120 90 T200 70" stroke={ink} strokeWidth="2" fill="none" opacity=".4" />
      <path d="M118 20 L92 98 H122 L100 170" stroke="#FFE066" strokeWidth="5" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M30 200 V140 H60 V110 L76 90 L92 110 V140 H140 V120 H170 V200 Z" fill="#06182f" /><path d="M76 90 V70" stroke={ink} strokeWidth="2" /></>) },
  { id: 'cinder', title: 'Cinder & Crow', kanji: '灰', c1: '#1a1a1a', c2: '#b3261e', ink: '#F5F5F5', motif: ink => (<>
      <circle cx="104" cy="112" r="64" fill="#e4572e" opacity=".9" />
      <path d="M40 120 Q70 70 112 96 Q130 70 164 80 Q146 98 150 116 Q168 120 176 140 Q140 128 120 140 Q96 170 60 150 Q50 140 40 120 Z" fill="#0c0c0e" />
      <circle cx="128" cy="98" r="3" fill={ink} />{stars(ink, [[30, 40, 1.6], [60, 190, 2], [150, 190, 1.6], [176, 40, 2.2], [84, 30, 1.4]])}</>) },
  { id: 'papermoon', title: 'Paper Moon Café', kanji: '月', c1: '#f6d6c8', c2: '#c46a8a', ink: '#3b1d2e', motif: ink => (<>
      <path d="M118 36 A62 62 0 1 0 170 128 A52 52 0 1 1 118 36 Z" fill="#fff6e6" />
      <path d="M62 150 H138 V176 Q138 196 118 196 H82 Q62 196 62 176 Z" fill={ink} /><path d="M138 158 H152 Q164 158 164 170 Q164 182 152 182 H138" stroke={ink} strokeWidth="5" fill="none" />
      <path d="M86 140 Q92 124 86 110 M110 140 Q116 124 110 110" stroke="#fff6e6" strokeWidth="4" fill="none" strokeLinecap="round" />
      {stars('#fff6e6', [[34, 44, 2.4], [60, 80, 1.6], [170, 36, 2], [28, 120, 1.8]])}</>) },
  { id: 'ninthgate', title: 'Ninth Gate', kanji: '門', c1: '#0f2b1f', c2: '#3ba776', ink: '#E8FFF3', motif: ink => (<>
      <rect x="34" y="70" width="132" height="10" rx="3" fill="#b3261e" /><rect x="22" y="52" width="156" height="12" rx="4" fill="#b3261e" />
      <rect x="54" y="80" width="14" height="116" fill="#b3261e" /><rect x="132" y="80" width="14" height="116" fill="#b3261e" /><rect x="54" y="104" width="92" height="7" fill="#b3261e" />
      <ellipse cx="100" cy="200" rx="120" ry="16" fill={ink} opacity=".22" /><ellipse cx="60" cy="170" rx="70" ry="10" fill={ink} opacity=".15" />
      <circle cx="150" cy="30" r="16" fill={ink} opacity=".85" /></>) },
  { id: 'saltwind', title: 'Saltwind Sisters', kanji: '塩', c1: '#0a3d62', c2: '#f5b041', ink: '#FFF8E7', motif: ink => (<>
      <circle cx="140" cy="60" r="30" fill="#ffd166" /><path d="M100 70 V150 L150 150 Z" fill={ink} /><path d="M92 90 V150 L60 150 Z" fill={ink} opacity=".85" /><path d="M54 154 H156 L140 172 H70 Z" fill="#7a3b1d" />
      <path d="M0 176 Q25 160 50 176 T100 176 T150 176 T200 176 V230 H0 Z" fill="#0a3d62" /><path d="M0 196 Q25 182 50 196 T100 196 T150 196 T200 196 V230 H0 Z" fill="#06283f" /></>) },
  { id: 'orbit', title: 'Orbit Zero', kanji: '星', c1: '#12002b', c2: '#ff5e9c', ink: '#FFF0F7', motif: ink => (<>
      <circle cx="100" cy="112" r="46" fill="#ffb3d1" /><path d="M64 98 Q100 86 136 100 M58 120 Q100 108 142 122" stroke="#ff5e9c" strokeWidth="5" fill="none" opacity=".7" />
      <ellipse cx="100" cy="112" rx="88" ry="18" fill="none" stroke={ink} strokeWidth="4" transform="rotate(-18 100 112)" /><circle cx="172" cy="88" r="7" fill={ink} />
      {stars(ink, [[30, 40, 1.8], [60, 180, 2.2], [160, 190, 1.6], [176, 36, 2.2], [24, 130, 1.6], [120, 30, 1.4]])}</>) },
]

export function Cover({ id, className = '' }: { id: string; className?: string }) {
  const c = covers.find(x => x.id === id) ?? covers[0]
  const g = `g-${c.id}`, h = `h-${c.id}`
  return (
    <svg viewBox="0 0 200 300" className={className} role="img" aria-label={`Illustrative cover: ${c.title} (fictional)`}>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0.8" y2="1"><stop offset="0" stopColor={c.c1} /><stop offset="1" stopColor={c.c2} /></linearGradient>
        <pattern id={h} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="2.5" cy="2.5" r="1.7" fill="#000" opacity=".22" /></pattern>
        <linearGradient id={`f-${c.id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".78" /></linearGradient>
      </defs>
      <rect width="200" height="300" fill={`url(#${g})`} />
      <g>{c.motif(c.ink)}</g>
      <rect y="120" width="200" height="180" fill={`url(#${h})`} />
      <rect y="190" width="200" height="110" fill={`url(#f-${c.id})`} />
      <text x="186" y="40" fontSize="30" fill={c.ink} opacity=".9" textAnchor="end" fontFamily="'Hiragino Mincho ProN','Yu Mincho',serif">{c.kanji}</text>
      <text x="14" y="262" fontSize="19" fill="#fff" fontFamily="'Hiragino Mincho ProN','Yu Mincho',Georgia,serif" fontWeight="700">{c.title.length > 15 ? c.title.split(' ').slice(0, -1).join(' ') : c.title}</text>
      {c.title.length > 15 && <text x="14" y="282" fontSize="19" fill="#fff" fontFamily="'Hiragino Mincho ProN','Yu Mincho',Georgia,serif" fontWeight="700">{c.title.split(' ').slice(-1)[0]}</text>}
      <text x="14" y={c.title.length > 15 ? 296 : 282} fontSize="8" letterSpacing="2.5" fill={c.ink} opacity=".8" fontFamily="sans-serif">VOL. 1 · ILLUSTRATIVE</text>
    </svg>
  )
}
