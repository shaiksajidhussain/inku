import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

export interface QA { q: string; a: string }

export default function FAQ({ items }: { items: QA[] }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className="divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/[0.03]">
      {items.map((it, i) => (
        <div key={it.q}>
          <h3>
            <button className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base sm:px-6" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? null : i)}>
              {it.q}<ChevronDown size={18} className={`shrink-0 text-accent transition-transform ${open === i ? 'rotate-180' : ''}`} aria-hidden />
            </button>
          </h3>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div id={`faq-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }} className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-fg-dim sm:px-6 sm:text-base">{it.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
