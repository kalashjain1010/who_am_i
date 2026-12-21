import { useState, useEffect } from 'react'
import WhoAmIApp from './WhoAmIApp.jsx'
import PickMeApp from './PickMeApp.jsx'
import { TopBar, Kbd } from './ui.jsx'
import { Icon } from './icons.jsx'
import { useScoreboard } from './scoreboard.jsx'
import { useFullscreen } from './useFullscreen.js'
import { useHotkeys } from './useHotkeys.js'
import { ALL_ROUNDS, MY_ROUNDS } from './data.js'
import { PICKME_EPISODES } from './pickmeData.js'

function getHashGame() {
  const h = window.location.hash.slice(1).split('/')[0]
  return h === 'whoami' || h === 'pickme' ? h : null
}

export default function App() {
  const [game, setGame] = useState(getHashGame)
  const { toggle: toggleFullscreen } = useFullscreen()

  useEffect(() => {
    const handler = () => setGame(getHashGame())
    window.addEventListener('hashchange', handler)
    return () => window.removeEventListener('hashchange', handler)
  }, [])

  useEffect(() => { window.scrollTo(0, 0) }, [game])

  useHotkeys({ f: toggleFullscreen, F: toggleFullscreen })

  const goHome = () => { window.location.hash = '' }

  if (game === 'whoami') return <WhoAmIApp onBack={goHome} />
  if (game === 'pickme') return <PickMeApp onBack={goHome} />
  return <Landing />
}

function Landing() {
  const { teams, setOpen } = useScoreboard()
  const roundCount = ALL_ROUNDS.length + MY_ROUNDS.length

  return (
    <>
      <TopBar />
      <main className="page landing">
        <section className="landing__hero">
          <p className="eyebrow">A party game for people with opinions</p>
          <h1 className="display">Nation Wants<br />to <span className="hl">Guess</span></h1>
          <p className="lede">Two games inspired by the comedy panel show. Built for one big screen, a host, and a very loud room.</p>
        </section>

        <section className="game-cards" aria-label="Choose a game">
          <a className="game-card game-card--marquee" href="#whoami">
            <span className="game-card__tag">{roundCount} rounds · clue by clue</span>
            <h2 className="game-card__title">Who Am I?</h2>
            <p className="game-card__desc">Cryptic clues about famous people, revealed one at a time. The earlier you guess, the more points you get.</p>
            <span className="game-card__cta">Play <Icon name="arrowRight" size={20} /></span>
          </a>
          <a className="game-card game-card--coral" href="#pickme">
            <span className="game-card__tag">{PICKME_EPISODES.length} episodes · trivia & traps</span>
            <h2 className="game-card__title">Pick Me Behaviour</h2>
            <p className="game-card__desc">Pick a category, get a question. Some are trivia, some are traps that cost you points just for clicking.</p>
            <span className="game-card__cta">Play <Icon name="arrowRight" size={20} /></span>
          </a>
        </section>

        <section className="how" aria-labelledby="how-title">
          <h2 id="how-title" className="section-title">Game night in three steps</h2>
          <ol className="how__steps">
            <li className="how__step">
              <span className="how__n">1</span>
              <div>
                <p className="how__title">Put it on the big screen</p>
                <p className="muted">Cast this tab to a TV and press <Kbd>F</Kbd> for fullscreen.</p>
              </div>
            </li>
            <li className="how__step">
              <span className="how__n">2</span>
              <div>
                <p className="how__title">Split into teams</p>
                <p className="muted">
                  {teams.length > 0 ? `${teams.length} teams ready. ` : 'Scores are saved on this device. '}
                  <button className="link-btn" onClick={() => setOpen(true)}>
                    {teams.length > 0 ? 'Edit teams' : 'Set up teams'}
                  </button>
                </p>
              </div>
            </li>
            <li className="how__step">
              <span className="how__n">3</span>
              <div>
                <p className="how__title">Host drives, room shouts</p>
                <p className="muted"><Kbd>→</Kbd> next clue, <Kbd>R</Kbd> reveal, <Kbd>T</Kbd> pause timer, <Kbd>Esc</Kbd> back.</p>
              </div>
            </li>
          </ol>
        </section>

        <footer className="site-foot">
          Inspired by <a href="https://www.youtube.com/@GursimranKhamba" target="_blank" rel="noreferrer">Nation Wants to Guess</a> by Gursimran Khamba ·{' '}
          <a href="https://github.com/kalashjain1010/who_am_i" target="_blank" rel="noreferrer">Source on GitHub</a>
        </footer>
      </main>
    </>
  )
}
