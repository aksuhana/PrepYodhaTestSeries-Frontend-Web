// answers: { [questionId]: optionIndex }
export function scoreTest(questions, answers, { marks, negative }) {
  let correct = 0
  let wrong = 0
  const subjects = {}
  for (const q of questions) {
    const s = (subjects[q.subject] ??= { correct: 0, wrong: 0, total: 0 })
    s.total++
    const picked = answers[q.id]
    if (picked === undefined) continue
    if (picked === q.answer) { correct++; s.correct++ }
    else { wrong++; s.wrong++ }
  }
  const attempted = correct + wrong
  return {
    correct,
    wrong,
    skipped: questions.length - attempted,
    score: Math.round((correct * marks - wrong * negative) * 100) / 100,
    maxScore: questions.length * marks,
    accuracy: attempted ? Math.round((correct / attempted) * 100) : 0,
    subjects,
  }
}
