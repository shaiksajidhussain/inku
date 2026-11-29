import { Activity, ArrowLeftRight, BarChart3, GitCompare, Sparkles, Undo2 } from 'lucide-react'
import SourceComparison from '../components/SourceComparison'
import SectionHeading from '../components/SectionHeading'
import FeatureCard from '../components/FeatureCard'
import Reveal from '../components/Reveal'
import { site } from '../config/site'

export default function Intelligence() {
  if (!site.features.sourceIntelligence.enabled) return null
  return (
    <section className="section">
      <div className="ambient opacity-60" aria-hidden />
      <div className="container-x relative">
        <SectionHeading eyebrow="Source Intelligence" beta title="The right story. The right source." text="The same title can look very different from one source to the next. INKU shows you what each one actually offers." />
        <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_1fr]">
          <Reveal><SourceComparison /></Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            <FeatureCard icon={Sparkles} title="Smart recommendation" text="Ranked by chapter coverage first, then observed reliability and your preferences — with the reasons shown." />
            <FeatureCard icon={GitCompare} delay={0.06} title="Edition comparison" text="Language, status, chapters and gaps side by side. Unknowns stay unknown." />
            <FeatureCard icon={BarChart3} delay={0.12} title="Chapter gap finder" text="Spot missing chapters, confirmed against other sources when possible." />
            <FeatureCard icon={Activity} delay={0.18} title="Observed health" text="Based on your real usage only — INKU does not probe sources in the background." />
            <FeatureCard className="sm:col-span-2" icon={ArrowLeftRight} delay={0.1} title="Source switching, with undo" text="Move a title to another source and keep your library entry, progress and bookmarks. Ambiguous chapters ask you first, and you can undo the switch." >
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-fg-mute"><Undo2 size={12} aria-hidden />Old downloads are never deleted.</p>
            </FeatureCard>
          </div>
        </div>
        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-fg-mute">Recommendations are based on what each source lists and on your own observations. INKU cannot guarantee completeness, availability or flawless migration between sources.</p>
      </div>
    </section>
  )
}
