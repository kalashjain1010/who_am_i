import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { ALL_ROUNDS, MY_ROUNDS } from './data.js'
import { useLocalStorage } from './useLocalStorage.js'
import Confetti from './Confetti.jsx'
import Home from './Home.jsx'
import Game from './Game.jsx'
import Answer from './Answer.jsx'
import PhotoReveal from './PhotoReveal.jsx'

const ROUNDS = [...ALL_ROUNDS, ...MY_ROUNDS]

function roundFromHash() {
  const m = window.location.hash.match(/^#whoami\/(\d+)/)
  const n = m ? Number(m[1]) : NaN
  return n >= 1 && n <= ROUNDS.length ? n - 1 : null
}

const startPhase = (idx, mode) => (idx == null ? null : mode === 'audience' ? 'photo' : 'game')

export default function WhoAmIApp({ onBack }) {
  const [mode, setMode] = useLocalStorage('wai_mode', 'quiz')
  const [timerSecs, setTimerSecs] = useLocalStorage('wai_timer', 0)
  const [completedList, setCompletedList] = useLocalStorage('wai_completed', [])
  const completed = useMemo(() => new Set(completedList), [completedList])

  const [roundIdx, setRoundIdx] = useState(roundFromHash)
  const [phase, setPhase] = useState(() => startPhase(roundFromHash(), mode))
  const [revealed, setRevealed] = useState(1)
  const [confetti, setConfetti] = useState(false)

  const modeRef = useRef(mode)
  modeRef.current = mode

  useEffect(() => {
    const sync = () => {
      const idx = roundFromHash()
      setRoundIdx(idx)
      setPhase(startPhase(idx, modeRef.current))
      setRevealed(1)
      setConfetti(false)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const openRound = useCallback((idx) => { window.location.hash = `whoami/${idx + 1}` }, [])
  const goList = useCallback(() => { window.location.hash = 'whoami' }, [])

  const randomRound = useCallback(() => {
    const all = ROUNDS.map((_, i) => i)
    const unplayed = all.filter(i => !completed.has(i))
    const pool = unplayed.length ? unplayed : all
    openRound(pool[Math.floor(Math.random() * pool.length)])
  }, [completed, openRound])

  const reveal = useCallback(() => {
    setCompletedList(list => (list.includes(roundIdx) ? list : [...list, roundIdx]))
    setConfetti(true)
    setPhase('answer')
    window.scrollTo(0, 0)
  }, [roundIdx, setCompletedList])

  const nextRound = useCallback(() => {
    if (roundIdx + 1 < ROUNDS.length) openRound(roundIdx + 1)
    else goList()
  }, [roundIdx, openRound, goList])

  if (roundIdx == null) {
    return (
      <Home
        rounds={ROUNDS}
        showRoundsCount={ALL_ROUNDS.length}
        completed={completed}
        mode={mode}
        onModeChange={setMode}
        onSelect={openRound}
        onRandom={randomRound}
        onResetProgress={() => setCompletedList([])}
        onBack={onBack}
      />
    )
  }

  const round = ROUNDS[roundIdx]
  return (
    <>
      <Confetti active={confetti} />
      {phase === 'photo' && (
        <PhotoReveal round={round} onStart={() => setPhase('game')} onBack={goList} />
      )}
      {phase === 'game' && (
        <Game
          round={round}
          revealed={revealed}
          mode={mode}
          timerSecs={timerSecs}
          onTimerChange={setTimerSecs}
          onNext={() => setRevealed(r => Math.min(r + 1, round.clues.length))}
          onReveal={reveal}
          onBack={goList}
        />
      )}
      {phase === 'answer' && (
        <Answer
          round={round}
          revealed={revealed}
          onNext={nextRound}
          onHome={goList}
          isLast={roundIdx + 1 >= ROUNDS.length}
        />
      )}
    </>
  )
}
