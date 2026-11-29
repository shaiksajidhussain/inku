import type { LucideIcon } from 'lucide-react'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export default function FeatureCard({ icon: Icon, title, text, className = '', delay = 0, children }:
  { icon: LucideIcon; title: string; text: string; className?: string; delay?: number; children?: ReactNode }) {
  return (
    <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -4 }}
      className={`glass group relative overflow-hidden p-6 sm:p-7 ${className}`}>
      <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/15 text-accent"><Icon size={21} strokeWidth={1.75} aria-hidden /></div>
      <h3 className="font-display text-xl sm:text-2xl">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-fg-dim sm:text-base">{text}</p>
      {children}
    </motion.article>
  )
}
