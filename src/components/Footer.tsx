import { Link } from 'react-router-dom'
import { Github } from 'lucide-react'
import Logo from './Logo'
import { site } from '../config/site'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-ink-2/40">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 font-display text-lg text-fg-dim">{site.tagline}</p>
          <p className="mt-5 max-w-md text-xs leading-relaxed text-fg-mute">
            INKU is a manga reader. It does not itself host, store or distribute manga content. Availability of third-party content depends on its respective providers, who are responsible for it.
          </p>
        </div>
        <nav aria-label="Footer" className="text-sm">
          <p className="mb-3 text-fg-mute">Explore</p>
          <ul className="space-y-2 text-fg-dim">
            <li><Link className="hover:text-fg" to="/#features">Features</Link></li>
            <li><Link className="hover:text-fg" to="/#downloads">Downloads</Link></li>
            <li><Link className="hover:text-fg" to="/install">Install guide</Link></li>
            <li><Link className="hover:text-fg" to="/privacy">Privacy Policy</Link></li>
            <li><Link className="hover:text-fg" to="/support">Support</Link></li>
          </ul>
        </nav>
        <div className="text-sm">
          <p className="mb-3 text-fg-mute">Elsewhere</p>
          <ul className="space-y-2 text-fg-dim">
            {site.links.github && <li><a className="inline-flex items-center gap-2 hover:text-fg" href={site.links.github} rel="noopener noreferrer"><Github size={16} aria-hidden />GitHub</a></li>}
            {Object.entries(site.links.social).filter(([, u]) => u).map(([k, u]) => <li key={k}><a className="capitalize hover:text-fg" href={u} rel="noopener noreferrer">{k}</a></li>)}
            {!site.links.github && !Object.values(site.links.social).some(Boolean) && <li className="text-fg-mute">More links soon</li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-5 text-center text-xs text-fg-mute">© {new Date().getFullYear()} {site.name}. All rights reserved.</div>
    </footer>
  )
}
