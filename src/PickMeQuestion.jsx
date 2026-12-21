import { useState } from 'react'
import { TopBar, Kbd } from './ui.jsx'
import { AwardRow } from './scoreboard.jsx'
import { Icon } from './icons.jsx'
import { useHotkeys } from './useHotkeys.js'

const TRAP_OUTCOMES = {
  win: { icon: '🎉', title: 'Bonus!', msg: 'Smart pick. You win this one just for being bold enough to click it.' },
  lose: { icon: '💀', title: 'Trap!', msg: 'You fell for it. This category exists purely to punish the curious.' },
  neutral: { icon: '🃏', title: 'Plot twist', msg: 'There was never a real question here.' },
}

function trapOutcome(answer) {
  if (/^minus/i.test(answer)) return 'lose'
  if (answer.startsWith('+')) return 'win'
  return 'neutral'
}

function trapPoints(answer, outcome) {
  const n = Number(answer.match(/\d+/)?.[0] ?? 10)
  return outcome === 'lose' ? -n : n
}

export default function PickMeQuestion({ episode, category, onBack }) {
  const [selected, setSelected] = useState(null)
  const [revealed, setRevealed] = useState(false)

  const hasOptions = category.options?.length > 0
  const isTrap = category.isTrap
  const correctIdx = hasOptions ? category.options.indexOf(category.answer) : -1
  const isCorrect = correctIdx !== -1 && selected === correctIdx

  const choose = (idx) => {
    if (revealed) return
    setSelected(idx)
    setRevealed(true)
  }

  const letterKeys = {}
  if (!isTrap && hasOptions && !revealed) {
    category.options.forEach((_, i) => {
      const letter = String.fromCharCode(65 + i)
      letterKeys[letter] = () => choose(i)
      letterKeys[letter.toLowerCase()] = () => choose(i)
    })
  }
  useHotkeys({
    ...letterKeys,
    Escape: onBack,
    ...(!isTrap && !hasOptions && !revealed ? { Enter: () => setRevealed(true) } : {}),
  })

  let body
  if (isTrap) {
    const outcome = trapOutcome(category.answer)
    const { icon, title, msg } = TRAP_OUTCOMES[outcome]
    body = (
      <section className={`trap trap--${outcome}`}>
        <div className="trap__icon" aria-hidden="true">{icon}</div>
        <h1 className="trap__title">{title}</h1>
        <p className="trap__msg">{msg}</p>
        <p className="trap__explain">{category.explanation}</p>
        <AwardRow points={trapPoints(category.answer, outcome)} label="Who picked it?" />
      </section>
    )
  } else {
    body = (
      <>
        <h1 className="question">{category.question}</h1>

        {hasOptions && (
          <ol className="options">
            {category.options.map((opt, i) => {
              let state = ''
              if (revealed && i === correctIdx) state = ' is-correct'
              else if (revealed && i === selected) state = ' is-wrong'
              return (
                <li key={i}>
                  <button
                    className={`option${state}`} onClick={() => choose(i)} disabled={revealed}
                    aria-keyshortcuts={String.fromCharCode(65 + i)}
                  >
                    <span className="option__letter">{String.fromCharCode(65 + i)}</span>
                    <span className="option__text">{opt}</span>
                    {revealed && i === correctIdx && <Icon name="check" className="option__mark" />}
                    {revealed && i === selected && i !== correctIdx && <Icon name="x" className="option__mark" />}
                  </button>
                </li>
              )
            })}
          </ol>
        )}

        {!hasOptions && !revealed && (
          <button className="btn btn-reveal btn-lg question__reveal" onClick={() => setRevealed(true)}>
            Reveal answer <Kbd>Enter</Kbd>
          </button>
        )}

        {revealed && (
          <section className="answer-card" aria-live="polite">
            {hasOptions && correctIdx !== -1 && (
              <p className={`answer-card__result ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
                {isCorrect ? 'Correct!' : 'Wrong!'}
              </p>
            )}
            {hasOptions && correctIdx === -1 && (
              <p className="answer-card__result">Trick question — the answer isn't on the list</p>
            )}
            <p className="answer-card__answer"><span className="eyebrow">Answer</span>{category.answer}</p>
            <p className="answer-card__explain">{category.explanation}</p>
            <AwardRow points={10} label="Who got it?" />
          </section>
        )}
      </>
    )
  }

  return (
    <>
      <TopBar back={{ label: 'Categories', onClick: onBack, hotkey: true }} title={episode.label} />
      <main className="page page--narrow pm-question">
        <p className="eyebrow eyebrow--coral">{category.name}</p>
        {body}
        {(revealed || isTrap) && (
          <button className="btn btn-secondary btn-lg pm-question__back" onClick={onBack}>
            <Icon name="arrowLeft" size={18} /> Back to categories
          </button>
        )}
      </main>
    </>
  )
}
