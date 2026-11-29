import { BookOpen, Compass, CloudOff, Palette, Scale, ShieldCheck } from 'lucide-react'
import BentoGrid from '../components/BentoGrid'
import FeatureCard from '../components/FeatureCard'
import SectionHeading from '../components/SectionHeading'
import { site } from '../config/site'

export default function Intro() {
  const f = site.features
  return (
    <section id="features" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Features" title="More than a manga reader." text="Discover new stories, find the right source and enjoy a reading experience designed around you." />
        <BentoGrid>
          {f.smartDiscovery.enabled && <FeatureCard className="lg:col-span-3" icon={Compass} title="Smart Discovery" text="Search your installed sources together, then optionally look across compatible extension repositories — without installing every extension first." />}
          {f.sourceIntelligence.enabled && <FeatureCard className="lg:col-span-3" delay={0.08} icon={Scale} title="Source Intelligence" text="Compare editions, see chapter availability and gaps, and get an explained recommendation for where to read." />}
          {f.readerModes.enabled && <FeatureCard className="lg:col-span-2" delay={0.05} icon={BookOpen} title="Immersive reader" text="Right-to-left, left-to-right, vertical and webtoon modes with zoom and Focus Mode." />}
          {f.themes.enabled && <FeatureCard className="lg:col-span-2" delay={0.12} icon={Palette} title="Your atmosphere" text="Living Aurora backgrounds, dark themes and your own custom look." />}
          {f.offline.enabled && <FeatureCard className="lg:col-span-2" delay={0.19} icon={CloudOff} title="Offline reading" text="Download chapters and keep reading without a connection." />}
          <FeatureCard className="sm:col-span-2 lg:col-span-6" delay={0.1} icon={ShieldCheck} title="Local-first by design" text="Your library, history and statistics live on your iPhone. No INKU account is needed for core reading, and there is no proprietary INKU backend." />
        </BentoGrid>
      </div>
    </section>
  )
}
