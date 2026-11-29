import { motion } from 'framer-motion'
import { Archive, BookOpen, Check, FileArchive, Mic, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import FAQ from '../components/FAQ'
import PhoneMockup from '../components/PhoneMockup'
import SectionHeading from '../components/SectionHeading'
import FeatureCard from '../components/FeatureCard'
import Reveal from '../components/Reveal'
import { PrivacyShield } from '../components/art/Svgs'

const never = ['No mandatory INKU account', 'No INKU advertising trackers', 'No behavioural analytics', 'No proprietary INKU backend', 'No central user database']
const local = ['Library', 'Reading history', 'Reading statistics', 'Source Health', 'Bookmarks & notes', 'Downloaded chapters', 'Themes & preferences']

const who = [
  { q: 'Manga sources', a: 'When you search or read, your iPhone contacts the sources you use, and they can see ordinary network information (such as your IP address) under their own policies. INKU cannot control what a third-party source collects.' },
  { q: 'Repositories and extensions', a: 'Adding a repository or installing an extension downloads files from the repository’s host, often GitHub. Smart Discovery temporarily downloads and runs compatible extensions to search them. The built-in catalogue loads small repository icons from github.com.' },
  { q: 'Optional tracking integrations', a: 'AniList and MyAnimeList are only contacted if you choose to connect them. Their tokens are kept in the iOS Keychain, and their own privacy policies apply.' },
  { q: 'This website, GitHub, Vercel and Google Drive', a: 'This site is static, uses no analytics, cookies or external fonts, and is hosted on Vercel, which may keep standard server logs. The IPA download is hosted on Google Drive and the code on GitHub. Each applies its own privacy policy.' },
  { q: 'Installing with SideStore or AltStore', a: 'Sideloading tools sign the app with your Apple ID and talk to Apple’s services and, for SideStore, an Anisette server. Their documentation and Apple’s policies apply.' },
]

export default function PrivacySection() {
  return (
    <section id="privacy" className="section overflow-hidden">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal className="mx-auto w-full max-w-xs"><PrivacyShield className="w-full" /></Reveal>
          <div>
            <SectionHeading eyebrow="Privacy & data ownership" title="Your stories. Your privacy." text="INKU is local-first: everything that makes the app yours lives on your iPhone, and nothing about it needs an INKU server." />
            <ul className="grid gap-2 sm:grid-cols-2">
              {never.map((t, i) => (
                <motion.li key={t} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm"><Check size={15} className="shrink-0 text-accent" aria-hidden />{t}</motion.li>
              ))}
            </ul>
            <h3 className="mb-3 mt-8 text-xs font-medium uppercase tracking-[0.2em] text-fg-mute">Stored and calculated on your device</h3>
            <ul className="flex flex-wrap gap-2">{local.map(t => <li key={t} className="rounded-full border border-accent/30 bg-accent/[0.08] px-4 py-2 text-sm">{t}</li>)}</ul>
          </div>
        </div>

        <div className="mt-20 grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl">Your data, your tools.</h3>
            <p className="lead mt-3">Back up and restore on your terms, bring in your own files, and find things the way iOS does.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <FeatureCard icon={Archive} title="Backup & restore" text="Export your library, progress and settings to a file you control." />
              <FeatureCard icon={FileArchive} delay={0.06} title="CBZ & ZIP import" text="Read your own archives as local manga." />
              <FeatureCard icon={Search} delay={0.12} title="Spotlight" text="Find library titles from iOS search." />
              <FeatureCard icon={Mic} delay={0.18} title="Siri Shortcuts" text="Continue reading, open your library or Downloads by voice or Shortcut." />
            </div>
          </div>
          <Reveal className="mx-auto w-52 sm:w-60"><PhoneMockup file="backup.webp" alt="INKU Backup and restore screen" label="Backup" /></Reveal>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <h3 className="mb-3 flex items-center gap-2 font-display text-xl"><BookOpen size={18} className="text-accent" aria-hidden />Who can still see something?</h3>
          <FAQ items={who} />
          <p className="mt-5 text-sm leading-relaxed text-fg-mute">INKU does not promise anonymity, zero network requests or zero risk — reading from online sources inevitably involves them. Read the full <Link to="/privacy" className="text-accent underline underline-offset-4">Privacy Policy</Link>.</p>
        </div>
      </div>
    </section>
  )
}
