import { motion } from 'framer-motion'
import { Cover, covers } from './art/Covers'

/** A row of the original fictional covers under the hero. Illustrative only. */
export default function CoverShelf() {
  return (
    <section aria-label="Illustrative cover shelf" className="relative -mt-4 pb-6 sm:pb-10">
      <div className="container-x">
        <ul className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-4 pt-6 [scrollbar-width:none] sm:mx-0 sm:justify-center sm:overflow-visible sm:px-0">
          {covers.map((c, i) => (
            <motion.li key={c.id} className="w-24 shrink-0 snap-center sm:w-28 lg:w-32"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: [0, -6, 0][0] }} viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -8, rotate: i % 2 ? 1.5 : -1.5 }}
              style={{ marginTop: i % 2 ? 14 : 0 }}>
              <Cover id={c.id} className="w-full overflow-hidden rounded-lg shadow-[0_18px_40px_-14px_rgba(0,0,0,.8)] ring-1 ring-white/10" />
            </motion.li>
          ))}
        </ul>
        <p className="text-center text-xs text-fg-mute">Illustrative covers — original, fictional artwork. INKU shows the artwork of the sources you use.</p>
      </div>
    </section>
  )
}
