import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'

/** Compact, expandable feature index. Every item here is implemented in the RC.6.2 build (see docs/FEATURE_COVERAGE.md). */
const groups: { title: string; summary: string; items: string[] }[] = [
  { title: 'Discovery & Source Intelligence', summary: 'Find it, compare it, pick the right source', items: ['Universal Search', 'Smart Discovery (beta)', 'Deep Discovery (beta)', 'Preview a title and its chapters before installing', 'Compare Editions (beta)', 'Source recommendations (beta)', 'Source Health', 'Source preferences', 'Chapter Gap Finder (beta)', 'Source switching with Undo (beta)', 'Repository management', 'Surprise Me'] },
  { title: 'Library & organisation', summary: 'Your shelf, tidy by default', items: ['Smart collections', 'Custom categories', 'Favourites', 'Reading statuses', 'Sorting and filtering', 'Continue Reading', 'Recently Updated', 'Reading history', 'Local library search'] },
  { title: 'Reading experience', summary: 'Every direction, every format', items: ['Left-to-right', 'Right-to-left', 'Vertical', 'Webtoon mode', 'Focus Mode', 'Zoom', 'Bookmarks and notes', 'Reading progress', 'Offline downloads', 'Download management'] },
  { title: 'Personalisation', summary: 'Make it feel like yours', items: ['Living Aurora', 'Animated and adaptive backgrounds', 'Custom themes', 'Appearance presets', 'Serif or system titles', 'Animated covers', 'Native Liquid Glass design', 'Haptic feedback (Off / Subtle / Standard)'] },
  { title: 'Reading insights', summary: 'Calculated on your iPhone', items: ['Reading statistics', 'Reading sessions', 'Chapters read', 'Reading goals', 'Milestones', 'Monthly and annual recaps', 'Source Health'] },
  { title: 'Data ownership & integration', summary: 'Yours to keep and move', items: ['Backup and restore', 'Local data storage', 'CBZ and ZIP import', 'Spotlight', 'Siri Shortcuts (Continue Reading, Open Library, Open Downloads)'] },
]

export default function Everything() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="section">
      <div className="container-x max-w-4xl">
        <SectionHeading eyebrow="Everything inside" title="All of INKU, at a glance." text="Tap a group to see what’s included in this build." center />
        <div className="space-y-3">
          {groups.map((g, i) => (
            <div key={g.title} className="glass overflow-hidden">
              <h3>
                <button className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-7 sm:py-5" aria-expanded={open === i} aria-controls={`grp-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                  <span><span className="block font-display text-lg sm:text-xl">{g.title}</span><span className="block text-sm text-fg-mute">{g.summary}</span></span>
                  <ChevronDown size={18} className={`shrink-0 text-accent transition-transform ${open === i ? 'rotate-180' : ''}`} aria-hidden />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div id={`grp-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                    <ul className="flex flex-wrap gap-2 px-5 pb-6 sm:px-7">{g.items.map(it => <li key={it} className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-fg-dim">{it}</li>)}</ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-fg-mute">“Beta” features are implemented but still in release-candidate testing.</p>
      </div>
    </section>
  )
}
