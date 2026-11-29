# Feature coverage checklist — INKU 1.0.0 RC.6.2 (build 9, native commit `73935cd`)

Audited 2026-11-29. **Native status** = the feature exists in the RC.6.2 source. **Verification** is what was actually checked; "device" means the owner's own iPhone testing, which was reported in general terms only (RC.5.1 "working", RC.6 partly) and is not claimed per feature.
Screenshot = published on the website. Most screens contain third-party artwork and cannot be published yet (see `ASSETS.md`); they are represented by animated illustrations or text.

| Feature | Native status | Website representation | Screenshot | Verification |
|---|---|---|---|---|
| Universal Search | Implemented | Discovery section, feature index | — (art) | Simulator live runs |
| Smart Discovery (beta) | Implemented | Discovery, Sources, feature index | — (art) | Simulator XCUITest + live |
| Deep Discovery (beta) | Implemented | Discovery text, feature index | — | Code path only (not separately UI-tested) |
| Preview before installing | Implemented (RC.6.2) | Discovery, Sources | — (art) | XCUITest passed |
| Compare Editions (beta) | Implemented | Intelligence + illustrative comparison | — (art) | XCUITest + live |
| Source recommendations (beta) | Implemented (coverage-first, RC.6.1) | Intelligence, comparison | — | 50 package tests + live |
| Source Health | Implemented | Source Health section | ✅ source-health | Simulator screenshot; ratings need ≥5 observations |
| Source preferences | Implemented | Source Health section | ✅ source-preferences | Simulator screenshot |
| Chapter Gap Finder (beta) | Implemented | Intelligence cards | — | Package tests + live |
| Source switching + Undo (beta) | Implemented | Intelligence card | — | Synthetic self-test 13/13; **not UI/device verified** |
| Repository management | Implemented (Extensions) | Sources, feature index | — | Code review |
| Surprise Me | Implemented (Home) | Discovery chips, index | — | Code review |
| Smart collections | Implemented (Library smart filters: New chapters, In progress, Almost done, Not started, Recent, Paused, With notes) | Library section | — (art) | Code review |
| Custom categories, favourites | Implemented | Library tab "Yours" | — | Code review |
| Reading statuses | Implemented (Unread/Reading/Completed/Planned/On hold/Dropped) | Library tab "Statuses" | — | Code review |
| Sorting / filtering | Implemented (5 sorts) | Library tab "Sort" | — | Code review |
| Continue Reading, Recently Updated | Implemented (Home) | Library tab "Yours" | — | Code review |
| Reading history, local library search | Implemented | Journey, Library | — | Code review |
| LTR / RTL / vertical / webtoon | Implemented | Reader tabs (illustrations) | — (art) | Simulator captures (not publishable) |
| Focus Mode | Implemented | Reader tabs | — | Code review (preference + reader hooks) |
| Zoom | Implemented | Reader text | — | Simulator UI tests |
| Bookmarks + notes | Implemented | Journey card | — | Code review |
| Reading progress | Implemented | Reader text | — | Code review |
| Offline downloads + management | Implemented | Offline section (animated SVG) | — (art) | Simulator fixtures; device not individually verified |
| CBZ / ZIP import | Implemented (`LocalImporter`) | Offline + Data cards | — | Code review |
| Living Aurora, animated + adaptive backgrounds | Implemented | Personalisation (interactive preview) | ✅ themes (Appearance) | Simulator captures |
| Custom themes, appearance presets (10 + custom) | Implemented | Personalisation | ✅ themes | Simulator capture |
| Typography options | **Only a "Serif titles" toggle exists** — described as "Serif or system titles" | Personalisation chip, index | — | Code review |
| Animated artwork (animated covers, Ken Burns) | Implemented | Personalisation chip | — | Code review |
| Native Liquid Glass | Implemented (iOS 26) | Chip, index | — | Visible in captures |
| Haptic feedback (Off/Subtle/Standard) | Implemented | Chip, index | — | Code review |
| Reading statistics, sessions, chapters read | Implemented | Journey | ✅ statistics | Self-test 9/9 + screenshot |
| Reading goals, milestones | Implemented | Journey cards | ✅ statistics (goal ring) | Code review |
| Monthly / annual recaps | Implemented | Journey card | — | Code review |
| Backup & restore | Implemented | Privacy/Data section | ✅ backup | Self-test 11/11 + screenshot; **old-backup restore untested** |
| Local data storage | Implemented | Privacy section | — | Code review |
| Spotlight | Implemented (`CSSearchableIndex`) | Data card | — | Code review |
| Siri Shortcuts | Implemented (Continue Reading, Open Library, Open Downloads) | Data card | — | Code review |
| TestFlight | Not available (no Apple Developer membership) | "Coming soon" | — | n/a |

**Not advertised** (not implemented/verified): INKU Snap, device sync, AI discovery, Paperback as default, Suwatte/Mihon/Mangayomi extensions, any preinstalled sources.

## Fresh-install behaviour (verified in code and in the IPA)
- `ExtensionStore.repositories` starts empty; **no repository is added automatically** and **no extension is installed or bundled** (the IPA contains no `.aix` files).
- The IPA bundles a read-only **repository catalogue** (`repositories.json`, ~35 entries from wotaku.wiki/ext). Tapping **Add** adds a repository; the catalogue marks entries as "Runs in INKU", "Coming later" or "Browse only". Catalogue icons load from github.com when opened.
- **Smart Discovery needs at least one added repository**; it does not need installed extensions. With none added it shows "Add an Aidoku 0.7+ repository first".
- Extensions are installed one at a time (Get). They are stored in the app's data container, so an in-place update (same bundle ID) keeps them; deleting the app does not.
- Because nothing is bundled, no extension redistribution licences are involved. The website says "Bring your own sources".
- The simulator and the owner's iPhone have extra repositories/extensions installed and are **not** representative of a fresh install.

## Privacy audit
- **Native app:** no analytics/crash/ad SDKs (only WasmKit and SwiftSoup are linked), no `AdSupport`/`AppTrackingTransparency`, no `NSUserTracking` key, no INKU server URL. Network destinations: user-added sources, repository/extension hosts, `github.com` catalogue icons, and AniList/MyAnimeList when connected. No Apple privacy manifest is included (irrelevant for sideloading; required before any App Store/TestFlight distribution).
- **Website:** static; no analytics, cookies, third-party scripts or external fonts (system font stack). Runtime requests go only to the site's own origin (verified in the browser). Hosting (Vercel) and release downloads (GitHub) may keep their own logs. Vercel Analytics/Speed Insights are **not** enabled; do not enable them without updating the Privacy Policy.
- **Privacy Policy** (`/privacy`) was rewritten to match this behaviour; it remains a draft pending legal review.
