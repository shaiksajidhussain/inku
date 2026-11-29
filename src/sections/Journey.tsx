import { Bookmark, CalendarRange, History, LineChart, Target, Trophy } from 'lucide-react'
import FeatureCard from '../components/FeatureCard'
import PhoneMockup from '../components/PhoneMockup'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { site } from '../config/site'

export default function Journey() {
  if (!site.features.statistics.enabled) return null
  return (
    <section className="section">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Reveal className="mx-auto w-56 sm:w-64"><PhoneMockup file="statistics.webp" alt="INKU reading statistics" label="Statistics" float /></Reveal>
        <div>
          <SectionHeading eyebrow="Your journey" title="Every page tells your story." text="A private record of how you read — calculated on your iPhone, from your own reading." />
          <div className="grid gap-4 sm:grid-cols-2">
            <FeatureCard icon={History} title="Reading history" text="Pick up exactly where you left off." />
            <FeatureCard icon={LineChart} delay={0.06} title="Statistics & sessions" text="Time, pages, chapters, sessions and streaks by day, week, month and year." />
            <FeatureCard icon={Target} delay={0.12} title="Reading goals" text="Set a daily goal and watch the ring fill." />
            <FeatureCard icon={Trophy} delay={0.18} title="Milestones" text="Small celebrations as your reading adds up." />
            <FeatureCard icon={CalendarRange} delay={0.1} title="Recaps" text="Monthly and annual recaps built from your real data." />
            <FeatureCard icon={Bookmark} delay={0.16} title="Bookmarks & notes" text="Save a page and add a personal note." />
          </div>
        </div>
      </div>
    </section>
  )
}
