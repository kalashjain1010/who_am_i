import { useRef, useEffect } from 'react'
import { useHotkeys } from './useHotkeys.js'

export default function Game({ round, revealed, gameMode, onNext, onReveal, onBack }) {
  const wrapRef = useRef(null)
  const allDone = revealed >= round.clues.length

  useEffect(() => {
    if (wrapRef.current) {
      const last = wrapRef.current.lastChild
      last?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [revealed])

  useHotkeys({
    ArrowRight: () => { if (!allDone) onNext() },
    r: onReveal,
    R: onReveal,
    Escape: onBack,
  })

  return (
    <div className="game-page">
      <div className="game-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="game-title">WHO AM I?</div>
        <div className={`mode-pill ${gameMode === 'audience' ? 'mode-pill-audience' : 'mode-pill-quiz'}`}>
          {gameMode === 'audience' ? '🎭 Audience' : '🔍 Quiz'}
        </div>
      </div>

      <div className="clue-dots" aria-hidden="true">
        {round.clues.map((_, i) => {
          let cls = 'cdot'
          if (i < revealed) cls += ' done'
          if (i === revealed - 1) cls += ' cur'
          return <div key={i} className={cls} />
        })}
        <span className="clue-label">{revealed}/{round.clues.length}</span>
      </div>

      <div className="clues-wrap" ref={wrapRef} aria-live="polite">
        {round.clues.slice(0, revealed).map((clue, i) => (
          <div key={i} className="clue-item">
            <div className="clue-n">C{i + 1}</div>
            <div className="clue-t">{clue}</div>
          </div>
        ))}
      </div>

      <div className="game-btns">
        <button className="btn-reveal" onClick={onReveal} aria-keyshortcuts="R">🎭 Reveal</button>
        <button className="btn-next" onClick={onNext} disabled={allDone} aria-keyshortcuts="ArrowRight">
          {allDone ? 'All clues shown' : 'Next Clue ›'}
        </button>
      </div>
    </div>
  )
}
