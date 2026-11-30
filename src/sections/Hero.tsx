import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Download, Plane, Smartphone } from 'lucide-react'
import PhoneMockup from '../components/PhoneMockup'
import { useSite } from '../config/dynamic'

export default function Hero() {
  const site = useSite()
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yL = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60])
  const yR = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 110])
  const ease = [0.22, 1, 0.36, 1] as const

  return (
    <section id="home" ref={ref} className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="ambient" aria-hidden />
      <div className="container-x relative text-center">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="eyebrow">Introducing {site.name} · {site.japaneseName}</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease }} className="mx-auto mt-5 max-w-4xl font-display text-5xl leading-[1.04] tracking-tight sm:text-7xl lg:text-8xl">
          Stories beyond <span className="text-accent">pages.</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25, ease }} className="lead mx-auto mt-6 max-w-xl">
          A beautiful, intelligent and personal way to experience manga.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4, ease }} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/#downloads" className="btn-primary w-full sm:w-auto"><Plane size={16} aria-hidden />Join TestFlight</Link>
          {site.links.ipa
            ? <a href={site.links.ipa} download className="btn-ghost w-full sm:w-auto"><Download size={16} aria-hidden />Download IPA</a>
            : <Link to="/#downloads" className="btn-ghost w-full sm:w-auto"><Download size={16} aria-hidden />Download IPA</Link>}
          {site.links.apk
            ? <a href={site.links.apk} className="btn-ghost w-full sm:w-auto"><Smartphone size={16} aria-hidden />Android APK</a>
            : <Link to="/#downloads" className="btn-ghost w-full sm:w-auto"><Smartphone size={16} aria-hidden />Android APK</Link>}
        </motion.div>
        <p className="mt-4 text-xs text-fg-mute">iPhone: {site.release.status} · iOS {site.release.minIOS}+ &nbsp;·&nbsp; Android: {site.android.status} · Android {site.android.minAndroid}+</p>
      </div>

      <div className="container-x relative mt-16 sm:mt-20">
        <div className="mx-auto flex max-w-4xl items-end justify-center gap-3 sm:gap-8">
          <motion.div style={{ y: yL }} className="hidden w-[28%] pb-6 sm:block sm:pb-12"><PhoneMockup file="source-health.webp" alt="INKU Source Health" label="Source Health" eager float /></motion.div>
          <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.5, ease }} className="w-[58%] sm:w-[38%]"><PhoneMockup file="themes.webp" alt="INKU themes" label="Themes" eager /></motion.div>
          <motion.div style={{ y: yR }} className="hidden w-[28%] pb-6 sm:block sm:pb-12"><PhoneMockup file="statistics.webp" alt="INKU reading statistics" label="Statistics" eager float /></motion.div>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>
    </section>
  )
}
