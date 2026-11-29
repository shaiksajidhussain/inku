import { Download, Library, PackagePlus } from 'lucide-react'
import FeatureCard from '../components/FeatureCard'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

/** Fresh-install truth (verified in code): no repositories added, no extensions installed, nothing bundled. */
export default function Sources() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Sources" title="Bring your own sources." text="INKU is a reader, not a content provider. It starts empty, and getting to your first chapter takes a minute." />
        <div className="grid gap-4 md:grid-cols-3">
          <FeatureCard icon={Library} title="1 · Add a repository" text="Pick one from the built-in catalogue of known repositories and tap Add, or paste your own address. Repositories are not added for you." />
          <FeatureCard icon={PackagePlus} delay={0.06} title="2 · Discover" text="Search, or let Smart Discovery look across the repositories you added and preview a title and its chapters before installing anything." />
          <FeatureCard icon={Download} delay={0.12} title="3 · Get one extension" text="Install only the extension you chose, then read, favourite and download. Installed extensions stay in INKU’s local data." />
        </div>
        <Reveal>
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-fg-mute">
            No extensions are bundled or preinstalled, and INKU ships no manga. Compatible extensions come from third-party repositories you choose; each extension keeps its own licence and each provider is responsible for its content. INKU runs Aidoku 0.7+ extensions; Paperback support is experimental and off by default, and some catalogue entries are listed for browsing only.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
