# IPA distribution plan

> **Current state:** the RC.6.2 IPA is distributed through a Google Drive direct-download link configured in `src/config/site.ts → links.ipa` (verified: same size and SHA-256). The GitHub Releases plan below remains the alternative for later builds.

# (Alternative) GitHub Releases plan

**Do not publish until the release security and licensing audit is complete** (see the native repo `Docs/PUBLIC_RELEASE_BLOCKERS.md`) and the owner approves.

## Verified artifact (2026-11-29)
| | |
|---|---|
| File | `dist/INKU-1.0.0-rc.6.2-test-unsigned.ipa` (native repo, git-ignored) |
| Size | 4,612,992 bytes (4.4 MB) |
| SHA-256 | `5d8a290b5544cf527575e3aeed5d2702e5cf3e09279e68a7c0f2436c7cdee917` |
| Bundle ID | `com.inku.reader` |
| Version / build | 1.0.0 / 9 (RC.6.2) |
| Minimum iOS | 26.0 · iPhone only (`UIDeviceFamily` 1) · arm64 |
| Signing | Unsigned (no code signature, no provisioning profile) |
| Native commit | `73935cd` |
| Contents checked | no PlugIns/test runner, no debug launch hooks, no `/Users/…` paths, bundled licences (WasmKit, SwiftSoup, cheerio) |

## Where it lives
A **GitHub Release** on `shaiksajidhussain/inku` (the website repo). The IPA is attached as a release asset and is never committed to git or bundled in the JS build.

- Release tag: `ipa-1.0.0-rc.6.2` (distinct from the native app's `v1.0.0-rc.N` tags)
- Release title: **INKU 1.0.0 RC.6.2 (build 9) — unsigned test build**
- Mark as **pre-release**
- Assets: `INKU.ipa` and `INKU.ipa.sha256` (a fixed file name; the version lives in the release tag and title)
- Asset URL pattern (set in `src/config/site.ts → links.ipa` only after approval):
  `https://github.com/shaiksajidhussain/inku/releases/download/ipa-1.0.0-rc.6.2/INKU.ipa`

## Release notes (draft)
> **INKU 1.0.0 RC.6.2 (build 9)** — unsigned test build for sideloading. Requires iPhone with iOS 26.0 or later.
>
> - Universal Search across installed sources and Smart/Deep Discovery across compatible repositories.
> - Open a Smart Discovery result to preview details and the real chapter list before installing an extension; Compare Editions before installing.
> - Source Intelligence: chapter-coverage-first recommendations, edition comparison, chapter gap finder, observed source health, source switching with Undo.
> - Reader modes (RTL, LTR, vertical, webtoon), themes and Living Aurora, offline downloads, statistics, backup and restore.
>
> **Known limitations** — this is a release candidate. Verified on a simulator and limited iPhone testing. A DNS-rebinding network-safety limitation is only partly mitigated. Source switching/Undo is best-effort (reading sessions stay under the old source id; Undo does not carry progress made after the switch back). INKU does not host manga; content comes from third-party sources you add. Some automated UI tests are not green (carousel, download-fixture isolation).
>
> **Install** — the IPA is unsigned and cannot be installed from Safari. Use SideStore or AltStore Classic: see the install guide on the website. **Back up first** (More → Backup).
>
> **SHA-256** `5d8a290b5544cf527575e3aeed5d2702e5cf3e09279e68a7c0f2436c7cdee917`

## Commands (run only after approval)
The renamed copy is prepared locally in `release/` (git-ignored): `release/INKU.ipa` and `release/INKU.ipa.sha256`.
```sh
cd /Users/sanju/Desktop/sanju_space/Personal_Space/Dev/inku-website/release
shasum -a 256 -c INKU.ipa.sha256            # must print: INKU.ipa: OK
gh release create ipa-1.0.0-rc.6.2 INKU.ipa INKU.ipa.sha256 \
  --repo shaiksajidhussain/inku --prerelease \
  --title "INKU 1.0.0 RC.6.2 (build 9) — unsigned test build" --notes-file ../docs/RELEASE_NOTES_DRAFT.md
```
(No `gh`? Use GitHub → Releases → Draft a new release, tag `ipa-1.0.0-rc.6.2`, tick "pre-release", drag in both files.)
Then set in `src/config/site.ts`: `links.ipa` to the asset URL above, `release.date`, and push. The download card shows "Coming soon" until `links.ipa` is non-empty.

## Updating later
Publish a new release per build; keep old ones. In-app data survives an update when the same bundle ID is re-sideloaded over the existing app (SideStore FAQ); always tell users to back up first.
