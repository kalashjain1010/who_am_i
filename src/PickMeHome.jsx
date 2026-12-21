import { TopBar } from './ui.jsx'
import { Icon } from './icons.jsx'

export default function PickMeHome({ episodes, onSelect, onBack }) {
  return (
    <>
      <TopBar back={{ label: 'Games', onClick: onBack }} />
      <main className="page">
        <header className="page-head">
          <div>
            <p className="eyebrow eyebrow--coral">Game 2</p>
            <h1 className="h1">Pick Me Behaviour</h1>
            <p className="lede">Pick an episode, pick a category, get the question. Watch out for traps — some categories cost you points just for clicking.</p>
          </div>
        </header>
        <ol className="episode-grid">
          {episodes.map((ep, i) => (
            <li key={ep.id}>
              <button className="episode-card" onClick={() => onSelect(i)}>
                <span className="episode-card__num">{ep.label === 'Season Finale' ? 'FINALE' : `EP ${String(ep.id).padStart(2, '0')}`}</span>
                <span className="episode-card__panel">{ep.panelists.split(' · ').join(', ')}</span>
                <span className="episode-card__foot">
                  <span className="muted">{ep.categories.filter(c => !c.panelSpecific).length} categories</span>
                  <Icon name="arrowRight" size={18} />
                </span>
              </button>
            </li>
          ))}
        </ol>
      </main>
    </>
  )
}
