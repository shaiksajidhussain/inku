# Website assets — status

## Published now (verified free of third-party artwork)
| File (`public/assets/screenshots/`) | Source in the native repo | Notes |
|---|---|---|
| `statistics.webp` | `Docs/Screenshots/Phase8/midnight_stats.png` | Simulator test data; no personal data |
| `themes.webp` | fresh capture of More → Appearance (iPhone 17 simulator) | Theme previews only |
| `source-preferences.webp`, `source-health.webp` | `Docs/Screenshots/RC6/` | Shows third-party **source names** (text only), no artwork |
| `backup.webp`, `about.webp` | `Docs/Screenshots/Phase8/`, `Branding/` | |
| `public/assets/brand/inku-logo.svg`, `inku-icon-512.png`, `apple-touch-icon.png`, `favicon.svg`, `og-image.png` | `Docs/Brand/` | Original INKU brand assets |

Images were converted to WebP with `sharp` (metadata stripped, max width 1170 px, quality 82). No EXIF/GPS data. Timestamps in the status bars are simulator times.

## Blocked — need licensed or original demo content
These captures exist (kept locally in the git-ignored `_private/third-party-art-screenshots/`) but show **third-party manga covers and pages** from the sources used in testing. Public redistribution rights could not be verified, so they are **not published and not committed**.

| Wanted screen | Filename to add |
|---|---|
| Home | `home.webp` |
| Library | `library.webp` |
| Discover / Universal Search | `discover.webp` |
| Smart Discovery results and manga preview | `smart-search.webp` |
| Compare Editions / recommendations / chapter gaps | `source-intelligence.webp` |
| Reader (RTL, LTR, vertical, webtoon, focus) | `reader.webp`, `reader-rtl.webp`, `reader-ltr.webp`, `reader-vertical.webp`, `reader-webtoon.webp`, `reader-focus.webp` |
| Downloads | `downloads.webp` |
| Living Aurora | (add to `site.ts → screenshots`) |

To publish them: capture the app showing only content you have the right to display (for example works released under a Creative Commons licence or your own original artwork, with attribution where required), run `npm run images`, then add the file names to `availableScreenshots` in `src/config/site.ts`. Until then the site simply omits them (hero uses Source Health / Themes / Statistics; reader tabs use layout illustrations).

## Illustrative artwork (original)
`src/components/art/Covers.tsx` contains eight **original, fictional manga covers** drawn in SVG (invented titles). They power the illustrative Library preview and the search demo, are always labelled "Illustrative / not a screenshot", and are free to publish. Do not replace them with real series artwork unless you hold the rights.
