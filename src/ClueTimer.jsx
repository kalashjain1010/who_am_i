import { useEffect, useState } from 'react'
import { Icon } from './icons.jsx'
import { useHotkeys } from './useHotkeys.js'

const DURATIONS = [0, 15, 30, 60]

export default function ClueTimer({ duration, onDurationChange, resetKey }) {
  const [left, setLeft] = useState(duration)
  const [running, setRunning] = useState(duration > 0)

  useEffect(() => {
    setLeft(duration)
    setRunning(duration > 0)
  }, [duration, resetKey])

  useEffect(() => {
    if (!running || left <= 0) return
    const t = setTimeout(() => setLeft(s => s - 1), 1000)
    return () => clearTimeout(t)
  }, [running, left])

  useHotkeys({
    t: () => duration > 0 && setRunning(r => !r),
    T: () => duration > 0 && setRunning(r => !r),
  })

  const cycle = () => onDurationChange(DURATIONS[(DURATIONS.indexOf(duration) + 1) % DURATIONS.length])

  if (duration === 0) {
    return (
      <button className="timer timer--off" onClick={cycle} title="Add a countdown per clue">
        <Icon name="timer" size={18} /> Timer off
      </button>
    )
  }

  const done = left <= 0
  const pct = (left / duration) * 100
  return (
    <div className={`timer${done ? ' is-done' : ''}`} style={{ '--pct': `${pct}%` }}>
      <button
        className="timer__toggle" onClick={() => (done ? setLeft(duration) : setRunning(r => !r))}
        aria-keyshortcuts="T" aria-label={done ? 'Restart timer' : running ? 'Pause timer (T)' : 'Resume timer (T)'}
      >
        <Icon name={done ? 'timer' : running ? 'pause' : 'play'} size={16} />
        <span className="timer__time" aria-live={done ? 'assertive' : 'off'}>
          {done ? "Time's up!" : `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`}
        </span>
      </button>
      <button className="timer__len" onClick={cycle} title="Change timer length">{duration}s</button>
    </div>
  )
}
