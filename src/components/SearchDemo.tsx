import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Search, Package, CheckCircle2 } from 'lucide-react'
import { Cover } from './art/Covers'

const QUERY = 'orbit zero'
const results = [
  { name: 'Source A', note: 'Installed', chapters: 42, cover: 'orbit' },
  { name: 'Source B', note: 'Not installed · preview', chapters: 87, cover: 'orbit' },
  { name: 'Source C', note: 'Not installed · preview', chapters: 31, cover: 'orbit' },
]

/** Illustrative typing + results demo (fictional title, cover and sources). Plays once when scrolled into view. */
export default function SearchDemo() {
  const reduce = useReducedMotion()
  const [typed, setTyped] = useState(reduce ? QUERY : '')
  const [shown, setShown] = useState(reduce ? results.length : 0)
  const [run, setRun] = useState(false)

  useEffect(() => {
    if (!run || reduce) return
    let i = 0
    const t = setInterval(() => { i++; setTyped(QUERY.slice(0, i)); if (i >= QUERY.length) { clearInterval(t); results.forEach((_, k) => setTimeout(() => setShown(k + 1), 450 + k * 450)) } }, 55)
    return () => clearInterval(t)
  }, [run, reduce])

  return (
    <motion.div className="glass p-5 sm:p-7" onViewportEnter={() => setRun(true)} viewport={{ once: true, amount: 0.5 }} role="group" aria-label="Illustrative search demonstration">
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
        <Search size={18} className="text-accent" aria-hidden />
        <span className="min-h-[1.5rem] flex-1 text-base">{typed}<span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-accent align-middle" aria-hidden /></span>
      </div>
      <div className="mt-4 space-y-3" aria-live="polite">
        <AnimatePresence>
          {results.slice(0, shown).map(r => (
            <motion.div key={r.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
              <Cover id={r.cover} className="h-14 w-10 shrink-0 overflow-hidden rounded-md" />
              <div className="min-w-0 flex-1"><p className="truncate">{r.name}</p><p className="flex items-center gap-1.5 text-xs text-fg-mute">{r.note.startsWith('Installed') ? <CheckCircle2 size={12} aria-hidden /> : <Package size={12} aria-hidden />}{r.note}</p></div>
              <span className="text-sm tabular-nums text-fg-dim">{r.chapters} ch.</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <p className="mt-4 text-xs text-fg-mute">Illustrative demonstration with a fictional title, cover and sources. Results depend on the compatible repositories you add.</p>
    </motion.div>
  )
}
