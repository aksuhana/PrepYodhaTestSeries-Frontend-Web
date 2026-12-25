import test from 'node:test'
import assert from 'node:assert/strict'
import { tierFor, nextTier, scorePct, pickQuote, focusPlan, marksLedger, TIERS } from '../src/lib/analysis.js'
import { scoreTest } from '../src/lib/score.js'
import { findTest } from '../src/data/exams.js'

const attemptFor = (t, answers, extra = {}) => ({ answers, seconds: 120, result: scoreTest(t.questions, answers, t.exam), ...extra })

test('rank follows score percentage', () => {
  assert.equal(tierFor(0).name, 'Recruit')
  assert.equal(tierFor(24).name, 'Recruit')
  assert.equal(tierFor(25).name, 'Fighter')
  assert.equal(tierFor(64).name, 'Warrior')
  assert.equal(tierFor(85).name, 'Yodha')
  assert.equal(nextTier(60).name, 'Commander')
  assert.equal(nextTier(60).needed, 5)
  assert.equal(nextTier(99), null)
  assert.equal(scorePct({ score: -3, maxScore: 40 }), 0)
})

test('every rank has quotes and the pick is stable', () => {
  for (const t of TIERS) { const q = pickQuote(t.name, 'abc'); assert.ok(q.en.length > 10 && q.hi.length > 10) }
  assert.deepEqual(pickQuote('Warrior', '42'), pickQuote('Warrior', '42'))
})

test('focus plan points at the weakest subject and the marks lost', () => {
  const t = findTest('ssc-cgl--full')
  const answers = {}
  t.questions.forEach((q) => { answers[q.id] = q.subject === 'Maths' ? (q.answer + 1) % 4 : q.answer })
  const plan = focusPlan(t, attemptFor(t, answers))
  assert.equal(plan[0].level, 'high')
  assert.match(plan[0].title, /Maths/)
  assert.ok(plan.some((p) => p.title.includes('Wrong answers cost')))
  assert.deepEqual(marksLedger(t, attemptFor(t, answers).result), { earned: 30, penalty: 2.5, left: 0, wrongPotential: 10 })
})

test('skipping is flagged hard when there is no negative marking', () => {
  const t = findTest('ctet--full')
  const plan = focusPlan(t, attemptFor(t, {}))
  assert.equal(plan.find((p) => p.title.includes('skipped')).level, 'high')
})

test('slow wrong and rushed wrong answers use the recorded times', () => {
  const t = findTest('ssc-cgl--maths')
  const [a, b, c, d, e] = t.questions
  const answers = { [a.id]: (a.answer + 1) % 4, [b.id]: (b.answer + 1) % 4, [c.id]: c.answer, [d.id]: d.answer, [e.id]: e.answer }
  const times = { [a.id]: 90, [b.id]: 3, [c.id]: 20, [d.id]: 20, [e.id]: 20 }
  const text = focusPlan(t, attemptFor(t, answers, { times })).map((p) => p.title).join('|')
  assert.match(text, /Time spent, marks lost/)
  assert.match(text, /Rushed answers/)
})

test('a perfect paper gets a clean-paper note', () => {
  const t = findTest('ssc-cgl--maths')
  const answers = Object.fromEntries(t.questions.map((q) => [q.id, q.answer]))
  assert.equal(focusPlan(t, attemptFor(t, answers)).at(-1).title, 'Clean paper')
})
