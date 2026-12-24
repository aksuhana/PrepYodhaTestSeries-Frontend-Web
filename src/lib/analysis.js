// Pure functions behind the report: rank, quote, per-question outcomes and the "where to focus" advice.

export const TIERS = [
  { min: 85, name: 'Yodha', color: '#d97706', stars: 5 },
  { min: 65, name: 'Commander', color: '#7c3aed', stars: 4 },
  { min: 45, name: 'Warrior', color: '#2563eb', stars: 3 },
  { min: 25, name: 'Fighter', color: '#0ca678', stars: 2 },
  { min: 0, name: 'Recruit', color: '#6b7280', stars: 1 },
]

const QUOTES = {
  Yodha: ['Sharp, steady and ready. Now keep the edge.', 'This is exam-day form. Repeat it until it is a habit.', 'You earned this score. Next, make it consistent.'],
  Commander: ['You lead most of the battle. A few details decide the rest.', 'Close to the top. Fix the small leaks and you are there.', 'Strong paper. Your next gain is in the questions you skipped.'],
  Warrior: ['Half the fight is won. Study the mistakes and win the rest.', 'You know the basics. Now sharpen speed and accuracy.', 'Good ground covered. Every revision from here pays double.'],
  Fighter: ['You showed up and fought. That is how rank begins.', 'A start is a start. Read each solution and go again.', 'The gap is smaller than it looks. One topic at a time.'],
  Recruit: ['Every expert began here. Today you found what to learn.', 'A low score is a map, not a verdict. Follow the focus plan.', 'Begin with the solutions below. Tomorrow’s test will feel different.'],
}

export const scorePct = (r) => (r.maxScore ? Math.max(0, Math.round((r.score / r.maxScore) * 100)) : 0)
export const tierFor = (pct) => TIERS.find((t) => pct >= t.min)

export function nextTier(pct) {
  const i = TIERS.indexOf(tierFor(pct))
  return i > 0 ? { ...TIERS[i - 1], needed: TIERS[i - 1].min - pct } : null
}

export function pickQuote(tierName, seed) {
  const list = QUOTES[tierName]
  const n = [...String(seed)].reduce((sum, ch) => sum + ch.charCodeAt(0), 0)
  return list[n % list.length]
}

export function outcomes(questions, answers, times = {}) {
  return questions.map((q, i) => {
    const picked = answers[q.id]
    return {
      q, i, picked,
      status: picked === undefined ? 'skipped' : picked === q.answer ? 'correct' : 'wrong',
      time: times?.[q.id],
    }
  })
}

const marksText = (n) => { const v = Math.round(n * 100) / 100; return `${v} ${v === 1 ? 'mark' : 'marks'}` }
const LEVEL = { high: 0, medium: 1, good: 2 }

export function focusPlan(test, attempt) {
  const { exam } = test
  const r = attempt.result
  const rows = outcomes(test.questions, attempt.answers, attempt.times)
  const plan = []

  const subjects = Object.entries(r.subjects).map(([name, s]) => ({ name, ...s, rate: s.total ? s.correct / s.total : 0 }))
  const weakest = [...subjects].sort((a, b) => a.rate - b.rate)[0]
  const strongest = [...subjects].sort((a, b) => b.rate - a.rate)[0]
  if (weakest && weakest.rate < 0.6) {
    plan.push({
      level: weakest.rate < 0.4 ? 'high' : 'medium', icon: '🎯', title: `Strengthen ${weakest.name}`,
      text: weakest.correct + weakest.wrong === 0
        ? `You did not attempt any of the ${weakest.total} questions here. Start with the easiest ones.`
        : `Only ${weakest.correct} of ${weakest.total} correct. This is your biggest chance to gain marks.`,
      action: { label: `Practise ${weakest.name}`, to: `/practice?subject=${encodeURIComponent(weakest.name)}` },
    })
  }
  if (strongest && strongest.rate >= 0.8 && strongest.name !== weakest?.name) {
    plan.push({ level: 'good', icon: '💪', title: `${strongest.name} is your strength`, text: `${strongest.correct} of ${strongest.total} correct. Keep revising it lightly and protect these marks.` })
  }

  if (r.wrong > 0 && exam.negative > 0) {
    const breakEven = Math.round((exam.negative / (exam.marks + exam.negative)) * 100)
    plan.push({
      level: r.wrong * exam.negative >= exam.marks ? 'high' : 'medium', icon: '⚠️', title: 'Wrong answers cost marks',
      text: `${r.wrong} wrong answer${r.wrong > 1 ? 's' : ''} took away ${marksText(r.wrong * exam.negative)}. Guess only when you are at least ${breakEven}% sure.`,
    })
  }
  if (r.skipped > 0) {
    const worth = r.skipped * exam.marks
    plan.push({
      level: exam.negative === 0 ? 'high' : 'medium', icon: '⏭️', title: `${r.skipped} question${r.skipped > 1 ? 's' : ''} skipped`,
      text: exam.negative === 0
        ? `There is no penalty here, so attempt everything. Up to ${marksText(worth)} were left behind.`
        : `Up to ${marksText(worth)} were left behind. Come back to skipped questions and remove two options before deciding.`,
    })
  }

  if (rows.some((x) => x.time !== undefined)) {
    const timed = rows.filter((x) => x.time !== undefined)
    const avg = timed.reduce((sum, x) => sum + x.time, 0) / timed.length
    const slowWrong = timed.filter((x) => x.status === 'wrong' && x.time > avg * 1.5)
    const rushed = timed.filter((x) => x.status === 'wrong' && x.time < Math.min(15, avg * 0.5))
    if (slowWrong.length) {
      plan.push({ level: 'medium', icon: '🐢', title: 'Time spent, marks lost', text: `${slowWrong.map((x) => `Q${x.i + 1}`).join(', ')} took longer than average and were still wrong. In the exam, mark such questions and return later.` })
    }
    if (rushed.length) {
      plan.push({ level: 'medium', icon: '⚡', title: 'Rushed answers', text: `${rushed.map((x) => `Q${x.i + 1}`).join(', ')} were answered very quickly and missed. Read every option before choosing.` })
    }
  }
  const allowed = test.minutes * 60
  if (r.skipped > 0 && attempt.seconds < allowed * 0.6) {
    plan.push({ level: 'medium', icon: '⏳', title: 'You finished early', text: `You used ${attempt.seconds < 90 ? `${attempt.seconds} seconds` : `${Math.round(attempt.seconds / 60)} minutes`} of ${test.minutes} minutes while skipping questions. Use the spare time to attempt them.` })
  }

  if (!plan.length || (r.wrong === 0 && r.skipped === 0)) {
    plan.push({ level: 'good', icon: '🏆', title: 'Clean paper', text: 'No wrong answers and nothing skipped. Try a harder test next.' })
  }
  return plan.sort((a, b) => LEVEL[a.level] - LEVEL[b.level])
}

export function marksLedger(test, result) {
  const { marks, negative } = test.exam
  return {
    earned: result.correct * marks,
    penalty: Math.round(result.wrong * negative * 100) / 100,
    left: result.skipped * marks,
    wrongPotential: result.wrong * marks,
  }
}
