import { createContext, useContext, useState, useEffect, useRef, useMemo, useCallback, useId } from 'react'
import { useLocalStorage } from './useLocalStorage.js'
import { Icon } from './icons.jsx'

const TEAM_COLORS = ['#ffc93c', '#ff6b57', '#5ab8ff', '#43d9a3', '#e07bff', '#ff9f43']
const DEFAULT_NAMES = ['Team Chai', 'Team Coffee', 'Team Nimbu Pani', 'Team Lassi', 'Team Thums Up', 'Team Rooh Afza']

const ScoreboardContext = createContext(null)

export function ScoreboardProvider({ children }) {
  const [teams, setTeams] = useLocalStorage('nwtg_teams', [])
  const [open, setOpen] = useState(false)

  const nextColor = (list) => TEAM_COLORS.find(c => !list.some(t => t.color === c)) || TEAM_COLORS[list.length % TEAM_COLORS.length]

  const addTeam = useCallback((name) => setTeams(list => [
    ...list,
    { id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, name: name || DEFAULT_NAMES[list.length % DEFAULT_NAMES.length], score: 0, color: nextColor(list) },
  ]), [setTeams])
  const quickSetup = useCallback((n) => setTeams(Array.from({ length: n }, (_, i) => ({
    id: `${Date.now()}-${i}`, name: DEFAULT_NAMES[i], score: 0, color: TEAM_COLORS[i],
  }))), [setTeams])
  const renameTeam = useCallback((id, name) => setTeams(list => list.map(t => t.id === id ? { ...t, name } : t)), [setTeams])
  const removeTeam = useCallback((id) => setTeams(list => list.filter(t => t.id !== id)), [setTeams])
  const addPoints = useCallback((id, delta) => setTeams(list => list.map(t => t.id === id ? { ...t, score: t.score + delta } : t)), [setTeams])
  const resetScores = useCallback(() => setTeams(list => list.map(t => ({ ...t, score: 0 }))), [setTeams])
  const clearTeams = useCallback(() => setTeams([]), [setTeams])

  const value = useMemo(() => ({
    teams, open, setOpen, addTeam, quickSetup, renameTeam, removeTeam, addPoints, resetScores, clearTeams,
  }), [teams, open, addTeam, quickSetup, renameTeam, removeTeam, addPoints, resetScores, clearTeams])

  return (
    <ScoreboardContext.Provider value={value}>
      {children}
      {open && <ScoreboardDrawer />}
    </ScoreboardContext.Provider>
  )
}

export const useScoreboard = () => useContext(ScoreboardContext)

function leaderId(teams) {
  if (teams.length < 2) return null
  const max = Math.max(...teams.map(t => t.score))
  const leaders = teams.filter(t => t.score === max)
  return max > 0 && leaders.length === 1 ? leaders[0].id : null
}

export function ScoreButton() {
  const { teams, setOpen } = useScoreboard()
  const lead = leaderId(teams)
  return (
    <button className="score-btn" onClick={() => setOpen(true)} aria-haspopup="dialog">
      <Icon name="trophy" />
      {teams.length === 0 ? (
        <span className="score-btn__label">Scores</span>
      ) : (
        <span className="score-chips">
          {teams.map(t => (
            <span key={t.id} className={`score-chip${t.id === lead ? ' is-leader' : ''}`} style={{ '--team': t.color }}>
              <span className="score-chip__name">{t.name}</span>
              <span className="score-chip__pts">{t.score}</span>
            </span>
          ))}
        </span>
      )}
      <span className="sr-only">Open scoreboard</span>
    </button>
  )
}

export function TwoStepButton({ children, confirmLabel, onConfirm, className = 'btn btn-ghost btn-sm' }) {
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    if (!armed) return
    const t = setTimeout(() => setArmed(false), 3000)
    return () => clearTimeout(t)
  }, [armed])
  return (
    <button
      className={`${className}${armed ? ' is-armed' : ''}`}
      onClick={() => { if (armed) { onConfirm(); setArmed(false) } else setArmed(true) }}
    >
      {armed ? confirmLabel : children}
    </button>
  )
}

function ScoreboardDrawer() {
  const { teams, setOpen, addTeam, quickSetup, renameTeam, removeTeam, addPoints, resetScores, clearTeams } = useScoreboard()
  const [draft, setDraft] = useState('')
  const panelRef = useRef(null)
  const titleId = useId()
  const lead = leaderId(teams)

  useEffect(() => {
    const prevFocus = document.activeElement
    panelRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
      if (prevFocus instanceof HTMLElement) prevFocus.focus()
    }
  }, [])

  // Window capture: focus falls to <body> when the focused button unmounts (remove team, quick setup).
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); setOpen(false) }
      if (e.key === 'Tab') {
        const focusables = panelRef.current.querySelectorAll('button, input')
        const first = focusables[0], last = focusables[focusables.length - 1]
        const active = document.activeElement
        if (!panelRef.current.contains(active)) { e.preventDefault(); first.focus() }
        else if (e.shiftKey && active === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [setOpen])

  return (
    <div className="drawer-root">
      <div className="drawer-backdrop" onClick={() => setOpen(false)} />
      <aside
        className="drawer" role="dialog" aria-modal="true" aria-labelledby={titleId}
        ref={panelRef} tabIndex={-1}
      >
        <header className="drawer__head">
          <h2 id={titleId} className="h3">Scoreboard</h2>
          <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close scoreboard">
            <Icon name="x" />
          </button>
        </header>

        {teams.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon"><Icon name="trophy" size={28} /></div>
            <p className="empty-state__title">No teams yet</p>
            <p className="muted">Split the room into teams and award points after every reveal. Scores are saved on this device.</p>
            <div className="quick-setup">
              {[2, 3, 4].map(n => (
                <button key={n} className="btn btn-secondary" onClick={() => quickSetup(n)}>{n} teams</button>
              ))}
            </div>
          </div>
        ) : (
          <ul className="team-list">
            {teams.map(t => (
              <li key={t.id} className={`team-row${t.id === lead ? ' is-leader' : ''}`} style={{ '--team': t.color }}>
                <span className="team-row__swatch" aria-hidden="true" />
                <input
                  className="team-row__name" value={t.name} maxLength={24}
                  aria-label="Team name" onChange={e => renameTeam(t.id, e.target.value)}
                />
                <div className="team-row__score" aria-live="polite">
                  {t.id === lead && <Icon name="crown" size={16} />}
                  {t.score}
                </div>
                <div className="team-row__actions">
                  <button className="icon-btn" onClick={() => addPoints(t.id, -1)} aria-label={`Minus one point for ${t.name}`}><Icon name="minus" /></button>
                  <button className="icon-btn icon-btn--accent" onClick={() => addPoints(t.id, 1)} aria-label={`Plus one point for ${t.name}`}><Icon name="plus" /></button>
                  <button className="icon-btn icon-btn--quiet" onClick={() => removeTeam(t.id)} aria-label={`Remove ${t.name}`}><Icon name="x" size={16} /></button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {teams.length > 0 && teams.length < TEAM_COLORS.length && (
          <form className="add-team" onSubmit={e => { e.preventDefault(); addTeam(draft.trim()); setDraft('') }}>
            <input
              className="input" placeholder="New team name" value={draft} maxLength={24}
              aria-label="New team name" onChange={e => setDraft(e.target.value)}
            />
            <button className="btn btn-secondary" type="submit"><Icon name="plus" size={18} /> Add</button>
          </form>
        )}

        {teams.length > 0 && (
          <footer className="drawer__foot">
            <TwoStepButton confirmLabel="Tap again to reset" onConfirm={resetScores}>Reset scores</TwoStepButton>
            <TwoStepButton confirmLabel="Tap again to remove" onConfirm={clearTeams}>Remove all teams</TwoStepButton>
          </footer>
        )}
      </aside>
    </div>
  )
}

export function AwardRow({ points, label }) {
  const { teams, addPoints, setOpen } = useScoreboard()
  const [awarded, setAwarded] = useState({})

  if (teams.length === 0) {
    return (
      <div className="award">
        <button className="btn btn-ghost btn-sm" onClick={() => setOpen(true)}>
          <Icon name="trophy" size={18} /> Keep score? Add teams
        </button>
      </div>
    )
  }

  const toggle = (t) => {
    const on = !awarded[t.id]
    addPoints(t.id, on ? points : -points)
    setAwarded(a => ({ ...a, [t.id]: on }))
  }

  const sign = points > 0 ? '+' : ''
  return (
    <div className="award" role="group" aria-label={label}>
      <p className="award__label">{label} <span className="award__pts">{sign}{points} pts</span></p>
      <div className="award__teams">
        {teams.map(t => (
          <button
            key={t.id} className={`team-award${awarded[t.id] ? ' is-on' : ''}`}
            style={{ '--team': t.color }} aria-pressed={!!awarded[t.id]} onClick={() => toggle(t)}
          >
            {awarded[t.id] ? <Icon name="check" size={16} /> : <span className="team-award__dot" aria-hidden="true" />}
            {t.name}
            <span className="team-award__pts">{sign}{points}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
