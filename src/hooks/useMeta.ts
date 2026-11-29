import { useEffect } from 'react'

/** Per-page <title> and meta description (SPA). */
export function useMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title
    let el = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!el) { el = document.createElement('meta'); el.name = 'description'; document.head.appendChild(el) }
    el.content = description
  }, [title, description])
}
