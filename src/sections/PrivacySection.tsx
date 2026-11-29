import { HardDrive, KeyRound, ServerOff, Upload } from 'lucide-react'
import { Link } from 'react-router-dom'
import FeatureCard from '../components/FeatureCard'
import SectionHeading from '../components/SectionHeading'

export default function PrivacySection() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Privacy" title="Your library belongs to you." text="INKU is built local-first: the things that make it yours stay on your iPhone." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard icon={HardDrive} title="Local-first" text="Library, history and statistics are stored on your device." />
          <FeatureCard icon={KeyRound} delay={0.05} title="No account needed" text="Core reading does not require an INKU account." />
          <FeatureCard icon={ServerOff} delay={0.1} title="No INKU backend" text="No proprietary INKU server is required to read." />
          <FeatureCard icon={Upload} delay={0.15} title="Manual backup" text="Back up and restore on your terms." />
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-fg-mute">Third-party content sources are run by other parties and may make their own network requests, require accounts and have their own privacy policies. INKU cannot control or guarantee their behaviour. See the full <Link to="/privacy" className="text-accent underline underline-offset-4">Privacy Policy</Link>.</p>
      </div>
    </section>
  )
}
