import { Component, useEffect, useState } from 'react'
import { Icon } from './icons.jsx'
import { ScoreButton } from './scoreboard.jsx'
import { useFullscreen } from './useFullscreen.js'
import { useWikiPhoto, initials } from './useWikiPhoto.js'

export function Kbd({ children }) {
  return <kbd className="kbd">{children}</kbd>
}

export function FullscreenButton() {
  const { isFullscreen, toggle, supported } = useFullscreen()
  if (!supported) return null
  return (
    <button
      className="icon-btn" onClick={toggle} aria-keyshortcuts="F"
      aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen (F)'}
      title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen for TV (F)'}
    >
      <Icon name={isFullscreen ? 'minimize' : 'maximize'} />
    </button>
  )
}

export function TopBar({ back, title, actions }) {
  return (
    <header className="topbar">
      <div className="topbar__inner">
        <div className="topbar__left">
          {back ? (
            <button className="btn btn-ghost btn-sm topbar__back" onClick={back.onClick} aria-keyshortcuts={back.hotkey ? 'Escape' : undefined}>
              <Icon name="arrowLeft" size={18} /> <span>{back.label}</span>
            </button>
          ) : (
            <a className="brand" href="#" aria-label="Nation Wants to Guess — home">
              <span className="brand__mark" aria-hidden="true">?</span>
              <span className="brand__name">Nation Wants to Guess</span>
            </a>
          )}
          {title && <span className="topbar__title">{title}</span>}
        </div>
        <div className="topbar__right">
          {actions}
          <ScoreButton />
          <FullscreenButton />
        </div>
      </div>
    </header>
  )
}

export function toast(message) {
  window.dispatchEvent(new CustomEvent('app:toast', { detail: message }))
}

export function Toaster() {
  const [msg, setMsg] = useState(null)
  useEffect(() => {
    let timer
    const onToast = (e) => {
      setMsg(e.detail)
      clearTimeout(timer)
      timer = setTimeout(() => setMsg(null), 2200)
    }
    window.addEventListener('app:toast', onToast)
    return () => { window.removeEventListener('app:toast', onToast); clearTimeout(timer) }
  }, [])
  return (
    <div className="toast-region" role="status" aria-live="polite">
      {msg && <div className="toast">{msg}</div>}
    </div>
  )
}

export function PhotoCard({ name, wikiName, size = 'md', hideName = true }) {
  const { url, loading, onImageError } = useWikiPhoto(wikiName || name)
  return (
    <figure className={`photo-card photo-card--${size}`}>
      {loading && <div className="photo-card__skeleton" aria-label="Loading photo" role="img" />}
      {!loading && url && <img src={url} alt={hideName ? `Photo of ${name}` : name} onError={onImageError} />}
      {!loading && !url && (
        <div className="photo-card__fallback">
          <span className="photo-card__initials" aria-hidden="true">{initials(name)}</span>
          <figcaption className="photo-card__caption">No photo found</figcaption>
        </div>
      )}
    </figure>
  )
}

export class ErrorBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  componentDidCatch(error, info) { console.error(error, info) }
  render() {
    if (!this.state.error) return this.props.children
    return (
      <main className="page page--center">
        <div className="empty-state">
          <p className="eyebrow">Technical foul</p>
          <h1 className="h2">Something broke mid-round.</h1>
          <p className="muted">Your scores and progress are saved. Head back to the start and pick up where you left off.</p>
          <a className="btn btn-primary" href="#" onClick={() => this.setState({ error: null })}>Back to start</a>
        </div>
      </main>
    )
  }
}
