import { useRef, useEffect } from 'react'
import { useHotkeys } from './useHotkeys.js'
import { TopBar, Kbd, toast } from './ui.jsx'
import { Icon } from './icons.jsx'
import ClueTimer from './ClueTimer.jsx'

export async function copyRoundLink(n) {
  const url = `${window.location.origin}${window.location.pathname}#whoami/${n}`
  try {
    await navigator.clipboard.writeText(url)
    toast(`Link to round ${n} copied`)
  } catch {
    toast(`Copy this link: ${url}`)
  }
}

export default function Game({ round, revealed, mode, timerSecs, onTimerChange, onNext, onReveal, onBack }) {
  const currentRef = useRef(null)
  const total = round.clues.length
  const allDone = revealed >= total

  useEffect(() => {
    if (revealed > 1) currentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [revealed])

  useHotkeys({
    ArrowRight: () => { if (!allDone) onNext() },
    r: onReveal,
    R: onReveal,
    Escape: onBack,
  })

  return (
    <>
      <TopBar
        back={{ label: 'Rounds', onClick: onBack, hotkey: true }}
        title={`Round ${round.n}`}
        actions={
          <button className="icon-btn" onClick={() => copyRoundLink(round.n)} aria-label="Copy link to this round" title="Copy link to this round">
            <Icon name="link" />
          </button>
        }
      />
      <main className="stage">
        <h1 className="sr-only">Who Am I? Round {round.n}</h1>
        <div className="stage__meta">
          <span className={`pill pill--${mode}`}>
            Round {round.n} · {mode === 'audience' ? <><Icon name="eyeOff" size={14} /> Audience</> : 'Quiz'}
          </span>
          <div className="pips">
            {round.clues.map((_, i) => (
              <span key={i} aria-hidden="true" className={`pip${i < revealed ? ' is-on' : ''}${i === revealed - 1 ? ' is-current' : ''}`} />
            ))}
            <span className="pips__label">Clue {revealed} of {total}</span>
          </div>
          <ClueTimer duration={timerSecs} onDurationChange={onTimerChange} resetKey={revealed} />
        </div>

        <ol className="clue-stack" aria-live="polite">
          {round.clues.slice(0, revealed).map((clue, i) => {
            const current = i === revealed - 1
            return (
              <li key={i} ref={current ? currentRef : null} className={`clue${current ? ' clue--current' : ''}`}>
                <span className="clue__n">{i + 1}</span>
                <p className="clue__text">{clue}</p>
              </li>
            )
          })}
        </ol>

        <footer className="action-bar">
          <div className="action-bar__inner">
            <button className="btn btn-reveal btn-lg" onClick={onReveal} aria-keyshortcuts="R">
              Reveal answer <Kbd>R</Kbd>
            </button>
            <button className="btn btn-primary btn-lg" onClick={onNext} disabled={allDone} aria-keyshortcuts="ArrowRight">
              {allDone ? 'No more clues' : <>Next clue <Kbd>→</Kbd></>}
            </button>
          </div>
        </footer>
      </main>
    </>
  )
}
