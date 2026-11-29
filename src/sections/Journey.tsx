import { Bookmark, FolderKanban, History, LineChart, Target, Trophy } from 'lucide-react'
import FeatureCard from '../components/FeatureCard'
import BentoGrid from '../components/BentoGrid'
import SectionHeading from '../components/SectionHeading'
import { site } from '../config/site'

export default function Journey() {
  if (!site.features.statistics.enabled) return null
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Your journey" title="Every page tells your story." text="INKU keeps a private record of how you read — on your device." />
        <BentoGrid>
          <FeatureCard className="lg:col-span-2" icon={History} title="Reading history" text="Pick up exactly where you left off." />
          <FeatureCard className="lg:col-span-2" delay={0.06} icon={LineChart} title="Reading statistics" text="Time, pages, chapters and streaks over days, weeks and years." />
          <FeatureCard className="lg:col-span-2" delay={0.12} icon={Target} title="Reading goals" text="Set a daily goal and watch your progress." />
          <FeatureCard className="lg:col-span-2" delay={0.05} icon={Trophy} title="Milestones" text="Small celebrations as your reading adds up." />
          <FeatureCard className="lg:col-span-2" delay={0.1} icon={Bookmark} title="Bookmarks" text="Save a page and add a personal note." />
          <FeatureCard className="lg:col-span-2" delay={0.15} icon={FolderKanban} title="Personal collections" text="Group titles into categories that make sense to you." />
        </BentoGrid>
      </div>
    </section>
  )
}
