import { useEffect, useRef } from 'react'

function isTypingOrInDialog(target) {
  return target instanceof Element &&
    !!target.closest('input, textarea, select, [contenteditable="true"], [role="dialog"]')
}

export function useHotkeys(keyMap) {
  const mapRef = useRef(keyMap)
  mapRef.current = keyMap

  useEffect(() => {
    const onKey = (e) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || isTypingOrInDialog(e.target)) return
      const handler = mapRef.current[e.key]
      if (handler) {
        e.preventDefault()
        handler(e)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
}
