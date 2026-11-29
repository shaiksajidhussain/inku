import { Activity, SlidersHorizontal } from 'lucide-react'
import { HealthGauge } from '../components/art/Svgs'
import PhoneMockup from '../components/PhoneMockup'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { site } from '../config/site'

export default function SourceHealth() {
  if (!site.features.sourceIntelligence.enabled) return null
  return (
    <section className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading eyebrow="Source Health" beta title="Know before you open." text="Each source gets a rating from what actually happened when you used it — searches, chapter lists, pages and images — calculated on your iPhone." />
          <Reveal><HealthGauge className="mb-8 w-full max-w-sm" /></Reveal>
          <ul className="space-y-4 text-fg-dim">
            <li className="flex gap-3"><Activity size={18} className="mt-1 shrink-0 text-accent" aria-hidden />Excellent, Healthy, Unstable or Unavailable — or “Insufficient data” until at least 5 recent observations exist.</li>
            <li className="flex gap-3"><SlidersHorizontal size={18} className="mt-1 shrink-0 text-accent" aria-hidden />Source Preferences: prefer sources, exclude others, set reading languages, and mark a source official yourself — INKU can’t verify publishers.</li>
          </ul>
          <p className="mt-6 text-xs text-fg-mute">INKU never probes sources in the background. Ratings are observations, not guarantees.</p>
        </div>
        <div className="relative mx-auto flex w-full max-w-md items-end justify-center gap-4">
          <Reveal className="w-[58%]"><PhoneMockup file="source-health.webp" alt="Source Health screen" label="Source Health" /></Reveal>
          <Reveal delay={0.12} className="mb-10 w-[46%]"><PhoneMockup file="source-preferences.webp" alt="Source Preferences screen" label="Source Preferences" /></Reveal>
        </div>
      </div>
    </section>
  )
}
