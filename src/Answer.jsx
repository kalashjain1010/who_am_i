import { useHotkeys } from './useHotkeys.js'
import { TopBar, PhotoCard, Kbd } from './ui.jsx'
import { AwardRow } from './scoreboard.jsx'
import { Icon } from './icons.jsx'
import { copyRoundLink } from './Game.jsx'

export default function Answer({ round, revealed, onNext, onHome, isLast }) {
  const total = round.clues.length
  const points = total - revealed + 1

  useHotkeys({ ArrowRight: onNext, Escape: onHome })

  return (
    <>
      <TopBar
        back={{ label: 'Rounds', onClick: onHome, hotkey: true }}
        title={`Round ${round.n}`}
        actions={
          <button className="icon-btn" onClick={() => copyRoundLink(round.n)} aria-label="Copy link to this round" title="Copy link to this round">
            <Icon name="link" />
          </button>
        }
      />
      <main className="page reveal">
        <section className="reveal__hero">
          <PhotoCard name={round.answer} wikiName={round.wikiName} size="lg" hideName={false} />
          <div className="reveal__copy">
            <p className="eyebrow eyebrow--coral">The answer is</p>
            <h1 className="reveal__name">{round.answer}</h1>
            <p className="muted">
              {revealed === 1 ? 'Revealed after the very first clue.' : `Revealed after clue ${revealed} of ${total}.`}
            </p>
            <AwardRow points={points} label="Who got it?" />
          </div>
        </section>

        <section className="explain" aria-labelledby="explain-title">
          <h2 id="explain-title" className="section-title">Why the clues work</h2>
          <ol className="explain__list">
            {round.clues.map((clue, i) => (
              <li key={i} className={`explain__item${i >= revealed ? ' is-unseen' : ''}`}>
                <span className="explain__n">{i + 1}</span>
                <div>
                  <p className="explain__clue">
                    {clue}
                    {i >= revealed && <span className="tag">Not shown</span>}
                  </p>
                  {round.explains?.[i] && <p className="explain__why">{round.explains[i]}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <footer className="action-bar">
          <div className="action-bar__inner">
            <button className="btn btn-secondary btn-lg" onClick={onHome}>All rounds</button>
            <button className="btn btn-primary btn-lg" onClick={onNext} aria-keyshortcuts="ArrowRight">
              {isLast ? 'Finish' : <>Next round <Kbd>→</Kbd></>}
            </button>
          </div>
        </footer>
      </main>
    </>
  )
}
