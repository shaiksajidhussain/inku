import { useState } from 'react'
import { motion } from 'framer-motion'
import { Cover } from './art/Covers'

interface Theme { id: string; name: string; bg: string; a: string; b: string; accent: string }
const themes: Theme[] = [
  { id: 'midnight', name: 'Midnight', bg: '#0C0C0E', a: 'rgba(167,139,250,.35)', b: 'rgba(80,60,140,.3)', accent: '#A78BFA' },
  { id: 'amethyst', name: 'Amethyst', bg: '#120B1F', a: 'rgba(168,85,247,.45)', b: 'rgba(99,60,190,.35)', accent: '#C084FC' },
  { id: 'crimson', name: 'Crimson Eclipse', bg: '#120709', a: 'rgba(225,50,70,.42)', b: 'rgba(120,20,40,.4)', accent: '#F26D7D' },
  { id: 'ocean', name: 'Ocean', bg: '#071017', a: 'rgba(56,140,220,.4)', b: 'rgba(20,90,140,.35)', accent: '#6CB6F5' },
  { id: 'sakura', name: 'Sakura', bg: '#150B10', a: 'rgba(244,140,180,.38)', b: 'rgba(180,80,120,.3)', accent: '#F4A8C8' },
]

/** Illustrative theme selector: swaps a CSS-gradient "Living Aurora" preview. Colours approximate the in-app themes. */
export default function ThemePreview() {
  const [i, setI] = useState(0)
  const t = themes[i]
  return (
    <div>
      <motion.div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] border border-white/10 sm:aspect-[5/4] sm:max-w-none" animate={{ backgroundColor: t.bg }} transition={{ duration: 0.7 }}>
        <motion.div aria-hidden className="absolute inset-0" style={{ backgroundSize: '200% 200%', animation: 'themeShift 16s ease-in-out infinite' }}
          animate={{ backgroundImage: `radial-gradient(60% 60% at 25% 20%, ${t.a}, transparent 70%), radial-gradient(55% 55% at 80% 85%, ${t.b}, transparent 70%)` }} transition={{ duration: 0.7 }} />
        <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
          <div><p className="text-[11px] uppercase tracking-[0.25em]" style={{ color: t.accent }}>Continue reading</p>
            <p className="mt-2 font-display text-3xl sm:text-4xl">Your story, your light.</p></div>
          <div className="flex items-end justify-between gap-4">
            <div className="glass flex flex-1 items-center gap-3 p-3"><Cover id="orbit" className="h-16 w-11 shrink-0 overflow-hidden rounded-md" /><div className="min-w-0 flex-1"><p className="truncate font-display text-sm">Orbit Zero</p><p className="text-[11px] text-fg-mute">Ch. 12 · illustrative</p><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"><motion.div className="h-full rounded-full" animate={{ backgroundColor: t.accent }} style={{ width: '62%' }} /></div></div></div>
            <motion.span className="rounded-full px-5 py-2.5 text-sm font-medium text-ink" animate={{ backgroundColor: t.accent }}>Continue</motion.span>
          </div>
        </div>
      </motion.div>
      <div role="radiogroup" aria-label="Theme" className="mt-5 flex flex-wrap justify-center gap-2">
        {themes.map((th, k) => (
          <button key={th.id} role="radio" aria-checked={k === i} onClick={() => setI(k)}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${k === i ? 'border-accent bg-accent/15' : 'border-white/10 hover:bg-white/5'}`}>
            <span className="h-3 w-3 rounded-full" style={{ background: th.accent }} aria-hidden />{th.name}
          </button>
        ))}
      </div>
      <p className="mt-3 text-center text-xs text-fg-mute">Illustrative preview. Theme colours are approximations of the in-app themes.</p>
    </div>
  )
}
