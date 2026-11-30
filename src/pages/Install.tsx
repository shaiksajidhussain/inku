import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, ExternalLink } from 'lucide-react'
import { useMeta } from '../hooks/useMeta'
import FAQ from '../components/FAQ'
import { useSite } from '../config/dynamic'

/**
 * Installation guides. Facts below come from the official SideStore (docs.sidestore.io) and AltStore (faq.altstore.io)
 * documentation as read on 2026-11-29. Sideloading tools change often — always follow the linked official pages.
 */
const SOURCES_CHECKED = '2026-11-29'

const ext = (href: string, label: string) => <a className="inline-flex items-center gap-1 text-accent underline underline-offset-4" href={href} target="_blank" rel="noopener noreferrer">{label}<ExternalLink size={12} aria-hidden /></a>

function Steps({ items }: { items: React.ReactNode[] }) {
  return <ol className="mt-4 space-y-4">{items.map((it, i) => (
    <li key={i} className="flex gap-4"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm text-accent">{i + 1}</span><div className="text-fg-dim leading-relaxed">{it}</div></li>
  ))}</ol>
}

const sideStoreTrouble = [
  { q: 'AFC connection failure / no Wi-Fi or VPN connection', a: 'Per the SideStore docs: use LocalDevVPN (not WireGuard or StosVPN), turn off DNS blockers, make sure LocalDevVPN and Wi-Fi are both connected, restart SideStore and LocalDevVPN, then replace the pairing file using iloader.' },
  { q: 'SideStore hangs partway through installation', a: 'The docs suggest updating or restarting, clearing the cache, changing the Anisette server, resetting adi.pb and signing out/in, restarting the device, recreating the pairing file, or reinstalling via iloader.' },
  { q: 'Login error or the Apple account gets locked', a: 'Usually a temporary Anisette server outage. Change the Anisette URL in SideStore Settings. The docs warn that old shared Anisette servers are known to cause Apple ID locks — use an official server or self-host.' },
  { q: 'Unable to launch SideStore', a: 'Make sure it was installed through iloader, then reinstall it. The docs describe a full clean reinstall if that fails.' },
  { q: 'Error codes', a: 'See the official error-code reference linked below.' },
]
const altStoreTrouble = [
  { q: 'I followed the steps but still cannot install AltStore', a: 'Per the AltStore FAQ: make sure you tapped Trust on both the computer and the iPhone, try another Apple ID, keep iTunes/iCloud running, and on Windows run AltServer as administrator and uninstall Microsoft Store versions of iTunes/iCloud.' },
  { q: 'Sign-in freezes or takes forever', a: 'Avoid public, work or school Wi-Fi (try a hotspot), check Trust, allow AltServer through the Windows firewall, and try a USB connection.' },
  { q: '“Could not find AltServer”', a: 'AltServer must be running on the same Wi-Fi network as the iPhone. Use USB if Wi-Fi is restricted, though background refresh over Wi-Fi may then not work.' },
]

const androidTrouble = [
  { q: '“For your security, your phone is not allowed to install unknown apps from this source”', a: 'Android asks you to allow the app you opened the APK from (your browser or Files app) to install apps. Tap Settings in the prompt, turn on “Allow from this source”, go back and tap Install again. On some phones it is under Settings → Apps → Special app access → Install unknown apps.' },
  { q: 'Play Protect shows “Blocked by Play Protect” or “App not scanned”', a: 'The beta is not distributed through Google Play, so Play Protect cannot recognise it. If you downloaded it from the link published on this site, tap “More details” → “Install anyway”. If the prompt offers “Scan app” you can choose that first. Never install an INKU APK from anywhere else.' },
  { q: '“App not installed” or “There was a problem parsing the package”', a: 'The download may be incomplete (re-download and compare the SHA-256), or your phone is 32-bit or older than the minimum Android version. INKU Android needs a 64-bit ARM phone running Android 10 or later.' },
  { q: '“App not installed as package conflicts with an existing package”', a: 'Another build of INKU signed with a different key is already installed. Back up from inside that build (More → Backup), uninstall it, then install this APK and restore the backup.' },
  { q: 'The download finished but I cannot find the file', a: 'Open the Files or Downloads app on your phone and look in the Downloads folder, or tap the download notification.' },
  { q: 'Sources show errors or load nothing', a: 'INKU contains no manga. Add a repository under More → Extensions → Repositories and install extensions. Some sources are protected by a verification wall or have gone offline; Source Health shows what the app has actually observed.' },
]

export default function Install() {
  const site = useSite()
  useMeta('Install INKU on iPhone or Android — INKU', 'Step-by-step guides for installing INKU on Android (APK) and on iPhone with SideStore or AltStore Classic, based on the official documentation.')
  const [tab, setTab] = useState<'android' | 'sidestore' | 'altstore'>('android')
  return (
    <article className="container-x max-w-3xl pb-24 pt-32 sm:pt-40">
      <p className="eyebrow">Install guide</p>
      <h1 className="h-display mt-3">Install INKU</h1>
      <p className="lead mt-4">INKU is available as an Android beta (APK) and as an iPhone test build (unsigned IPA). Pick your device below. TestFlight for iPhone is coming soon.</p>

      <div role="tablist" aria-label="Install method" className="mt-10 flex flex-wrap gap-2">
        {(['android', 'sidestore', 'altstore'] as const).map(t => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
            className={`rounded-full border px-5 py-2 text-sm ${tab === t ? 'border-accent bg-accent/15' : 'border-white/10 text-fg-dim hover:bg-white/5'}`}>{t === 'android' ? 'Android (APK)' : t === 'sidestore' ? 'iPhone · SideStore' : 'iPhone · AltStore'}</button>
        ))}
      </div>

      {tab !== 'android' && <>
      <div className="glass mt-8 flex gap-3 border-amber-300/30 p-5 text-sm text-fg-dim" role="note">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-300" aria-hidden />
        <div className="space-y-2">
          <p><strong className="text-fg">An unsigned IPA cannot be installed from Safari.</strong> iOS only installs signed apps, so the IPA must be signed by a sideloading tool (or a developer certificate).</p>
          <p>INKU needs <strong className="text-fg">iPhone with iOS {site.release.minIOS} or later</strong>. {site.release.status}. {site.links.ipa ? '' : 'The download is not published yet.'}</p>
          <p>These guides summarise the official documentation as read on {SOURCES_CHECKED}. Sideloading tools change often, so check the linked official pages for the current steps.</p>
        </div>
      </div>

      <h2 className="mb-3 mt-12 font-display text-2xl">Before you start</h2>
      <ul className="list-disc space-y-2 pl-5 text-fg-dim">
        <li><strong className="text-fg">Back up first.</strong> In INKU open <em>More → Backup → Export Backup</em> and keep the file somewhere safe (for example iCloud Drive). Backups contain your library, progress and settings.</li>
        <li><strong className="text-fg">Free Apple ID limits.</strong> Apps expire after 7 days and must be refreshed. SideStore’s FAQ states a free account can install 3 apps at a time (including SideStore itself) and 10 different apps (App IDs) per week; AltStore’s FAQ states 3 sideloaded apps at a time and 10 App IDs, each expiring after a week.</li>
        <li><strong className="text-fg">Developer Mode</strong> must be enabled on iOS 16 and later (Settings → Privacy &amp; Security → Developer Mode); the device restarts.</li>
      </ul>

      </>}

      {tab === 'android' ? (
        <section role="tabpanel" aria-label="Android install guide" className="mt-8">
          <h2 className="font-display text-2xl">Android (APK)</h2>
          <p className="mt-3 text-fg-dim">The Android beta is a normal APK file. You install it yourself, without Google Play, and Android asks for a one-time permission. {site.links.apk ? '' : 'The download is not published yet.'}</p>
          <div className="glass mt-6 flex gap-3 border-amber-300/30 p-5 text-sm text-fg-dim" role="note">
            <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-300" aria-hidden />
            <div className="space-y-2">
              <p><strong className="text-fg">This is a beta.</strong> It has been tested on an Android emulator, not yet on a wide range of phones. Expect rough edges and report problems from the Support page.</p>
              <p>Only install the APK from the link on this site, and check the checksum below. INKU contains no manga: you add extension repositories yourself.</p>
            </div>
          </div>
          <h3 className="mt-8 font-display text-xl">Requirements</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-fg-dim"><li>Android {site.android.minAndroid} or later.</li><li>A 64-bit ARM phone or tablet ({site.android.abi}). Most phones from the last several years qualify; x86 emulators and 32-bit devices are not supported.</li><li>About 150 MB of free space for the app and its first downloads, plus space for any chapters you save.</li></ul>
          <h3 className="mt-8 font-display text-xl">1 · Install</h3>
          <Steps items={[
            <>Back up first if you already use INKU: <em>More → Backup → Export Backup</em> (Beta builds can update in place, but a backup is cheap insurance).</>,
            <>On your Android phone, download <strong className="text-fg">INKU-Android-{site.android.version.replace('1.0.0 Beta ', '1.0.0-beta.')}.apk</strong> from the Downloads section of this site{site.links.apk ? '' : ' (not published yet)'}. If the link opens a Google Drive page, tap Download and, if Drive says it cannot scan the file for viruses, tap “Download anyway”.</>,
            <>Optional but recommended: verify the file. The SHA-256 is <code className="break-all font-mono text-xs text-fg">{site.android.sha256}</code>. On the phone you can use a checksum app, or on a computer run <code className="font-mono text-xs text-fg">shasum -a 256 &lt;file&gt;</code> (macOS/Linux) or <code className="font-mono text-xs text-fg">Get-FileHash &lt;file&gt;</code> (Windows PowerShell).</>,
            <>Open the downloaded file (tap the download notification, or find it in Files → Downloads). Android will say your phone is not allowed to install unknown apps from this source. Tap <em>Settings</em>, turn on <em>Allow from this source</em> for your browser or Files app, go back, and tap <em>Install</em>.</>,
            <>If <strong className="text-fg">Play Protect</strong> warns about the app, that is because the beta is not on Google Play. Tap <em>More details → Install anyway</em>.</>,
            <>Tap <em>Open</em>. INKU asks for notification permission only when you first download a chapter or turn on new-chapter alerts; you can decline and everything still works.</>,
          ]} />
          <h3 className="mt-8 font-display text-xl">2 · Add your sources</h3>
          <Steps items={[
            <>Open <em>More → Extensions → Repositories</em> and add an Aidoku-compatible repository (tap Add next to a listed default, or paste your own HTTPS address).</>,
            <>Open <em>Browse</em>, choose a language, and tap <em>Get</em> next to an extension. Open it from <em>Installed</em> to browse its manga, use its filters and search.</>,
          ]} />
          <h3 className="mt-8 font-display text-xl">Updating</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-fg-dim"><li>Download the newer APK and open it. Android installs it over the old one and keeps your library, progress, downloads and settings, because every INKU beta is signed with the same key.</li><li>If Android refuses with a “package conflicts” message, the installed build was signed with a different key: export a backup, uninstall, install the new APK, then restore the backup.</li></ul>
          <h3 className="mt-8 font-display text-xl">Uninstalling</h3>
          <p className="mt-3 text-fg-dim">Touch and hold the INKU icon → App info → Uninstall. This removes the library, downloads and settings from the phone. INKU keeps no cloud copy, so export a backup first if you want to keep your data.</p>
          <h3 className="mt-8 font-display text-xl">What to know</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-fg-dim"><li>Backups are compatible with the iPhone app’s backup file, so you can move a library between the two. Tracker sign-in details are never included in a backup.</li><li>INKU runs extensions inside restricted sandboxes and sends their network requests through its own checks. Extensions for other apps (for example Mihon or Tachiyomi APKs) are not supported and are never loaded.</li><li>New-chapter checks run when you open the app or refresh the library, not in the background.</li><li>INKU is independent and not affiliated with any content source.</li></ul>
          <h3 className="mb-3 mt-8 font-display text-xl">Troubleshooting</h3>
          <FAQ items={androidTrouble} />
        </section>
      ) : tab === 'sidestore' ? (
        <section role="tabpanel" aria-label="SideStore guide" className="mt-8">
          <h2 className="font-display text-2xl">SideStore</h2>
          <p className="mt-3 text-fg-dim">SideStore is an iOS app that sideloads apps using only your Apple ID: it re-signs them with a personal development certificate and uses LocalDevVPN to install them. After the initial setup it needs no computer, only Wi-Fi. It is a community fork of AltStore. Official site: {ext('https://sidestore.io/', 'sidestore.io')} · docs: {ext('https://docs.sidestore.io/docs/installation/prerequisites', 'prerequisites')}, {ext('https://docs.sidestore.io/docs/installation/install', 'install')}.</p>
          <h3 className="mt-8 font-display text-xl">Requirements (official)</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-fg-dim"><li>iPhone, iPad or iPod touch with a passcode on iOS/iPadOS 15.0 or later (INKU itself needs iOS {site.release.minIOS}+).</li><li>A computer for the initial install only: Windows 8+, macOS High Sierra+, an up-to-date Linux distribution, or a recent un-enrolled Chromebook.</li><li>An Apple Account and a Wi-Fi connection (mobile data is not suitable).</li></ul>
          <h3 className="mt-8 font-display text-xl">1 · Set up SideStore (once)</h3>
          <Steps items={[
            <>Install <strong className="text-fg">LocalDevVPN</strong> on the iPhone (App Store) and connect it. Allow the VPN configuration if asked. It must be on whenever you install, update or refresh apps.</>,
            <>Install <strong className="text-fg">iloader</strong> on your computer ({ext('https://iloader.app', 'iloader.app')}). Windows also needs iTunes; Linux needs usbmuxd.</>,
            <>Connect the iPhone by USB and trust the computer. In iloader sign in with your Apple Account, choose the device and select <em>Install SideStore (Stable)</em>.</>,
            <>On the iPhone: Settings → General → VPN &amp; Device Management → your Apple Account → <em>Trust</em>. On iOS 16+ also enable <em>Developer Mode</em> (Settings → Privacy &amp; Security) and allow the restart.</>,
            <>Open LocalDevVPN and tap Connect, then open SideStore and sign in with the same Apple Account. In <em>My Apps</em>, tap the “7 DAYS” counter next to SideStore to refresh it.</>,
          ]} />
          <p className="mt-3 text-sm text-fg-mute">Follow the {ext('https://docs.sidestore.io/docs/installation/install', 'official install page')} for the steps specific to your iOS version.</p>
          <h3 className="mt-8 font-display text-xl">2 · Install the INKU IPA</h3>
          <Steps items={[
            <>Download the INKU IPA to your iPhone (Files / Downloads) from the Downloads section{site.links.ipa ? '' : ' — not published yet'}. Optionally verify its SHA-256 checksum.</>,
            <>Import the IPA into SideStore the way the SideStore documentation describes for installing any IPA, and let SideStore sign and install it. (The pages we checked say IPAs can be imported “like any other IPA” but do not spell out the tap-by-tap steps, so we do not either — see the {ext('https://docs.sidestore.io/docs/faq', 'official FAQ')}.)</>,
            <>Open INKU from the Home Screen. If iOS says the developer is not trusted, repeat the Trust step above.</>,
          ]} />
          <h3 className="mt-8 font-display text-xl">Refreshing and updating</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-fg-dim"><li>Apps expire after 7 days. SideStore periodically refreshes apps in the background (LocalDevVPN and Wi-Fi must be connected); you can refresh manually from the counter in <em>My Apps</em>.</li><li>To update while keeping data, the SideStore FAQ says: do not remove the original app, and sideload the same or an updated IPA over it; the data stays intact. If SideStore shows an update button for an app, tap it. <strong className="text-fg">Make a backup first anyway.</strong></li></ul>
          <h3 className="mb-3 mt-8 font-display text-xl">Troubleshooting</h3>
          <FAQ items={sideStoreTrouble} />
          <p className="mt-3 text-sm text-fg-mute">More: {ext('https://docs.sidestore.io/docs/troubleshooting/common-issues', 'common issues')} · {ext('https://docs.sidestore.io/docs/troubleshooting/error-codes', 'error codes')}.</p>
        </section>
      ) : (
        <section role="tabpanel" aria-label="AltStore Classic guide" className="mt-8">
          <h2 className="font-display text-2xl">AltStore Classic</h2>
          <p className="mt-3 text-fg-dim">AltStore Classic is an app store for sideloading that requires <strong className="text-fg">AltServer</strong> running on a Mac or Windows PC. (AltStore PAL is a separate product available only in the EU, Japan and Brazil.) Official: {ext('https://altstore.io/', 'altstore.io')} · {ext('https://faq.altstore.io/', 'AltStore FAQ')}.</p>
          <h3 className="mt-8 font-display text-xl">Requirements (official)</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-fg-dim"><li>AltServer for macOS requires macOS 11 or later; AltServer for Windows requires Windows 10 or later.</li><li>Windows needs iTunes and iCloud installed <em>directly from Apple, not the Microsoft Store</em>.</li><li>The pages we read do not state a minimum iOS version for AltStore Classic. INKU itself needs iOS {site.release.minIOS}+.</li></ul>
          <h3 className="mt-8 font-display text-xl">1 · Install AltStore</h3>
          <Steps items={[
            <>Download AltServer for your computer ({ext('https://altstore.io/', 'altstore.io')}). On macOS copy AltServer.app to Applications and launch it; on Windows run the installer and start AltServer as administrator.</>,
            <>Connect and unlock the iPhone, trust the computer, and enable Wi-Fi sync (Finder on macOS 10.15+, iTunes on Windows).</>,
            <>Click the AltServer menu-bar/taskbar icon → <em>Install AltStore</em> → choose your iPhone and enter your Apple ID (the guide says it is sent only to Apple). On macOS you may be asked to install the Mail plug-in — follow the {ext('https://faq.altstore.io/altstore-classic/how-to-install-altstore-macos/enable-mail-plug-in', 'official guide')}.</>,
            <>On the iPhone: Settings → General → VPN &amp; Device Management → your Apple ID → <em>Trust</em>. On iOS 16+ enable Developer Mode.</>,
          ]} />
          <p className="mt-3 text-sm text-fg-mute">Official guides: {ext('https://faq.altstore.io/altstore-classic/how-to-install-altstore-macos', 'macOS')} · {ext('https://faq.altstore.io/altstore-classic/how-to-install-altstore-windows', 'Windows')}.</p>
          <h3 className="mt-8 font-display text-xl">2 · Install the INKU IPA</h3>
          <p className="mt-3 text-fg-dim">The AltStore pages we read describe installing apps from the Browse tab, but do not document importing your own IPA file, so we do not invent those steps. Check the {ext('https://faq.altstore.io/', 'official AltStore FAQ')} for the current way to sideload an IPA, or use SideStore above.</p>
          <h3 className="mt-8 font-display text-xl">Refreshing, limits and updating</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-fg-dim"><li>Apps expire after 7 days; AltStore tries to refresh them in the background when AltServer is reachable on the same Wi-Fi. “Refresh All” does it manually.</li><li>Free Apple ID: 3 sideloaded apps at a time, and up to 10 App IDs, each expiring after a week. Deactivating an app backs up its data and removes it; activating restores it.</li><li>The official pages we read do not document an explicit “update and keep data” procedure — back up INKU first and do not delete the app before updating.</li></ul>
          <h3 className="mb-3 mt-8 font-display text-xl">Troubleshooting</h3>
          <FAQ items={altStoreTrouble} />
          <p className="mt-3 text-sm text-fg-mute">More: {ext('https://faq.altstore.io/altstore-classic/troubleshooting-guide', 'troubleshooting guide')} · {ext('https://faq.altstore.io/altstore-classic/error-codes', 'error codes')}.</p>
        </section>
      )}

      {tab !== 'android' && <>
      <h2 className="mb-3 mt-14 font-display text-2xl">Known limitations of the iPhone test build</h2>
      <ul className="list-disc space-y-2 pl-5 text-fg-dim">
        <li>It is a release candidate that is still being tested; it has been verified on a simulator and limited iPhone testing, not exhaustively.</li>
        <li>Content comes from third-party sources you add. INKU does not host manga, and availability depends on those providers.</li>
        <li>Source switching, Undo and chapter coverage are best-effort and cannot guarantee a perfect match for every title.</li>
        <li>Smart Discovery runs compatible third-party extensions in a restricted temporary sandbox. A known network-safety limitation (DNS rebinding) is only partly mitigated.</li>
      </ul>
      </>}
      <p className="mt-8 text-sm text-fg-mute">Back to <Link to="/#downloads" className="text-accent underline underline-offset-4">Downloads</Link> · <Link to="/support" className="text-accent underline underline-offset-4">Support</Link></p>
    </article>
  )
}
