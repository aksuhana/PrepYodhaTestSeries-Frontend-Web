import test from 'node:test'
import assert from 'node:assert/strict'
import { scoreTest } from '../src/lib/score.js'
import { EXAMS, testsFor, findTest } from '../src/data/exams.js'
import { QUESTIONS } from '../src/data/questions.js'

test('applies negative marking and counts skipped questions', () => {
  const qs = QUESTIONS.slice(0, 3)
  const r = scoreTest(qs, { [qs[0].id]: qs[0].answer, [qs[1].id]: (qs[1].answer + 1) % 4 }, { marks: 2, negative: 0.5 })
  assert.equal(r.score, 1.5)
  assert.deepEqual([r.correct, r.wrong, r.skipped, r.accuracy], [1, 1, 1, 50])
})

test('question bank is well formed', () => {
  assert.equal(new Set(QUESTIONS.map((q) => q.id)).size, QUESTIONS.length)
  for (const q of QUESTIONS) {
    assert.equal(new Set(q.options).size, 4, q.id)
    assert.ok(q.answer >= 0 && q.answer < 4, q.id)
  }
})

test('every listed test can be looked up by id', () => {
  for (const exam of EXAMS) for (const t of testsFor(exam)) assert.equal(findTest(t.id)?.title, t.title)
})
