import { CloudOff, Download, FolderHeart, Library } from 'lucide-react'
import FeatureCard from '../components/FeatureCard'
import SectionHeading from '../components/SectionHeading'
import PhoneMockup from '../components/PhoneMockup'
import Reveal from '../components/Reveal'
import { shotAvailable, site } from '../config/site'

export default function Offline() {
  if (!site.features.offline.enabled) return null
  return (
    <section className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 mx-auto w-56 sm:w-64 lg:order-1"><PhoneMockup file={shotAvailable("downloads.webp") ? "downloads.webp" : "backup.webp"} alt="INKU Backup and restore" label="Backup" /></Reveal>
        <div className="order-1 lg:order-2">
          <SectionHeading eyebrow="Offline" title="Your stories go with you." text="Download chapters and keep reading on a flight, a commute or a weak connection." />
          <div className="grid gap-4 sm:grid-cols-2">
            <FeatureCard icon={Download} title="Chapter downloads" text="Queue chapters and manage them in one place." />
            <FeatureCard icon={CloudOff} delay={0.06} title="Offline reading" text="Downloaded chapters open without a network." />
            <FeatureCard icon={Library} delay={0.12} title="Personal library" text="Your own shelf, organised your way." />
            <FeatureCard icon={FolderHeart} delay={0.18} title="Favourites & categories" text="Keep what you love close at hand." />
          </div>
        </div>
      </div>
    </section>
  )
}
