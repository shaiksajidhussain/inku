import { Layers, PackageSearch, Telescope } from 'lucide-react'
import SearchDemo from '../components/SearchDemo'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { site } from '../config/site'

const points = [
  { icon: Layers, title: 'Universal Search', text: 'One search across the compatible sources you have installed, grouped by title with every source option kept.' },
  { icon: PackageSearch, title: 'Smart Discovery', text: 'Look across compatible extension repositories you have added. Open a result to preview details and chapters before installing anything.' },
  { icon: Telescope, title: 'Deep Discovery', text: 'A broader, opt-in search that works through more extensions in small batches.' },
]

export default function Discovery() {
  if (!site.features.smartDiscovery.enabled) return null
  return (
    <section className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading eyebrow="Smart Discovery" beta title="Find your next story." text="Discover manga without manually installing every extension." />
          <ul className="space-y-6">
            {points.map((p, i) => (
              <li key={p.title}><Reveal delay={i * 0.08}>
                <div className="flex gap-4"><span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent"><p.icon size={19} aria-hidden /></span>
                  <div><h3 className="font-display text-lg">{p.title}</h3><p className="mt-1 text-fg-dim">{p.text}</p></div></div>
              </Reveal></li>
            ))}
          </ul>
          <p className="mt-8 text-xs leading-relaxed text-fg-mute">Discovery works with compatible repositories you add yourself. Not every repository or source is supported, and availability depends on the providers.</p>
        </div>
        <Reveal><SearchDemo /></Reveal>
      </div>
    </section>
  )
}
