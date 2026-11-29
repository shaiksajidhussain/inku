import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useMeta } from '../hooks/useMeta'

export default function NotFound() {
  useMeta('Page not found — INKU', 'This page does not exist.')
  useEffect(() => {
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.appendChild(m)
    return () => { m.remove() }
  }, [])
  return (
    <section className="container-x flex min-h-[70vh] max-w-2xl flex-col items-center justify-center pt-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="h-display mt-3">This page has wandered off.</h1>
      <p className="lead mt-4">The page you were looking for doesn’t exist.</p>
      <Link to="/" className="btn-primary mt-8">Back to home</Link>
    </section>
  )
}
