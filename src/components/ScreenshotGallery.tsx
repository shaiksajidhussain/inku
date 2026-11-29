import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { screenshots as allShots, shotAvailable, type ScreenshotCategory } from '../config/site'

const screenshots = import.meta.env.DEV ? allShots : allShots.filter(s => shotAvailable(s.file))
import PhoneMockup, { Shot } from './PhoneMockup'

const cats: ('All' | ScreenshotCategory)[] = ['All', ...Array.from(new Set(screenshots.map(s => s.category)))]

export default function ScreenshotGallery() {
  const [cat, setCat] = useState<(typeof cats)[number]>('All')
  const [open, setOpen] = useState<number | null>(null)
  const list = screenshots.filter(s => cat === 'All' || s.category === cat)
  const closeBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (open === null) return
    closeBtn.current?.focus()
    const on = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen(o => (o === null ? o : (o + 1) % list.length))
      if (e.key === 'ArrowLeft') setOpen(o => (o === null ? o : (o - 1 + list.length) % list.length))
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', on)
    return () => { window.removeEventListener('keydown', on); document.body.style.overflow = '' }
  }, [open, list.length])

  return (
    <div>
      <div role="tablist" aria-label="Screenshot categories" className="mb-8 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] sm:flex-wrap sm:justify-center">
        {cats.map(c => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${cat === c ? 'border-accent bg-accent/15 text-fg' : 'border-white/10 text-fg-dim hover:bg-white/5'}`}>{c}</button>
        ))}
      </div>
      <motion.ul layout className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-4 xl:grid-cols-5">
        {list.map((s, i) => (
          <motion.li layout key={s.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="w-[62%] shrink-0 snap-center sm:w-auto">
            <button className="block w-full text-left" onClick={() => setOpen(i)} aria-label={`Open ${s.category} screenshot`}>
              <PhoneMockup file={s.file} alt={s.alt} label={s.category} />
              <span className="mt-3 block text-center text-sm text-fg-dim">{s.category}</span>
            </button>
          </motion.li>
        ))}
      </motion.ul>

      <AnimatePresence>
        {open !== null && list[open] && (
          <motion.div role="dialog" aria-modal="true" aria-label={`${list[open].category} screenshot`} className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <button ref={closeBtn} aria-label="Close" className="absolute right-4 top-4 rounded-full bg-white/10 p-3 hover:bg-white/20" onClick={() => setOpen(null)}><X size={20} /></button>
            <button aria-label="Previous" className="absolute left-3 rounded-full bg-white/10 p-3 hover:bg-white/20 sm:left-8" onClick={e => { e.stopPropagation(); setOpen((open - 1 + list.length) % list.length) }}><ChevronLeft size={22} /></button>
            <motion.div key={list[open].id} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }} className="h-[82vh] max-h-[900px] aspect-[1206/2622]" onClick={e => e.stopPropagation()}>
              <div className="h-full w-full overflow-hidden rounded-[2.2rem] border border-white/15 bg-black"><Shot file={list[open].file} alt={list[open].alt} label={list[open].category} eager /></div>
            </motion.div>
            <button aria-label="Next" className="absolute right-3 rounded-full bg-white/10 p-3 hover:bg-white/20 sm:right-8" onClick={e => { e.stopPropagation(); setOpen((open + 1) % list.length) }}><ChevronRight size={22} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
