import { motion } from 'framer-motion'
import { Cover, covers } from './art/Covers'

/** An illustrative INKU-style Library view built with ORIGINAL fictional covers (not a screenshot). */
export default function IllustrativeLibrary() {
  const chips = ['All', 'New chapters', 'In progress', 'Almost done']
  return (
    <figure className="mx-auto w-full max-w-[19rem]">
      <div className="relative aspect-[1206/2622] w-full rounded-[2.6rem] border border-white/15 bg-black p-[7px] shadow-[0_30px_80px_-20px_rgba(167,139,250,0.35)]">
        <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-gradient-to-b from-[#1a1230] via-ink to-ink">
          <span aria-hidden className="absolute left-1/2 top-2.5 h-[22px] w-[34%] -translate-x-1/2 rounded-full bg-black" />
          <div className="px-4 pb-3 pt-12">
            <p className="font-display text-2xl">Library</p>
            <div className="mt-2 rounded-xl bg-white/10 px-3 py-1.5 text-[10px] text-fg-mute">Search library</div>
            <ul className="mt-3 flex gap-1.5 overflow-hidden text-[9px]">
              {chips.map((c, i) => <li key={c} className={`shrink-0 rounded-full px-2.5 py-1 ${i === 0 ? 'bg-accent text-ink' : 'bg-white/10 text-fg-dim'}`}>{c}</li>)}
            </ul>
          </div>
          <div className="grid grid-cols-3 gap-x-2 gap-y-3 px-4">
            {covers.slice(0, 8).map((c, i) => (
              <motion.div key={c.id} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }}>
                <Cover id={c.id} className="w-full overflow-hidden rounded-md shadow-lg" />
                <p className="mt-1 truncate text-[8px] text-fg-dim">{c.title}</p>
              </motion.div>
            ))}
          </div>
          <div aria-hidden className="absolute inset-x-3 bottom-3 flex items-center justify-around rounded-full border border-white/10 bg-white/10 px-2 py-2 text-[8px] text-fg-dim backdrop-blur-md">
            {['Home', 'Library', 'Discover', 'Downloads', 'More'].map((t, i) => <span key={t} className={`rounded-full px-2.5 py-1.5 ${i === 1 ? 'bg-accent/25 text-fg' : ''}`}>{t}</span>)}
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-fg-mute">Illustrative preview · original fictional covers, not a screenshot</figcaption>
    </figure>
  )
}
