import { lazy, Suspense } from 'react'
import { useMeta } from '../hooks/useMeta'
import Hero from '../sections/Hero'
import Intro from '../sections/Intro'
import CoverShelf from '../components/CoverShelf'
import Discovery from '../sections/Discovery'
import Intelligence from '../sections/Intelligence'
import Reading from '../sections/Reading'
import Personalisation from '../sections/Personalisation'
import Sources from '../sections/Sources'
import SourceHealth from '../sections/SourceHealth'
import LibrarySection from '../sections/LibrarySection'

// Below-the-fold sections are split into a lazy chunk to keep the initial JavaScript small.
const Rest = lazy(() => import('./HomeRest'))

export default function Home() {
  useMeta('INKU — Stories beyond pages. A premium manga reader for iPhone', 'INKU (インク) is a premium, local-first manga reader for iPhone with smart multi-source discovery, source intelligence, immersive reading modes and offline reading.')
  return (
    <>
      <Hero />
      <CoverShelf />
      <Intro />
      <Discovery />
      <Sources />
      <Intelligence />
      <SourceHealth />
      <Reading />
      <LibrarySection />
      <Personalisation />
      <Suspense fallback={<div className="min-h-[40vh]" />}><Rest /></Suspense>
    </>
  )
}
