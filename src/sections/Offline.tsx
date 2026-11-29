import { CloudOff, Download, FolderHeart, Library } from 'lucide-react'
import FeatureCard from '../components/FeatureCard'
import SectionHeading from '../components/SectionHeading'
import { OfflineArt } from '../components/art/Svgs'
import Reveal from '../components/Reveal'
import { site } from '../config/site'

export default function Offline() {
  if (!site.features.offline.enabled) return null
  return (
    <section className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="order-2 lg:order-1"><div className="glass p-6 sm:p-10"><OfflineArt className="mx-auto w-full max-w-md" /></div></Reveal>
        <div className="order-1 lg:order-2">
          <SectionHeading eyebrow="Offline" title="Your stories go with you." text="Download chapters and keep reading on a flight, a commute or a weak connection." />
          <div className="grid gap-4 sm:grid-cols-2">
            <FeatureCard icon={Download} title="Chapter downloads" text="Queue chapters, watch progress and manage storage in one place." />
            <FeatureCard icon={CloudOff} delay={0.06} title="Offline reading" text="Downloaded chapters open without a network." />
            <FeatureCard icon={Library} delay={0.12} title="Import CBZ & ZIP" text="Add your own archives as local manga." />
            <FeatureCard icon={FolderHeart} delay={0.18} title="Download management" text="Limit simultaneous downloads, Wi-Fi only, optional clean-up after reading." />
          </div>
        </div>
      </div>
    </section>
  )
}
