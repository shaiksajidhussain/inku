import { useMeta } from '../hooks/useMeta'
import { site } from '../config/site'

export default function Privacy() {
  useMeta('Privacy Policy — INKU', 'How INKU handles your data: local-first, no INKU account, no proprietary backend.')
  const S = ({ t, children }: { t: string; children: React.ReactNode }) => <section className="mt-10"><h2 className="font-display text-2xl">{t}</h2><div className="mt-3 space-y-3 text-fg-dim leading-relaxed">{children}</div></section>
  return (
    <article className="container-x max-w-3xl pb-24 pt-32 sm:pt-40">
      <p className="eyebrow">Legal</p>
      <h1 className="h-display mt-3">Privacy Policy</h1>
      <p className="mt-4 text-sm text-fg-mute">Draft for review before publication{site.release.date ? ` · ${site.release.date}` : ''}.</p>
      <S t="The short version">
        <p>INKU is designed to be local-first. Your library, reading history, statistics, bookmarks and settings are stored on your iPhone. Core reading does not require an INKU account, and INKU does not require a proprietary INKU server.</p>
      </S>
      <S t="What stays on your device">
        <ul className="list-disc space-y-1 pl-5"><li>Your library, categories, favourites and notes.</li><li>Reading history, progress, bookmarks and statistics.</li><li>Downloaded chapters and app preferences.</li><li>Optional tracker credentials, stored in the iOS Keychain.</li></ul>
      </S>
      <S t="Backups"><p>Backups are created and restored manually by you. A backup file contains your library data and settings; keep it somewhere you trust.</p></S>
      <S t="Third-party content sources">
        <p>INKU is a manga reader. It does not host or distribute manga. When you add and use content sources (extensions) from third parties, your device contacts those providers to fetch listings, pages and images. Those providers may log requests, set cookies, require accounts or show their own terms. Their practices are outside INKU's control and are covered by their own privacy policies.</p>
      </S>
      <S t="This website"><p>This website is a static product page. It uses no analytics, no advertising trackers and no cookies of its own. If you open a download or social link, the destination service handles that visit under its own policy.</p></S>
      <S t="No absolute guarantees"><p>We design INKU to minimise data collection, but no software can promise absolute privacy or security. Keep your device and backups protected.</p></S>
      <S t="Contact"><p>{site.supportEmail ? <>Questions: <a className="text-accent underline underline-offset-4" href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.</> : 'A contact address will be published here.'}</p></S>
    </article>
  )
}
