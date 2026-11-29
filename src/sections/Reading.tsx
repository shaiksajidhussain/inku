import ReaderModes from '../components/ReaderModes'
import SectionHeading from '../components/SectionHeading'
import { site } from '../config/site'

export default function Reading() {
  if (!site.features.readerModes.enabled) return null
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Experience" title="Lose yourself in the story." text="Every reading mode is built to stay out of the way." />
        <ReaderModes />
      </div>
    </section>
  )
}
