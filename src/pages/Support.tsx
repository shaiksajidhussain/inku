import { Mail } from 'lucide-react'
import { useMeta } from '../hooks/useMeta'
import FAQ from '../components/FAQ'
import { site } from '../config/site'

const faq = [
  { q: 'Does INKU include any manga?', a: 'No. INKU is a reader. You add compatible third-party sources yourself, and what is available depends on those providers.' },
  { q: 'A source stopped working. What can I do?', a: 'Open the title and use Find Alternative Sources. INKU compares other compatible sources and only switches when you confirm. Nothing is installed or switched automatically.' },
  { q: 'Which extension formats are supported?', a: 'INKU supports compatible Aidoku (0.7+) sources. Paperback support is experimental and off by default. Other ecosystems are not supported.' },
  { q: 'Will I lose my progress if I switch sources?', a: 'Switching keeps your library entry, favourite, categories, progress and bookmarks where chapters can be matched, asks you about ambiguous chapters, and offers Undo. It cannot guarantee a perfect match for every title.' },
  { q: 'How do I back up my library?', a: 'Open More → Backup to create or restore a backup file.' },
  { q: 'How do I install INKU on Android?', a: 'Download the APK, allow installs from your browser or Files app when Android asks, then open the file. See the Install guide for the full steps, checksum verification and updating.' },
  { q: 'Why can’t I install the IPA from Safari?', a: 'iOS only installs signed apps. Use TestFlight when available, or sign the IPA with a compatible sideloading tool.' },
]

export default function Support() {
  useMeta('Support — INKU', 'Help and frequently asked questions for INKU.')
  return (
    <article className="container-x max-w-3xl pb-24 pt-32 sm:pt-40">
      <p className="eyebrow">Support</p>
      <h1 className="h-display mt-3">How can we help?</h1>
      <p className="lead mt-4">Quick answers below. For anything else, get in touch.</p>
      <div className="glass mt-8 flex items-center gap-4 p-5">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/15 text-accent"><Mail size={20} aria-hidden /></span>
        {site.supportEmail ? <a className="text-lg text-accent underline underline-offset-4" href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> : <p className="text-fg-dim">A support email address is coming soon.</p>}
      </div>
      <h2 className="mb-4 mt-12 font-display text-2xl">Frequently asked questions</h2>
      <FAQ items={faq} />
    </article>
  )
}
