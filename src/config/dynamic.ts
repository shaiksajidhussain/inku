import { useEffect, useState } from 'react'
import { site as base } from './site'

/** Public API: download links edited from /admin override the static config at runtime. Static values stay as the fallback (API down / nothing set). */
export const API_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? 'https://inkube.vercel.app'

export interface DlEntry { url: string; version: string; size?: string; sha256?: string; notes?: string[] }
export interface Downloads { ios?: DlEntry; android?: DlEntry }

let cache: Downloads | null = null
let inflight: Promise<Downloads> | null = null
const listeners = new Set<(d: Downloads) => void>()

export function loadDownloads(force = false): Promise<Downloads> {
  if (cache && !force) return Promise.resolve(cache)
  if (inflight && !force) return inflight
  inflight = fetch(`${API_URL}/v1/public/downloads`, { headers: { accept: 'application/json' } })
    .then(r => (r.ok ? r.json() : {}))
    .catch(() => ({}))
    .then((d: Downloads) => { cache = d; inflight = null; listeners.forEach(l => l(d)); return d })
  return inflight
}

function merge(d: Downloads): typeof base {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const s: any = structuredClone(base)
  if (d.ios?.url) {
    // Anything the admin did not enter is cleared (and hidden by the cards) rather than showing details of an older build.
    s.links.ipa = d.ios.url; s.release.version = d.ios.version; s.release.build = ''; s.release.date = ''
    s.release.ipaSize = d.ios.size ?? ''; s.release.sha256 = d.ios.sha256 ?? ''
    if (d.ios.notes?.length) s.release.notes = [{ version: d.ios.version, date: '', items: d.ios.notes }, ...s.release.notes.filter((n: { version: string }) => n.version !== d.ios!.version)]
  }
  if (d.android?.url) {
    s.links.apk = d.android.url; s.android.version = d.android.version; s.android.versionCode = ''
    s.android.apkSize = d.android.size ?? ''; s.android.sha256 = d.android.sha256 ?? ''
    if (d.android.notes?.length) s.android.notes = [{ version: d.android.version, date: '', items: d.android.notes }, ...s.android.notes.filter((n: { version: string }) => n.version !== d.android!.version)]
  }
  return s as typeof base
}

/** Same shape as `site`, with live download details merged in. */
export function useSite() {
  const [d, setD] = useState<Downloads>(cache ?? {})
  useEffect(() => { listeners.add(setD); void loadDownloads(); return () => { listeners.delete(setD) } }, [])
  return merge(d)
}
