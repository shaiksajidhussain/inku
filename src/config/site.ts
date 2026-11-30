/**
 * Single source of truth for release details and links. Edit ONLY this file to publish a release.
 * Leave a URL empty ('') and the site shows "Coming soon" instead of a link.
 */
export const site = {
  name: 'INKU',
  japaneseName: 'インク',
  tagline: 'Stories beyond pages.',
  description: 'A premium manga experience.',
  url: 'https://inku-beta.vercel.app',   // live Vercel URL; drives canonical, Open Graph, sitemap and robots at build time
  supportEmail: '',            // e.g. 'support@yourdomain.com' — empty shows "coming soon"

  links: {
    testflight: '',            // e.g. 'https://testflight.apple.com/join/XXXXXXX'
    ipa: 'https://drive.google.com/uc?export=download&id=12Nm4XjMHtgLbBN8bMK_A6ZZnLAWmr2MB', // direct-download form of the Google Drive share link. Set '' to show "Coming soon".
    apk: 'https://drive.usercontent.google.com/download?id=18DRuawFIzleSFmjqvV0XzCxP-387vpL0&export=download&confirm=t', // Android APK on Google Drive (direct download, skips the virus-scan page). Share page: https://drive.google.com/file/d/18DRuawFIzleSFmjqvV0XzCxP-387vpL0/view  Set '' to show "Coming soon".
    github: '',                // shown in the footer only when set
    social: { x: '', instagram: '', discord: '' } as Record<string, string>,
  },

  release: {
    version: '1.1.0 Cloud Beta 1 (build 14)',
    build: '9',
    bundleId: 'com.inku.reader',
    status: 'Release candidate (test build)',   // shown on the downloads card
    date: '2026-11-29',
    // Verified against dist/INKU-1.1.0-cloud-beta.1-test-unsigned.ipa on 2026-11-30. Shown on the site only once links.ipa is set.
    ipaSize: '4.6 MB',         // 4,813,869 bytes
    sha256: '2a9e65b158d5fe6799941799f3c44a39d35ad019a7ac9a5ac218b1ceb0f00718',
    minIOS: '26.0',
    notes: [
      { version: '1.1.0 Cloud Beta 1 (build 14)', date: '', items: ['Optional INKU Account: sync your library, favourites, exact reading position, bookmarks and categories across devices.', 'Create an account with email and password, or keep using INKU without one.', 'Redesigned sign-in and create-account screens.'] },
      { version: '1.0.0 (build 12)', date: '', items: ['Reader lock: tap the lock to hide every menu, touch and hold to unlock.', 'Smoother scrolling in the vertical reader.'] },
      { version: '1.0.0 (build 11)', date: '', items: ['Opens full-screen on iPad (the iPad layout is the iPhone layout for now).'] },
      { version: '1.0.0 (build 10)', date: '', items: ['New launch animation with the INKU name, sparkles and tagline.', 'See-all arrow on every Home shelf.', 'Remove buttons for installed extensions and repositories.'] },
      { version: '1.0.0 RC.6.2', date: '', items: ['Smart Discovery results open a preview with the real chapter list before installing anything.', 'Compare compatible sources, including ones you have not installed yet.', 'Recommendations rank sources by chapter coverage first.'] },
      { version: '1.0.0 RC.6', date: '', items: ['Source Intelligence: edition comparison, chapter gap finder, observed source health, source switching with undo.'] },
      { version: '1.0.0 RC.5', date: '', items: ['Universal Search across installed sources and Smart Discovery across compatible repositories.'] },
    ] as { version: string; date: string; items: string[] }[],
  },

  /** Android beta. Verified against dist/INKU-Android-1.0.0-beta.2.2.apk (inku-android repo). Shown on the site only once links.apk is set. */
  android: {
    version: '1.0.0 Beta 2.2',
    versionCode: '4',
    applicationId: 'com.inku.reader',
    status: 'Beta (test build)',
    apkSize: '42.1 MB',          // 44127203 bytes
    sha256: '089dd43a6824a57414d62fb9630649dd06055a3c22ea8956fb0ddafa49eb2fd7',
    minAndroid: '10 (API 29)',
    abi: 'arm64-v8a (64-bit ARM phones and tablets)',
    signer: 'fa5a981ba3f1b098ebd1032b552597c66279e6c81cd364fd56475fb9abc84345',
    notes: [
      { version: '1.0.0 Beta 2.2', date: '', items: ['Extensions no longer show as unavailable when many are installed.', 'Comix and similar extensions that need a script context now load; sites that block the app can be verified in an in-app browser.', 'Remove button on installed extensions, and a see-all arrow on every Home shelf.'] },
      { version: '1.0.0 Beta 2.1', date: '', items: ['iPhone-matching interface: grouped More menu, Downloads, Discover, Library, Statistics, Home hero, Details and Reader.', 'Extensions screen with Installed, Browse and Repositories, source browsing with each extension’s filters.', 'Logo launch animation, skeleton loading and Aurora backgrounds.'] },
      { version: '1.0.0 Beta 2', date: '', items: ['Aidoku 0.7+ and experimental Paperback extensions, Smart Discovery, source comparison and switching with undo.', 'Downloads with offline reading, new-chapter checks, AniList and MyAnimeList linking, backups compatible with the iOS app.'] },
    ] as { version: string; date: string; items: string[] }[],
  },

  /** Only advertise a capability when it works in the release build you ship. `beta` adds a "Beta" label. */
  features: {
    universalSearch:    { enabled: true },
    smartDiscovery:     { enabled: true, beta: true },
    sourceIntelligence: { enabled: true, beta: true },
    readerModes:        { enabled: true },
    themes:             { enabled: true },
    offline:            { enabled: true },
    statistics:         { enabled: true },
    backup:             { enabled: true },
    library:            { enabled: true },
    dataOwnership:      { enabled: true },
  },
} as const

export type ScreenshotCategory = 'Home' | 'Library' | 'Discover' | 'Smart Search' | 'Source Intelligence' | 'Reader' | 'Downloads' | 'Themes' | 'Statistics' | 'Backup' | 'About'
export interface Shot { id: string; category: ScreenshotCategory; file: string; alt: string }

/**
 * Screenshots live in public/assets/screenshots/<file>. Only files listed in `availableScreenshots` are shown publicly
 * (the dev server still shows labelled placeholders for the rest, so you can see what is missing).
 * Add a file name here ONLY after confirming the image contains no third-party artwork you lack rights to publish.
 */
export const availableScreenshots: string[] = ['statistics.webp', 'themes.webp', 'source-preferences.webp', 'source-health.webp', 'backup.webp', 'about.webp']
export const shotAvailable = (file: string) => availableScreenshots.includes(file)
/** Dev only: open the site with ?placeholders to see labelled placeholders for screenshots that are not published yet. Never in production. */
export const showPlaceholders = () => import.meta.env.DEV && typeof location !== 'undefined' && new URLSearchParams(location.search).has('placeholders')
/** True when this screenshot should be rendered at all. */
export const shotVisible = (file: string) => shotAvailable(file) || showPlaceholders()

export const screenshots: Shot[] = [
  // Needs licensed/original demo content before it can be published (see ASSETS.md):
  { id: 'home', category: 'Home', file: 'home.webp', alt: 'INKU Home with a full-bleed Continue Reading hero' },
  { id: 'library', category: 'Library', file: 'library.webp', alt: 'INKU Library collection grid' },
  { id: 'discover', category: 'Discover', file: 'discover.webp', alt: 'INKU Discover tab' },
  { id: 'smart-search', category: 'Smart Search', file: 'smart-search.webp', alt: 'Smart Discovery search results' },
  { id: 'compare', category: 'Source Intelligence', file: 'source-intelligence.webp', alt: 'Compare Editions with recommendation' },
  { id: 'reader', category: 'Reader', file: 'reader.webp', alt: 'INKU reader' },
  { id: 'downloads', category: 'Downloads', file: 'downloads.webp', alt: 'Downloads gallery' },
  // Published (no third-party artwork):
  { id: 'source-health', category: 'Source Intelligence', file: 'source-health.webp', alt: 'Source Health screen showing ratings based on observed requests' },
  { id: 'source-preferences', category: 'Source Intelligence', file: 'source-preferences.webp', alt: 'Source Preferences with recommendation settings' },
  { id: 'themes', category: 'Themes', file: 'themes.webp', alt: 'Appearance screen with INKU themes' },
  { id: 'statistics', category: 'Statistics', file: 'statistics.webp', alt: 'Reading statistics with daily goal ring' },
  { id: 'backup', category: 'Backup', file: 'backup.webp', alt: 'Backup and restore screen' },
  { id: 'about', category: 'About', file: 'about.webp', alt: 'About INKU' },
]
export const assetUrl = (p: string) => `${import.meta.env.BASE_URL}assets/${p}`.replace(/\/{2,}/g, '/')
