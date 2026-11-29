**INKU 1.0.0 RC.6.2 (build 9)** — unsigned test build for sideloading. Requires iPhone with iOS 26.0 or later.

- Universal Search across installed sources and Smart/Deep Discovery across compatible repositories.
- Open a Smart Discovery result to preview details and the real chapter list before installing an extension; Compare Editions before installing.
- Source Intelligence: chapter-coverage-first recommendations, edition comparison, chapter gap finder, observed source health, source switching with Undo.
- Reader modes (RTL, LTR, vertical, webtoon), themes and Living Aurora, offline downloads, statistics, backup and restore.

**Known limitations** — this is a release candidate. Verified on a simulator and limited iPhone testing. A DNS-rebinding network-safety limitation is only partly mitigated. Source switching/Undo is best-effort (reading sessions stay under the old source id; Undo does not carry progress made after the switch back). INKU does not host manga; content comes from third-party sources you add. Some automated UI tests are not green (carousel, download-fixture isolation).

**Install** — the IPA is unsigned and cannot be installed from Safari. Use SideStore or AltStore Classic: see the install guide on the website. **Back up first** (More → Backup).

**SHA-256** `5d8a290b5544cf527575e3aeed5d2702e5cf3e09279e68a7c0f2436c7cdee917`
