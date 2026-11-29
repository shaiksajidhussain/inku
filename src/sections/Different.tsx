import { Check, Minus } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

const rows: [string, string, string][] = [
  ['Multi-source discovery', 'Search installed sources together; optionally discover across compatible repositories.', 'One source at a time'],
  ['Source recommendations', 'Explained recommendations that put chapter coverage first.', 'You compare sources by hand'],
  ['Chapter availability', 'Side-by-side chapter counts, latest chapter and detected gaps.', 'Open each source to check'],
  ['Source migration', 'Move a title and keep progress, with confirmation and undo.', 'Re-add and start over'],
  ['Backgrounds', 'Customisable, optionally animated backgrounds with Reduce Motion respected.', 'Fixed look'],
  ['Reader modes', 'RTL, LTR, vertical and webtoon, with zoom and Focus Mode.', 'Often fewer modes'],
  ['Offline reading', 'Chapter downloads with a download manager.', 'Varies'],
  ['Data storage', 'Local-first; no INKU account or proprietary backend for core reading.', 'Varies'],
  ['Backup & restore', 'Manual backup and restore of your library and settings.', 'Varies'],
]

export default function Different() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Philosophy" title="Built differently." text="A look at INKU's approach next to a generic single-source reader." center />
        <Reveal>
          <div className="glass overflow-hidden">
            <div className="hidden grid-cols-[1fr_1.6fr_1fr] gap-4 border-b border-white/10 px-6 py-4 text-xs uppercase tracking-widest text-fg-mute md:grid"><span>Capability</span><span className="text-accent">INKU's approach</span><span>Generic single-source approach</span></div>
            <ul className="divide-y divide-white/10">
              {rows.map(([a, b, c]) => (
                <li key={a} className="grid gap-1 px-5 py-4 md:grid-cols-[1fr_1.6fr_1fr] md:gap-4 md:px-6 md:py-5">
                  <span className="font-medium">{a}</span>
                  <span className="flex gap-2 text-fg"><Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden />{b}</span>
                  <span className="flex gap-2 text-sm text-fg-mute"><Minus size={16} className="mt-0.5 shrink-0" aria-hidden />{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <p className="mx-auto mt-5 max-w-2xl text-center text-xs text-fg-mute">The right-hand column describes a generic, basic single-source approach — it is not a statement about any named app.</p>
      </div>
    </section>
  )
}
