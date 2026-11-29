# INKU website

Static product site for the INKU iOS manga reader. React + Vite + TypeScript + Tailwind CSS + Framer Motion + Lucide. No backend, database, auth or paid APIs.

```sh
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs dist/
npm run preview   # serve dist/ locally
npm run images    # convert PNG/JPG in public/assets/screenshots to WebP (uses sharp, dev-only)
```

## Where to edit things

| What | Where |
|---|---|
| Version, build, size, SHA-256, min iOS, release date, status, release notes | `src/config/site.ts → release` |
| TestFlight URL, IPA URL, GitHub/social links, support email | `src/config/site.ts → links / supportEmail` |
| Turn a capability on/off or mark it Beta | `src/config/site.ts → features` |
| Screenshot list; which files are published | `src/config/site.ts → screenshots`, `availableScreenshots` |
| Domain (canonical, sitemap, robots, OG tags — generated at build) | `src/config/site.ts → url` |

**Empty URL = "Coming soon".** Buttons only become links when a URL is set; no fake links are ever rendered.

## Screenshots

See `ASSETS.md`. Only screenshots listed in `availableScreenshots` (`src/config/site.ts`) are shown in production; screens that contain third-party artwork are intentionally not published. In `npm run dev` missing screenshots show labelled placeholders so you can see what is outstanding. `npm run images` converts PNG/JPG in `public/assets/screenshots/` to WebP; `node scripts/brand-assets.mjs <icon.png>` regenerates icon sizes and `og-image.png`.

The IPA is **never bundled**.

## Deploying to Vercel (recommended)

The repository root **is** the website (no monorepo, no root-directory override needed).

1. Push this repo to GitHub, then in Vercel: **Add New → Project → Import** the repo.
2. Vercel reads `vercel.json`; the settings it should show:
   - Framework preset: **Vite**
   - Root directory: **/** (repository root)
   - Install command: `npm install` · Build command: `npm run build` · Output directory: `dist`
   - Environment variables: **none**
3. Deploy. Visit `/install`, `/privacy`, `/support` directly and refresh to confirm routing (`vercel.json` rewrites unknown paths to `index.html`; the app shows a real 404 page for unknown routes).
4. When you know the final URL, set `url` in `src/config/site.ts` (drives canonical, Open Graph, `sitemap.xml` and `robots.txt` at build time) and redeploy.

`vercel.json` also sets long-lived caching for hashed assets and basic security headers. No local absolute paths are used anywhere.

### Hostinger / Apache (alternative)
`npm run build`, upload the **contents** of `dist/` (including the hidden `.htaccess`) to `public_html/`.

## Distribution
- Download links are configured only in `src/config/site.ts`; empty = "Coming soon".
- IPA: GitHub Releases, never committed. Plan and release-note draft: `docs/IPA_RELEASE_PLAN.md`.
- Install guides (SideStore / AltStore Classic) are at `/install` and cite the official docs. Re-check them against the linked official pages before each release.
- Asset status and what is blocked on licensing: `ASSETS.md`.

## Truthfulness notes

- Source Intelligence and Smart Discovery are labelled **Beta** (still in release-candidate testing). Flip `features.*.beta` / `enabled` as you verify them in the build you ship.
- The source-comparison, search demo and theme selector are **illustrative** and say so on the page.
- The comparison section describes a generic single-source approach, not any named app.
- The Privacy Policy is a **draft** — have it reviewed before publishing.

## Structure

```
src/
  components/  Navbar, Logo, PhoneMockup (+Shot), FeatureCard, BentoGrid, SourceComparison, SearchDemo,
               ThemePreview, ReaderModes, ScreenshotGallery (+lightbox), DownloadCard, FAQ, Footer, Reveal
  sections/    Hero, Intro, Discovery, Intelligence, Reading, Personalisation, Offline, Journey, Different,
               PrivacySection, Gallery, Downloads
  pages/       Home (+HomeRest lazy chunk), Privacy, Support
  config/      site.ts
  hooks/       useMeta.ts
  styles/      index.css
```
