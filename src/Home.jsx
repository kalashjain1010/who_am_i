import { TopBar } from './ui.jsx'
import { Icon } from './icons.jsx'
import { TwoStepButton } from './scoreboard.jsx'

const MODES = [
  { id: 'quiz', label: 'Quiz mode', desc: 'Everyone guesses together from the clues.' },
  { id: 'audience', label: 'Audience mode', desc: 'One contestant looks away. The room sees the answer first, then the host reads the clues.' },
]

function RoundTile({ round, idx, played, onSelect }) {
  return (
    <li>
      <button
        className={`round-tile${played ? ' is-played' : ''}`}
        onClick={() => onSelect(idx)}
        aria-label={`Round ${round.n}, ${round.clues.length} clues${played ? ', played' : ''}`}
      >
        <span className="round-tile__num">{String(round.n).padStart(2, '0')}</span>
        <span className="round-tile__meta">{round.clues.length} clues</span>
        {played && <span className="round-tile__check" aria-hidden="true"><Icon name="check" size={14} /></span>}
      </button>
    </li>
  )
}

export default function Home({ rounds, showRoundsCount, completed, mode, onModeChange, onSelect, onRandom, onResetProgress, onBack }) {
  const played = completed.size
  const total = rounds.length
  const pct = Math.round((played / total) * 100)
  const current = MODES.find(m => m.id === mode)

  const section = (title, sub, from, to) => (
    <section className="round-section" aria-labelledby={`sec-${from}`}>
      <h2 id={`sec-${from}`} className="section-title">{title} <span className="section-title__sub">{sub}</span></h2>
      <ol className="round-grid">
        {rounds.slice(from, to).map((r, i) => (
          <RoundTile key={r.n} round={r} idx={from + i} played={completed.has(from + i)} onSelect={onSelect} />
        ))}
      </ol>
    </section>
  )

  return (
    <>
      <TopBar back={{ label: 'Games', onClick: onBack }} />
      <main className="page">
        <header className="page-head">
          <div>
            <p className="eyebrow">Game 1</p>
            <h1 className="h1">Who Am I?</h1>
            <p className="lede">Pick a round, reveal clues one at a time, and shout your guess before the answer drops.</p>
          </div>
          <div className="mode-picker">
            <div className="segmented" role="radiogroup" aria-label="Game mode">
              {MODES.map(m => (
                <button
                  key={m.id} role="radio" aria-checked={mode === m.id}
                  className={`segmented__opt${mode === m.id ? ' is-on' : ''}`}
                  onClick={() => onModeChange(m.id)}
                >
                  {m.id === 'audience' && <Icon name="eyeOff" size={18} />}
                  {m.label}
                </button>
              ))}
            </div>
            <p className="muted mode-picker__desc">{current.desc}</p>
          </div>
        </header>

        <section className="progress-card" aria-label="Progress">
          <div className="progress-card__stat">
            <span className="progress-card__num">{played}</span>
            <span className="muted">of {total} rounds played</span>
          </div>
          <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={played} aria-label="Rounds played">
            <span className="progress__bar" style={{ width: `${pct}%` }} />
          </div>
          <div className="progress-card__actions">
            <button className="btn btn-primary" onClick={onRandom}>
              <Icon name="shuffle" size={18} /> {played < total ? 'Random unplayed round' : 'Random round'}
            </button>
            {played > 0 && (
              <TwoStepButton confirmLabel="Tap again to reset" onConfirm={onResetProgress}>Reset progress</TwoStepButton>
            )}
          </div>
        </section>

        {section('From the show', `Rounds 1–${showRoundsCount}`, 0, showRoundsCount)}
        {section('Bonus rounds', `Rounds ${showRoundsCount + 1}–${total} · written for this app`, showRoundsCount, total)}
      </main>
    </>
  )
}
