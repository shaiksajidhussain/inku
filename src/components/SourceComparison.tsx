import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { Cover } from './art/Covers'

interface Src { name: string; chapters: number; latest: string; reliability: string; best?: boolean }
const sources: Src[] = [
  { name: 'Source A', chapters: 16, latest: 'Ch. 16', reliability: 'Not enough data' },
  { name: 'Source B', chapters: 80, latest: 'Ch. 79.1', reliability: '96% observed', best: true },
]

/** Illustrative comparison — clearly labelled; the numbers are examples, not real sources. */
export default function SourceComparison() {
  return (
    <div className="glass p-5 sm:p-8" role="group" aria-label="Illustrative source comparison">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3"><Cover id="orbit" className="h-14 w-10 shrink-0 overflow-hidden rounded-md" /><div><p className="font-display text-lg">Compare editions</p><p className="text-xs text-fg-mute">Orbit Zero (fictional)</p></div></div>
        <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] uppercase tracking-widest text-fg-mute">Illustrative data</span>
      </div>
      <div className="space-y-4">
        {sources.map((s, i) => (
          <motion.div key={s.name} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15, duration: 0.6 }}
            className={`rounded-2xl border p-4 sm:p-5 ${s.best ? 'border-accent/50 bg-accent/[0.08]' : 'border-white/10 bg-white/[0.03]'}`}>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2"><span className="font-medium">{s.name}</span>
                {s.best && <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-ink"><Sparkles size={11} aria-hidden />Suggested</span>}
              </div>
              <span className="font-display text-2xl tabular-nums">{s.chapters}<span className="ml-1 text-xs text-fg-mute">chapters</span></span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10" aria-hidden>
              <motion.div className={`h-full rounded-full ${s.best ? 'bg-accent' : 'bg-fg-mute/60'}`} initial={{ width: 0 }} whileInView={{ width: `${(s.chapters / 80) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.1, delay: 0.3 + i * 0.2, ease: [0.22, 1, 0.36, 1] }} />
            </div>
            <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs text-fg-dim">
              <div className="flex gap-1.5"><dt className="text-fg-mute">Latest</dt><dd>{s.latest}</dd></div>
              <div className="flex gap-1.5"><dt className="text-fg-mute">Reliability</dt><dd>{s.reliability}</dd></div>
            </dl>
          </motion.div>
        ))}
      </div>
      <p className="mt-5 text-xs leading-relaxed text-fg-mute">Suggested because more chapters are available and observed reliability is higher. INKU ranks by what each source actually lists — it cannot guarantee a source is complete or available.</p>
    </div>
  )
}
