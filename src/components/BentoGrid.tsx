import type { ReactNode } from 'react'

/** 6-column bento on desktop, 2 on tablet, 1 on phones. Children control their own span via className. */
export default function BentoGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">{children}</div>
}
