import { motion } from 'framer-motion'

/** Decorative animated SVGs. All are aria-hidden; motion is CSS/Framer and respects prefers-reduced-motion. */
const A = '#A78BFA'

export function SourceOrbit({ className = '' }: { className?: string }) {
  const node = (x: number, y: number, r = 6, o = 1) => <circle cx={x} cy={y} r={r} fill={A} opacity={o} />
  return (
    <svg viewBox="0 0 320 320" className={className} aria-hidden fill="none">
      <circle cx="160" cy="160" r="150" stroke={A} strokeOpacity=".08" />
      <g className="svg-orbit-a"><circle cx="160" cy="160" r="120" stroke={A} strokeOpacity=".25" strokeDasharray="2 7" />{node(160, 40)}{node(264, 220, 5, .8)}{node(56, 220, 4, .6)}</g>
      <g className="svg-orbit-b"><circle cx="160" cy="160" r="82" stroke={A} strokeOpacity=".3" strokeDasharray="4 6" />{node(242, 160, 5)}{node(119, 231, 4, .7)}</g>
      <g className="svg-orbit-c"><circle cx="160" cy="160" r="52" stroke={A} strokeOpacity=".35" />{node(160, 108, 4)}</g>
      <circle className="svg-pulse" cx="160" cy="160" r="30" stroke={A} strokeOpacity=".6" />
      <circle className="svg-pulse svg-pulse-2" cx="160" cy="160" r="30" stroke={A} strokeOpacity=".6" />
      <circle cx="160" cy="160" r="30" fill="#202024" stroke={A} strokeWidth="1.5" />
      <g stroke="#F5F5F5" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M160 149 Q150 144 140 147 V173 L156 174 Q159 175 160 178" /><path d="M160 149 Q170 144 180 147 V173 L164 174 Q161 175 160 178" /></g>
    </svg>
  )
}

export function HealthGauge({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 236" className={className} aria-hidden fill="none">
      <path d="M40 170 A120 120 0 0 1 280 170" stroke="#fff" strokeOpacity=".08" strokeWidth="14" strokeLinecap="round" />
      <motion.path d="M40 170 A120 120 0 0 1 280 170" stroke={A} strokeWidth="14" strokeLinecap="round" pathLength={1} strokeDasharray={1}
        initial={{ strokeDashoffset: 1 }} whileInView={{ strokeDashoffset: 0.2 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }} />
      <text x="160" y="150" textAnchor="middle" fontFamily="Georgia,serif" fontSize="34" fill="#F5F5F5">Healthy</text>
      <text x="160" y="186" textAnchor="middle" fontFamily="sans-serif" fontSize="11" letterSpacing="3" fill="#8A8A94">ILLUSTRATIVE</text>
      <motion.polyline points="40,226 80,216 120,220 160,208 200,212 240,200 280,204" stroke={A} strokeOpacity=".7" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1}
        initial={{ strokeDashoffset: 1 }} whileInView={{ strokeDashoffset: 0 }} viewport={{ once: true }} transition={{ duration: 1.8, delay: 0.4 }} />
      {[0, 1, 2].map(i => <circle key={i} className="svg-blink" cx={120 + i * 40} cy="40" r="3" fill={A} style={{ animationDelay: `${i * 0.5}s` }} />)}
    </svg>
  )
}

export function OfflineArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 240" className={className} aria-hidden fill="none">
      <path d="M70 120 a26 26 0 0 1 4-51 a36 36 0 0 1 68 8 a24 24 0 0 1 2 43 Z" stroke={A} strokeWidth="2" fill={A} fillOpacity=".08" />
      <path className="svg-flow" d="M108 130 C150 160 190 160 236 130" stroke={A} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M228 120 l10 10 l-14 6" stroke={A} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="236" y="46" width="84" height="150" rx="16" stroke="#F5F5F5" strokeOpacity=".5" strokeWidth="2" fill="#202024" />
      <rect x="262" y="52" width="32" height="7" rx="3.5" fill="#0C0C0E" />
      {[0, 1, 2].map(i => <g key={i}><rect x="248" y={74 + i * 34} width="60" height="24" rx="6" fill="#fff" fillOpacity=".06" /><circle className="svg-blink" cx="294" cy={86 + i * 34} r="5" fill={A} style={{ animationDelay: `${i * 0.6}s` }} /></g>)}
      <path d="M40 200 h110" stroke={A} strokeOpacity=".25" strokeDasharray="3 6" />
      <g stroke={A} strokeWidth="2" strokeLinecap="round"><path d="M62 214 l-6-6 M62 214 l8-8" /><path d="M62 214 v-9" /></g>
    </svg>
  )
}

export function ShelfArt({ className = '' }: { className?: string }) {
  const books = [[40, 70, .9], [72, 96, .6], [104, 82, 1], [136, 110, .7], [168, 88, .85], [200, 104, .55], [232, 76, .95]] as const
  return (
    <svg viewBox="0 0 320 200" className={className} aria-hidden fill="none">
      {books.map(([x, h, o], i) => <rect key={x} className="svg-bob" x={x} y={150 - h} width="26" height={h} rx="4" fill={A} fillOpacity={o * 0.35} stroke={A} strokeOpacity={o} style={{ animationDelay: `${i * 0.35}s` }} />)}
      <path d="M24 152 H296" stroke="#F5F5F5" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 176 H296" stroke="#F5F5F5" strokeOpacity=".12" strokeWidth="3" strokeLinecap="round" />
      <circle className="svg-pulse" cx="283" cy="62" r="10" stroke={A} />
      <circle cx="283" cy="62" r="4" fill={A} />
    </svg>
  )
}

export function PrivacyShield({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 300" className={className} aria-hidden fill="none">
      <circle className="svg-pulse" cx="140" cy="150" r="90" stroke={A} strokeOpacity=".5" />
      <circle className="svg-pulse svg-pulse-2" cx="140" cy="150" r="90" stroke={A} strokeOpacity=".5" />
      <circle className="svg-pulse svg-pulse-3" cx="140" cy="150" r="90" stroke={A} strokeOpacity=".5" />
      <path d="M140 52 L216 80 V148 C216 196 184 232 140 250 C96 232 64 196 64 148 V80 Z" fill="#202024" stroke={A} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="112" y="136" width="56" height="44" rx="8" stroke="#F5F5F5" strokeWidth="2.5" />
      <path d="M122 136 v-12 a18 18 0 0 1 36 0 v12" stroke="#F5F5F5" strokeWidth="2.5" strokeLinecap="round" />
      <circle className="svg-blink" cx="140" cy="158" r="5" fill={A} />
    </svg>
  )
}
