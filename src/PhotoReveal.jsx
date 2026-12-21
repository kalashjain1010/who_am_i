import { useHotkeys } from './useHotkeys.js'
import { TopBar, PhotoCard, Kbd } from './ui.jsx'
import { Icon } from './icons.jsx'

export default function PhotoReveal({ round, onStart, onBack }) {
  useHotkeys({ ArrowRight: onStart, Escape: onBack })

  return (
    <>
      <TopBar back={{ label: 'Rounds', onClick: onBack, hotkey: true }} title={`Round ${round.n}`} />
      <main className="page page--center audience">
        <p className="banner"><Icon name="eyeOff" size={22} /> Contestant — look away from the screen</p>
        <PhotoCard name={round.answer} wikiName={round.wikiName} size="xl" hideName={false} />
        <h1 className="audience__name">{round.answer}</h1>
        <p className="muted">Room: you know the answer. Host: read the clues aloud, one at a time.</p>
        <button className="btn btn-primary btn-lg" onClick={onStart} aria-keyshortcuts="ArrowRight">
          Start clues <Kbd>→</Kbd>
        </button>
      </main>
    </>
  )
}
