import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'

interface Props { title: string; badge: string; description: string; cta: string; url: string; meta?: { label: string; value: string }[]; icon: ReactNode; sha?: string; recommended?: boolean }

/** Shows "Coming soon" instead of a link whenever `url` is empty (configured in src/config/site.ts). */
export default function DownloadCard({ title, badge, description, cta, url, meta = [], icon, sha, recommended }: Props) {
  const [copied, setCopied] = useState(false)
  const ready = url.trim().length > 0
  const shown = meta.filter(m => m.value)
  return (
    <article className={`glass flex min-w-0 flex-col p-7 sm:p-8 ${recommended ? 'border-accent/40' : ''}`}>
      <div className="mb-6 flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent">{icon}</div>
        <span className={`rounded-full px-3 py-1 text-xs ${ready ? 'bg-emerald-400/15 text-emerald-300' : 'bg-white/10 text-fg-dim'}`}>{ready ? 'Available' : 'Coming soon'}</span>
      </div>
      <p className="eyebrow mb-2">{badge}</p>
      <h3 className="font-display text-2xl sm:text-3xl">{title}</h3>
      <p className="mt-3 flex-1 text-fg-dim">{description}</p>
      {shown.length > 0 && (
        <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/10 pt-5 text-sm">
          {shown.map(m => <div key={m.label}><dt className="text-fg-mute">{m.label}</dt><dd>{m.value}</dd></div>)}
        </dl>
      )}
      {ready && sha && (
        <div className="mt-4 flex min-w-0 items-center gap-2 rounded-xl bg-black/30 p-3 text-xs">
          <span className="text-fg-mute">SHA-256</span>
          <code className="min-w-0 flex-1 truncate font-mono text-fg-dim" title={sha}>{sha}</code>
          <button aria-label="Copy checksum" className="rounded-md p-1 hover:bg-white/10" onClick={() => { navigator.clipboard?.writeText(sha); setCopied(true); setTimeout(() => setCopied(false), 1500) }}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
          </button>
        </div>
      )}
      <div className="mt-7">
        {ready
          ? <a className="btn-primary w-full" href={url} rel="noopener noreferrer" {...(url.startsWith('/') ? { download: true } : {})}>{cta}<ArrowUpRight size={16} aria-hidden /></a>
          : <button className="btn-disabled w-full" disabled aria-disabled="true">{cta} — coming soon</button>}
      </div>
    </article>
  )
}
