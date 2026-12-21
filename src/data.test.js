import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ALL_ROUNDS, MY_ROUNDS } from './data.js'
import { PICKME_EPISODES } from './pickmeData.js'

for (const [label, rounds] of [['ALL_ROUNDS', ALL_ROUNDS], ['MY_ROUNDS', MY_ROUNDS]]) {
  test(`${label}: every round has an answer, a photo name and one explanation per clue`, () => {
    const numbers = new Set()
    for (const r of rounds) {
      assert.ok(r.answer?.trim(), `round ${r.n} has no answer`)
      assert.ok(r.wikiName?.trim(), `round ${r.n} has no wikiName`)
      assert.ok(r.clues.length >= 2, `round ${r.n} has fewer than 2 clues`)
      assert.equal(r.explains.length, r.clues.length, `round ${r.n}: ${r.clues.length} clues but ${r.explains.length} explanations`)
      assert.ok(!numbers.has(r.n), `duplicate round number ${r.n}`)
      numbers.add(r.n)
    }
  })
}

test('Pick Me: every question has an answer that matches one of its options', () => {
  for (const ep of PICKME_EPISODES) {
    assert.ok(ep.categories.length > 0, `${ep.label} has no categories`)
    for (const c of ep.categories) {
      const where = `${ep.label} / ${c.name}`
      assert.ok(c.answer?.trim(), `${where} has no answer`)
      assert.ok(c.explanation?.trim(), `${where} has no explanation`)
      if (c.isTrap) continue
      assert.ok(c.question?.trim(), `${where} has no question`)
      // joke answers may combine options ("Congress Party ad in print media"), but must still name one
      if (c.options.length) {
        assert.ok(c.options.some((o) => c.answer.includes(o)), `${where}: answer "${c.answer}" matches no option`)
      }
    }
  }
})
