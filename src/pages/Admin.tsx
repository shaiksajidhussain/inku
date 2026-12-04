import { useEffect, useState } from 'react'
import { API_URL, loadDownloads, type DlEntry, type Downloads } from '../config/dynamic'

const ENV_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined
const ENV_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined   // optional override; normally the public key comes from the API
/** Public client config: build-time env if set, otherwise fetched from the backend (which already holds the publishable key). */
async function clientConfig(): Promise<{ url: string; key: string }> {
  if (ENV_KEY) return { url: ENV_URL ?? 'https://zvtqogzjdtwydrtqubti.supabase.co', key: ENV_KEY }
  const r = await fetch(`${API_URL}/v1/public/config`)
  if (!r.ok) throw new Error('Admin sign-in is not available right now. Try again shortly.')
  const j = await r.json(); return { url: j.supabaseUrl, key: j.publishableKey }
}

/** A pasted Google Drive "share" link becomes its direct-download form. */
function normalise(u: string): string {
  const m = /drive\.google\.com\/file\/d\/([^/]+)/.exec(u.trim())
  return m ? `https://drive.usercontent.google.com/download?id=${m[1]}&export=download&confirm=t` : u.trim()
}

type App = 'inku' | 'velora'
const APP_NAMES: Record<App, string> = { inku: 'INKU', velora: 'VELORA' }

type Form = { url: string; version: string; size: string; sha256: string; notes: string }
const blank: Form = { url: '', version: '', size: '', sha256: '', notes: '' }
const toForm = (e?: DlEntry): Form => e ? { url: e.url, version: e.version, size: e.size ?? '', sha256: e.sha256 ?? '', notes: (e.notes ?? []).join('\n') } : blank
const toEntry = (f: Form): DlEntry | undefined => !f.url.trim() ? undefined : {
  url: normalise(f.url), version: f.version.trim(),
  ...(f.size.trim() ? { size: f.size.trim() } : {}), ...(f.sha256.trim() ? { sha256: f.sha256.trim().toLowerCase() } : {}),
  ...(f.notes.trim() ? { notes: f.notes.split('\n').map(x => x.trim()).filter(Boolean) } : {}),
}

export default function Admin() {
  const [token, setToken] = useState<string | null>(null)
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('')
  const [me, setMe] = useState<{ id: string; admin: boolean } | null>(null)
  const [ios, setIos] = useState<Form>(blank); const [android, setAndroid] = useState<Form>(blank)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null); const [busy, setBusy] = useState(false)
  /** Which app's links are being edited: INKU's own, or VELORA's (served at /v1/public/downloads?app=velora). */
  const [app, setApp] = useState<App>('inku')

  async function loadFor(a: App) {
    const d: Downloads = a === 'inku' ? await loadDownloads(true)
      : await fetch(`${API_URL}/v1/public/downloads?app=${a}`, { cache: 'no-store' }).then(r => (r.ok ? r.json() : {})).then((j: { app?: string }) => (j?.app === a ? j : {})).catch(() => ({}))
    setIos(toForm(d.ios)); setAndroid(toForm(d.android))
  }
  async function switchApp(a: App) { if (a === app) return; setApp(a); setMsg(null); setBusy(true); try { await loadFor(a) } finally { setBusy(false) } }

  useEffect(() => { document.title = 'Admin · INKU'; const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.appendChild(m); return () => { m.remove() } }, [])

  async function login(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg(null)
    try {
      const { url: SB_URL, key: SB_KEY } = await clientConfig()
      const r = await fetch(`${SB_URL}/auth/v1/token?grant_type=password`, { method: 'POST', headers: { apikey: SB_KEY, 'content-type': 'application/json' }, body: JSON.stringify({ email, password }) })
      const j = await r.json(); if (!r.ok || !j.access_token) throw new Error('Wrong email or password.')
      setToken(j.access_token); setPassword('')
      const who = await (await fetch(`${API_URL}/v1/admin/me`, { headers: { authorization: `Bearer ${j.access_token}` } })).json()
      setMe(who)
      await loadFor(app)
    } catch (err) { setMsg({ ok: false, text: (err as Error).message }) } finally { setBusy(false) }
  }

  async function save() {
    setBusy(true); setMsg(null)
    try {
      for (const [n, f] of [['iPhone', ios], ['Android', android]] as const) {
        if (f.url.trim() && !f.version.trim()) throw new Error(`${n}: add a version label.`)
        if (f.url.trim() && !normalise(f.url).startsWith('https://')) throw new Error(`${n}: the link must start with https://`)
        if (f.sha256.trim() && !/^[0-9a-fA-F]{64}$/.test(f.sha256.trim())) throw new Error(`${n}: SHA-256 must be 64 hex characters.`)
      }
      const body: Downloads = { ...(toEntry(ios) ? { ios: toEntry(ios) } : {}), ...(toEntry(android) ? { android: toEntry(android) } : {}) }
      const r = await fetch(`${API_URL}/v1/admin/downloads${app === 'inku' ? '' : `?app=${app}`}`, { method: 'PUT', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, body: JSON.stringify(body) })
      if (r.status === 403) throw new Error('This account is not an admin.')
      if (!r.ok) throw new Error('Could not save. Check the fields and try again.')
      if (app === 'inku') await loadDownloads(true)
      setMsg({ ok: true, text: `Saved. The ${APP_NAMES[app]} website now serves these links (may take up to a minute to refresh for visitors).` })
    } catch (err) { setMsg({ ok: false, text: (err as Error).message }) } finally { setBusy(false) }
  }

  const input = 'w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-accent'
  const section = (title: string, f: Form, set: (f: Form) => void) => (
    <div className="glass space-y-3 p-5">
      <h2 className="font-display text-xl">{title}</h2>
      <label className="block text-sm">Download link<input className={input} placeholder="Paste a Google Drive share link or any https link" value={f.url} onChange={e => set({ ...f, url: e.target.value })} /></label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">Version label<input className={input} placeholder="1.1.0 Cloud Beta 1 (build 14)" value={f.version} onChange={e => set({ ...f, version: e.target.value })} /></label>
        <label className="block text-sm">File size (optional)<input className={input} placeholder="4.6 MB" value={f.size} onChange={e => set({ ...f, size: e.target.value })} /></label>
      </div>
      <label className="block text-sm">SHA-256 (optional)<input className={input} placeholder="64 hex characters" value={f.sha256} onChange={e => set({ ...f, sha256: e.target.value })} /></label>
      <label className="block text-sm">What's new (optional, one line each)<textarea className={input} rows={3} value={f.notes} onChange={e => set({ ...f, notes: e.target.value })} /></label>
      {f.url && normalise(f.url) !== f.url.trim() && <p className="text-xs text-fg-mute">Google Drive link detected. It will be saved as a direct-download link.</p>}
      <p className="text-xs text-fg-mute">Leave the link empty to show “Coming soon” (falls back to the built-in link if one exists).</p>
    </div>
  )

  return (
    <div className="container-x py-28">
      <div className="mx-auto max-w-2xl space-y-6">
        <h1 className="font-display text-4xl">Admin</h1>
        {!token ? (
          <form onSubmit={login} className="glass space-y-3 p-5">
            <p className="text-sm text-fg-dim">Sign in with your INKU account to edit the download links.</p>
            <input className={input} type="email" placeholder="Email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} required />
            <input className={input} type="password" placeholder="Password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} required />
            <button className="btn-primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
          </form>
        ) : me && !me.admin ? (
          <div className="glass space-y-2 p-5 text-sm">
            <p>You're signed in, but this account isn't an admin.</p>
            <p className="text-fg-dim">To make it one, add this user id to <code>ADMIN_USER_IDS</code> in the backend's Vercel environment and redeploy:</p>
            <code className="block break-all rounded-lg bg-white/5 p-2">{me.id}</code>
          </div>
        ) : (
          <>
            <div className="glass flex items-center gap-2 p-2" role="group" aria-label="App">
              {(['inku', 'velora'] as const).map(a => (
                <button key={a} type="button" onClick={() => void switchApp(a)} disabled={busy} aria-pressed={app === a}
                  className={`flex-1 rounded-xl px-4 py-2 text-sm font-semibold ${app === a ? 'bg-white text-black' : 'text-fg-dim hover:bg-white/5'}`}>{APP_NAMES[a]}</button>
              ))}
            </div>
            <p className="text-sm text-fg-dim">Editing the download links for <strong>{APP_NAMES[app]}</strong>.</p>
            {section('iPhone (IPA)', ios, setIos)}
            {section('Android (APK)', android, setAndroid)}
            <button className="btn-primary" onClick={save} disabled={busy}>{busy ? 'Saving…' : `Save ${APP_NAMES[app]} download links`}</button>
          </>
        )}
        {msg && <p role="status" className={`text-sm ${msg.ok ? 'text-green-400' : 'text-red-400'}`}>{msg.text}</p>}
      </div>
    </div>
  )
}
