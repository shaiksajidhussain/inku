import { useState } from 'react'
import { assetUrl, shotAvailable } from '../config/site'

/** Placeholder shown until the real screenshot file exists. Clearly labelled — never presented as a real screenshot. */
export function ShotPlaceholder({ file, label }: { file: string; label?: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-ink-2 to-ink p-5 text-center">
      <span className="rounded-full border border-accent/40 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-accent">Placeholder</span>
      {label && <span className="font-display text-lg text-fg">{label}</span>}
      <span className="break-all font-mono text-[11px] text-fg-mute">public/assets/screenshots/{file}</span>
    </div>
  )
}

/** Image that falls back to the placeholder when the file is missing. */
export function Shot({ file, alt, label, eager = false }: { file: string; alt: string; label?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed || (!import.meta.env.DEV && !shotAvailable(file))) return <ShotPlaceholder file={file} label={label} />
  return <img src={assetUrl(`screenshots/${file}`)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async"
    onError={() => setFailed(true)} className="h-full w-full object-cover" />
}

/** Reusable iPhone frame. Replace the screenshot by dropping `file` into public/assets/screenshots/. */
export default function PhoneMockup({ file, alt, label, className = '', eager = false, float = false }:
  { file: string; alt: string; label?: string; className?: string; eager?: boolean; float?: boolean }) {
  if (!import.meta.env.DEV && !shotAvailable(file)) return null     // never ship placeholders
  return (
    <div className={`${float ? 'animate-float' : ''} ${className}`}>
      <div className="relative aspect-[1206/2622] w-full rounded-[2.6rem] border border-white/15 bg-black p-[7px] shadow-[0_30px_80px_-20px_rgba(167,139,250,0.35)]">
        <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-ink">
          <Shot file={file} alt={alt} label={label} eager={eager} />
          <span aria-hidden className="absolute left-1/2 top-2.5 h-[22px] w-[34%] -translate-x-1/2 rounded-full bg-black" />
        </div>
      </div>
    </div>
  )
}
