import ScreenshotGallery from '../components/ScreenshotGallery'
import SectionHeading from '../components/SectionHeading'

export default function Gallery() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Gallery" title="See it in detail." text="Tap a screen to view it large." center />
        <ScreenshotGallery />
      </div>
    </section>
  )
}
