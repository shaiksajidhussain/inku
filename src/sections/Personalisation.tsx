import SectionHeading from '../components/SectionHeading'
import ThemePreview from '../components/ThemePreview'
import Reveal from '../components/Reveal'
import { site } from '../config/site'

const items = ['Living Aurora', 'Adaptive backgrounds', 'Dark themes', 'Custom themes', 'Amethyst', 'Crimson Eclipse']

export default function Personalisation() {
  if (!site.features.themes.enabled) return null
  return (
    <section className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="Personalisation" title="Your reader. Your atmosphere." text="Choose a look, or create your own. Backgrounds can drift gently with the artwork — and stay still when you prefer less motion." />
          <Reveal><ul className="flex flex-wrap gap-2">{items.map(t => <li key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-fg-dim">{t}</li>)}</ul></Reveal>
        </div>
        <Reveal><ThemePreview /></Reveal>
      </div>
    </section>
  )
}
