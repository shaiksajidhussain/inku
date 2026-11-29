/**
 * Single source of truth for release details and links. Edit ONLY this file to publish a release.
 * Leave a URL empty ('') and the site shows "Coming soon" instead of a link.
 */
export const site = {
  name: 'INKU',
  japaneseName: 'インク',
  tagline: 'Stories beyond pages.',
  description: 'A premium manga experience.',
  url: 'https://inku.vercel.app',   // placeholder until the real vercel.app / custom domain is known; drives canonical, OG, sitemap and robots at build time
  supportEmail: '',            // e.g. 'support@yourdomain.com' — empty shows "coming soon"

  links: {
    testflight: '',            // e.g. 'https://testflight.apple.com/join/XXXXXXX'
    ipa: 'https://drive.google.com/uc?export=download&id=1bcXVEDD1t6KlpsVG4Kg3DHJyDzICVs7G', // direct-download form of the Google Drive share link. Set '' to show "Coming soon".
    github: '',                // shown in the footer only when set
    social: { x: '', instagram: '', discord: '' } as Record<string, string>,
  },

  release: {
    version: '1.0.0 RC.6.2',
    build: '9',
    bundleId: 'com.inku.reader',
    status: 'Release candidate (test build)',   // shown on the downloads card
    date: '2026-11-29',
    // Verified against dist/INKU-1.0.0-rc.6.2-test-unsigned.ipa on 2026-11-29. Shown on the site only once links.ipa is set.
    ipaSize: '4.4 MB',         // 4,612,992 bytes
    sha256: '5d8a290b5544cf527575e3aeed5d2702e5cf3e09279e68a7c0f2436c7cdee917',
    minIOS: '26.0',
    notes: [
      { version: '1.0.0 RC.6.2', date: '', items: ['Smart Discovery results open a preview with the real chapter list before installing anything.', 'Compare compatible sources, including ones you have not installed yet.', 'Recommendations rank sources by chapter coverage first.'] },
      { version: '1.0.0 RC.6', date: '', items: ['Source Intelligence: edition comparison, chapter gap finder, observed source health, source switching with undo.'] },
      { version: '1.0.0 RC.5', date: '', items: ['Universal Search across installed sources and Smart Discovery across compatible repositories.'] },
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
