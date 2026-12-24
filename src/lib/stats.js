import { getAttempts, getProgress } from './storage.js'

// Per-test summary for the exam page: status, last and best result, and pending questions.
export function testStatus(test, attempts = getAttempts()) {
  const mine = attempts.filter((a) => a.testId === test.id) // newest first
  const progress = getProgress(test.id)
  const total = test.questions.length
  const pct = (a) => (a.result.maxScore ? Math.max(0, Math.round((a.result.score / a.result.maxScore) * 100)) : 0)

  let live = null
  if (progress) {
    const answered = Object.keys(progress.answers).length
    live = {
      answered,
      pending: total - answered,
      secondsLeft: Math.max(0, Math.ceil((progress.startedAt + test.minutes * 60000 - Date.now()) / 1000)),
    }
  }
  return {
    state: live ? 'progress' : mine.length ? 'done' : 'new',
    live,
    count: mine.length,
    last: mine[0] && { ...mine[0], pct: pct(mine[0]) },
    best: mine.length ? Math.max(...mine.map(pct)) : null,
  }
}
