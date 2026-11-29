import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'

const links = [
  { to: '/#home', label: 'Home' },
  { to: '/#features', label: 'Features' },
  { to: '/#experience', label: 'Experience' },
  { to: '/#downloads', label: 'Downloads' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' ; return () => { document.body.style.overflow = '' } }, [open])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid || open ? 'border-b border-white/10 bg-ink/80 backdrop-blur-xl' : ''}`}>
      <nav aria-label="Main" className="container-x flex h-16 items-center justify-between">
        <Logo />
        <ul className="hidden items-center gap-8 md:flex">
          {links.map(l => <li key={l.to}><Link to={l.to} className="text-sm text-fg-dim transition hover:text-fg">{l.label}</Link></li>)}
        </ul>
        <Link to="/#downloads" className="btn-primary hidden !py-2 md:inline-flex">Get INKU</Link>
        <button className="rounded-full p-2 md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(o => !o)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }} className="overflow-hidden border-t border-white/10 md:hidden">
            <ul className="container-x flex flex-col gap-1 py-4">
              {links.map(l => <li key={l.to}><Link to={l.to} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-lg hover:bg-white/5">{l.label}</Link></li>)}
              <li><Link to="/support" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-lg text-fg-dim hover:bg-white/5">Support</Link></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
