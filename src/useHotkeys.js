import { useEffect, useRef } from 'react'

export function useHotkeys(keyMap) {
  const mapRef = useRef(keyMap)
  mapRef.current = keyMap

  useEffect(() => {
    const onKey = (e) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return
      const handler = mapRef.current[e.key]
      if (handler) {
        e.preventDefault()
        handler()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
}
