import { Download, Plane, Smartphone } from 'lucide-react'
import { useState } from 'react'
import DownloadCard from '../components/DownloadCard'
import FAQ from '../components/FAQ'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { Link } from 'react-router-dom'
import { site as staticSite } from '../config/site'
import { useSite } from '../config/dynamic'

const guide = [
  { q: 'Installing the Android APK', a: 'Download the APK on your Android phone, allow your browser or Files app to install unknown apps when Android asks, then open the file and tap Install. Play Protect may show a warning because the beta is not distributed through Google Play. The Install guide has every step, how to verify the checksum, and how to update without losing data.' },
  { q: 'Installing with TestFlight (recommended)', a: 'When the TestFlight link is available, open it on your iPhone, install Apple’s TestFlight app if prompted, then tap Install. TestFlight handles signing and updates for you.' },
  { q: 'Installing the IPA with a sideloading tool', a: 'The IPA is unsigned. Install it with a compatible sideloading tool such as SideStore or AltStore Classic using your own Apple ID. Apps signed with a free Apple ID expire after 7 days and must be refreshed. See the full install guide for details and limits.' },
  { q: 'Can I install the IPA straight from Safari?', a: 'No. iOS will not install an unsigned IPA from a web page. It must be signed first, either by a sideloading tool or with a developer certificate.' },
  { q: 'System requirements', a: `iPhone: iOS ${staticSite.release.minIOS} or later. Android (beta): Android ${staticSite.android.minAndroid} or later on a 64-bit ARM device.` },
  { q: 'Verifying the download', a: 'When a SHA-256 checksum is published, compare it with the file you downloaded (shasum -a 256 INKU.ipa on macOS or Linux, Get-FileHash on Windows) before installing. The Android APK checksum is shown on its card.' },
]

export default function Downloads() {
  const site = useSite()
  const r = site.release
  const [notes, setNotes] = useState(false)
  return (
    <section id="downloads" className="section">
      <div className="ambient opacity-70" aria-hidden />
      <div className="container-x relative">
        <SectionHeading eyebrow="Downloads" title="Your next story awaits." text={site.links.ipa || site.links.apk ? `iPhone: ${r.status}${site.links.ipa ? ' (IPA for SideStore or AltStore; TestFlight coming soon)' : ''}. Android: ${site.android.status}.` : `${r.status}. Join the beta when a link is published here.`} center />
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Reveal className="min-w-0"><DownloadCard recommended icon={<Plane size={22} />} badge="Recommended" title="TestFlight" description="The easiest way to try INKU. Apple’s TestFlight handles installation and updates." cta="Join TestFlight" url={site.links.testflight} /></Reveal>
          <Reveal delay={0.1} className="min-w-0"><DownloadCard icon={<Download size={22} />} badge="Advanced" title="Direct IPA" description="For compatible sideloading tools. Requires signing with your own Apple ID or certificate."
            cta="Download IPA" url={site.links.ipa} sha={r.sha256}
            meta={[{ label: 'Version', value: r.version }, { label: 'Build', value: r.build }, { label: 'File size', value: r.ipaSize }, { label: 'Minimum iOS', value: r.minIOS }, { label: 'Released', value: r.date }]} /></Reveal>
          <Reveal delay={0.2} className="min-w-0"><DownloadCard icon={<Smartphone size={22} />} badge="Android · Beta" title="Android APK" description="For Android phones. Install the APK directly; Android will ask you to allow installs from your browser or Files app."
            cta="Download APK" url={site.links.apk} sha={site.android.sha256}
            meta={[{ label: 'Version', value: site.android.version }, { label: 'Version code', value: site.android.versionCode }, { label: 'File size', value: site.android.apkSize }, { label: 'Minimum Android', value: site.android.minAndroid }, { label: 'Architecture', value: 'arm64-v8a' }]} /></Reveal>
        </div>
        <div className="mx-auto mt-14 max-w-3xl">
          <h3 className="mb-2 font-display text-2xl">Installation guide</h3>
          <p className="mb-4 text-sm text-fg-dim">Step-by-step guides for <Link to="/install" className="text-accent underline underline-offset-4">Android, SideStore and AltStore Classic</Link>, based on their official documentation.</p>
          <FAQ items={guide} />
          <div className="mt-12">
            <button className="flex items-center gap-2 font-display text-2xl" aria-expanded={notes} onClick={() => setNotes(n => !n)}>Release notes <span className="text-sm text-accent">{notes ? 'Hide' : 'Show'}</span></button>
            {notes && (
              <div className="mt-5 space-y-6">
                <h4 className="text-sm uppercase tracking-wider text-fg-mute">iPhone</h4>
                {r.notes.map(n => (
                  <article key={n.version} className="glass p-5"><h4 className="font-medium">{n.version}{n.date && <span className="ml-2 text-sm text-fg-mute">{n.date}</span>}</h4>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-fg-dim">{n.items.map(i => <li key={i}>{i}</li>)}</ul></article>
                ))}
                <h4 className="text-sm uppercase tracking-wider text-fg-mute">Android</h4>
                {site.android.notes.map(n => (
                  <article key={n.version} className="glass p-5"><h4 className="font-medium">{n.version}</h4>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-fg-dim">{n.items.map(i => <li key={i}>{i}</li>)}</ul></article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
