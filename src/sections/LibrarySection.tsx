import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ShelfArt } from '../components/art/Svgs'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

const tabs = [
  { id: 'smart', name: 'Smart collections', text: 'Filled automatically from your reading.', chips: ['New chapters', 'In progress', 'Almost done', 'Not started', 'Recently added', 'Paused', 'With notes'] },
  { id: 'status', name: 'Statuses', text: 'Mark where each title stands.', chips: ['Unread', 'Reading', 'Completed', 'Planned', 'On hold', 'Dropped'] },
  { id: 'sort', name: 'Sort', text: 'Order the shelf your way.', chips: ['Last read', 'Latest update', 'Date added', 'Progress', 'Title'] },
  { id: 'yours', name: 'Yours', text: 'Organise by hand too.', chips: ['Favourites', 'Custom categories', 'Library search', 'Continue Reading', 'Recently updated', 'Reading history'] },
]

export default function LibrarySection() {
  const [i, setI] = useState(0)
  const t = tabs[i]
  return (
    <section className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="Library" title="A shelf that organises itself." text="Your personal library, with smart collections that fill themselves and the manual control to arrange it your way." />
          <div role="tablist" aria-label="Library features" className="flex flex-wrap gap-2">
            {tabs.map((x, k) => <button key={x.id} role="tab" aria-selected={k === i} aria-controls="lib-panel" onClick={() => setI(k)}
              className={`rounded-full border px-4 py-2 text-sm transition ${k === i ? 'border-accent bg-accent/15' : 'border-white/10 text-fg-dim hover:bg-white/5'}`}>{x.name}</button>)}
          </div>
          <div id="lib-panel" role="tabpanel" className="mt-6 min-h-[8rem]">
            <AnimatePresence mode="wait">
              <motion.div key={t.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
                <p className="text-fg-dim">{t.text}</p>
                <ul className="mt-4 flex flex-wrap gap-2">{t.chips.map(c => <li key={c} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm">{c}</li>)}</ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <Reveal><div className="glass p-6 sm:p-10"><ShelfArt className="w-full" /></div></Reveal>
      </div>
    </section>
  )
}
