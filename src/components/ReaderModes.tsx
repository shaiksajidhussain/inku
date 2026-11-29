import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Shot } from './PhoneMockup'
import { shotAvailable } from '../config/site'

const modes = [
  { id: 'rtl', name: 'Right to left', file: 'reader-rtl.webp', text: 'The traditional manga direction: swipe or tap to turn pages from right to left.' },
  { id: 'ltr', name: 'Left to right', file: 'reader-ltr.webp', text: 'For comics and translated works that read left to right.' },
  { id: 'vertical', name: 'Vertical', file: 'reader-vertical.webp', text: 'Continuous vertical scrolling, one chapter flowing into the next.' },
  { id: 'webtoon', name: 'Webtoon', file: 'reader-webtoon.webp', text: 'A seamless long-strip mode built for webtoons and manhwa.' },
  { id: 'focus', name: 'Focus Mode', file: 'reader-focus.webp', text: 'Hide the interface and keep only the page. Zoom in with a pinch or double-tap.' },
]

/** Simple abstract layout hint (not a screenshot) for each mode, shown beside the real screenshot slot. */
function Diagram({ id }: { id: string }) {
  const page = 'rounded-md border border-white/20 bg-white/10'
  if (id === 'vertical' || id === 'webtoon') return <div className="flex h-full flex-col gap-1.5">{[0, 1, 2].map(k => <div key={k} className={`${page} ${id === 'webtoon' ? 'flex-1' : 'h-1/3'}`} />)}</div>
  if (id === 'focus') return <div className={`${page} h-full`} />
  return <div className={`flex h-full gap-1.5 ${id === 'rtl' ? 'flex-row-reverse' : ''}`}><div className={`${page} flex-1`} /><div className={`${page} flex-1 opacity-60`} /></div>
}

export default function ReaderModes() {
  const [i, setI] = useState(0)
  const m = modes[i]
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <div role="tablist" aria-label="Reader modes" className="flex flex-wrap gap-2">
          {modes.map((x, k) => (
            <button key={x.id} role="tab" aria-selected={k === i} aria-controls="reader-panel" onClick={() => setI(k)}
              className={`rounded-full border px-4 py-2 text-sm transition ${k === i ? 'border-accent bg-accent/15' : 'border-white/10 text-fg-dim hover:bg-white/5'}`}>{x.name}</button>
          ))}
        </div>
        <div id="reader-panel" role="tabpanel" className="mt-8 min-h-[7rem]">
          <AnimatePresence mode="wait">
            <motion.div key={m.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
              <h3 className="font-display text-2xl">{m.name}</h3>
              <p className="lead mt-2">{m.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-3 text-sm text-fg-dim">
          {['Zoom', 'Bookmarks & notes', 'Reading progress', 'Per-title reader settings'].map(t => <li key={t} className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">{t}</li>)}
        </ul>
      </div>
      <div className="mx-auto flex w-full max-w-md items-center justify-center gap-4">
        {shotAvailable(m.file) ? (
          <>
            <div className="hidden h-44 w-24 rounded-2xl border border-white/10 bg-white/[0.03] p-2 sm:block" aria-hidden><Diagram id={m.id} /></div>
            <AnimatePresence mode="wait">
              <motion.div key={m.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}
                className="relative aspect-[1206/2622] w-56 overflow-hidden rounded-[2.2rem] border border-white/15 bg-black p-[6px] sm:w-60">
                <div className="h-full w-full overflow-hidden rounded-[1.8rem]"><Shot file={m.file} alt={`INKU reader in ${m.name} mode`} label={m.name} /></div>
              </motion.div>
            </AnimatePresence>
          </>
        ) : (
          <div className="glass w-full p-6" role="img" aria-label={`Illustration of the ${m.name} page layout`}>
            <div className="mx-auto h-64 w-44 rounded-3xl border border-white/10 bg-black/30 p-3 sm:h-72 sm:w-52"><Diagram id={m.id} /></div>
            <p className="mt-4 text-center text-xs text-fg-mute">Layout illustration</p>
          </div>
        )}
      </div>
    </div>
  )
}
