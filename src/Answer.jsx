import { useWikiPhoto, initials } from './useWikiPhoto.js'
import { useHotkeys } from './useHotkeys.js'

export default function Answer({ round, revealed, onNext, onHome, isLast }) {
  const { url, loading, onImageError } = useWikiPhoto(round.wikiName || round.answer)
  const shown = round.clues.slice(0, revealed)

  useHotkeys({ ArrowRight: onNext, Escape: onHome })

  return (
    <div className="answer-page">
      <div className="ans-label">The answer is…</div>

      <div className="ans-photo-wrap">
        {loading && (
          <div className="photo-spinner">
            <div className="spinner" />
          </div>
        )}
        {!loading && url && (
          <img src={url} alt={round.answer} onError={onImageError} />
        )}
        {!loading && !url && (
          <div className="ans-photo-initials" aria-hidden="true">{initials(round.answer)}</div>
        )}
      </div>

      <h1 className="ans-word">{round.answer}</h1>

      <div className="ans-recap">
        {shown.map((clue, i) => (
          <div key={i} className="ans-recap-item">
            <div className="arc-clue">
              <span className="arc-cn">C{i + 1}</span>
              {clue}
            </div>
            {round.explains?.[i] && (
              <div className="arc-explain">💡 {round.explains[i]}</div>
            )}
          </div>
        ))}
      </div>

      <div className="ans-btns">
        <div className="ans-btns-inner">
          <button className="btn-home" onClick={onHome}>← All Rounds</button>
          <button className="btn-nxt" onClick={onNext}>
            {isLast ? 'Finish' : 'Next Round →'}
          </button>
        </div>
      </div>
    </div>
  )
}
