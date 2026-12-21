import { useWikiPhoto, initials } from './useWikiPhoto.js'
import { useHotkeys } from './useHotkeys.js'

export default function PhotoReveal({ round, onStart, onBack }) {
  const { url, loading, onImageError } = useWikiPhoto(round.wikiName || round.answer)

  useHotkeys({ ArrowRight: onStart, Escape: onBack })

  return (
    <div className="photo-reveal-page">
      <button className="back-btn pr-back" onClick={onBack}>← Back</button>

      <div className="pr-who-label">WHO AM I?</div>

      <div className="pr-photo-wrap">
        {loading && (
          <div className="photo-spinner">
            <div className="spinner" />
          </div>
        )}
        {!loading && url && (
          <img src={url} alt={round.answer} onError={onImageError} />
        )}
        {!loading && !url && (
          <div className="pr-initials" aria-hidden="true">{initials(round.answer)}</div>
        )}
      </div>

      <div className="pr-answer-name">{round.answer}</div>

      <div className="pr-hint">Contestant — look away from the screen 👆</div>

      <button className="btn-next pr-start-btn" onClick={onStart}>
        Start Clues ›
      </button>
    </div>
  )
}
