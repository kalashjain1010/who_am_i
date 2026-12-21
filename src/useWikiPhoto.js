import { useState, useEffect } from 'react'

export function useWikiPhoto(name) {
  const [url, setUrl] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!name) { setUrl(null); setLoading(false); return }
    const controller = new AbortController()
    const { signal } = controller
    setLoading(true); setUrl(null)
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(name)}`, { signal })
      .then(r => (r.ok ? r.json() : {}))
      .then(d => { if (!signal.aborted) setUrl(d.thumbnail?.source || null) })
      .catch(() => { if (!signal.aborted) setUrl(null) })
      .finally(() => { if (!signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [name])

  const onImageError = () => setUrl(null)

  return { url, loading, onImageError }
}

export function initials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
}
