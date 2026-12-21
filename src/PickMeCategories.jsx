import { TopBar } from './ui.jsx'

const CAT_COLORS = ['var(--marquee)', 'var(--sky)', 'var(--mint)', 'var(--orchid)', 'var(--coral)']

export default function PickMeCategories({ episode, onSelect, onBack }) {
  const playable = episode.categories
    .map((cat, idx) => ({ cat, idx }))
    .filter(({ cat }) => !cat.panelSpecific)

  return (
    <>
      <TopBar back={{ label: 'Episodes', onClick: onBack }} title={episode.label} />
      <main className="page">
        <header className="page-head">
          <div>
            <p className="eyebrow eyebrow--coral">{episode.label}</p>
            <h1 className="h1">Pick a category</h1>
            <p className="lede">Panel: {episode.panelists.split(' · ').join(', ')}</p>
          </div>
        </header>
        <ol className="cat-grid">
          {playable.map(({ cat, idx }, i) => (
            <li key={idx}>
              <button
                className={`cat-card${cat.isTrap ? ' cat-card--trap' : ''}`}
                style={{ '--cat': CAT_COLORS[i % CAT_COLORS.length] }}
                onClick={() => onSelect(idx)}
              >
                <span className="cat-card__name">{cat.name}</span>
                <span className="cat-card__hint">
                  {cat.isTrap ? 'Dare to pick?' : cat.options?.length > 0 ? `${cat.options.length} options` : 'Open answer'}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </main>
    </>
  )
}
