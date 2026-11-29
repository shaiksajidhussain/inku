import type { ReactNode } from 'react'
import { useMeta } from '../hooks/useMeta'
import { site } from '../config/site'

const S = ({ t, children }: { t: string; children: ReactNode }) => <section className="mt-10"><h2 className="font-display text-2xl">{t}</h2><div className="mt-3 space-y-3 leading-relaxed text-fg-dim">{children}</div></section>

export default function Privacy() {
  useMeta('Privacy Policy — INKU', 'How INKU and this website handle data: local-first, no INKU account, no analytics, no proprietary backend.')
  return (
    <article className="container-x max-w-3xl pb-24 pt-32 sm:pt-40">
      <p className="eyebrow">Legal</p>
      <h1 className="h-display mt-3">Privacy Policy</h1>
      <p className="mt-4 text-sm text-fg-mute">Draft for legal review before publication. Describes the INKU 1.0.0 RC.6.2 test build and this website as audited on 2026-11-29. {site.release.date ? `Release date ${site.release.date}.` : ''}</p>

      <S t="The short version">
        <p>INKU is a local-first manga reader. Your library, history and settings are stored on your device (iPhone or Android). The app has no INKU account, no INKU server, no advertising or tracking SDKs and no analytics or telemetry. It contacts only the services you choose to use (below). We cannot promise anonymity, zero network activity or zero risk.</p>
      </S>
      <S t="What the app stores on your device">
        <ul className="list-disc space-y-1 pl-5"><li>Library, categories, favourites, reading statuses and notes.</li><li>Reading history, progress, bookmarks, reading statistics, goals and milestones — calculated locally.</li><li>Source Health ratings and Source Preferences — calculated and stored locally from your own requests (INKU does not probe sources in the background).</li><li>Downloaded chapters, imported CBZ/ZIP files, installed extensions and added repositories.</li><li>Themes and preferences.</li><li>Optional AniList / MyAnimeList sign-in tokens, in the iOS Keychain.</li></ul>
        <p>Backups are created and restored manually by you; a backup file contains library data and settings (not images or credentials). Keep it somewhere you trust. Deleting the app deletes its data.</p>
      </S>
      <S t="What the app contacts">
        <p>INKU makes network requests only to services you set up or open:</p>
        <ul className="list-disc space-y-1 pl-5"><li><strong className="text-fg">Content sources</strong> you add and use, to fetch listings, chapters and images. They can see ordinary network information (such as your IP address) and apply their own policies.</li><li><strong className="text-fg">Repository and extension hosts</strong> you add or install from (often GitHub-hosted), to download repository indexes and extensions. Smart and Deep Discovery temporarily download and run compatible extensions from repositories you added, under strict limits, to search them.</li><li><strong className="text-fg">The built-in repository catalogue</strong> lists known repositories and loads small repository icons from github.com when you open it.</li><li><strong className="text-fg">AniList and MyAnimeList</strong>, only if you connect them.</li></ul>
        <p>Third-party sources, repositories and integrations are outside INKU’s control and have their own privacy policies. INKU does not host manga or other content.</p>
      </S>
      <S t="What INKU does not do">
        <ul className="list-disc space-y-1 pl-5"><li>No INKU account is required; there is no INKU backend or central user database.</li><li>No advertising identifier, tracking permission, advertising SDK, analytics SDK or crash-reporting service is included in the app (verified by code review of the build).</li><li>INKU does not sell or share your data because it does not receive it.</li></ul>
      </S>
      <S t="This website">
        <p>The website is a static page. It uses no analytics, no tracking scripts, no cookies of its own and no external fonts or third-party scripts. It is hosted on Vercel, which, like any host, may keep standard server and security logs under its own privacy policy. The IPA download is hosted on Google Drive, which applies Google’s privacy policy; the source code is hosted on GitHub. Links to external documentation (SideStore, AltStore) open those sites under their own policies.</p>
      </S>
      <S t="Installing with sideloading tools">
        <p>SideStore and AltStore sign apps with your Apple ID and communicate with Apple’s services (and, for SideStore, an Anisette server). Their documentation and Apple’s policies apply; INKU is not involved in that process.</p>
      </S>
      <S t="Children"><p>INKU is a general manga reader and does not knowingly collect personal data. Content from third-party sources may be unsuitable for children; INKU offers a mature-content filter for sources that declare a rating, which cannot be guaranteed.</p></S>
      <S t="Changes and contact"><p>We will update this policy when the app’s behaviour changes. {site.supportEmail ? <>Questions: <a className="text-accent underline underline-offset-4" href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.</> : 'A contact address will be published here.'}</p></S>
    </article>
  )
}
