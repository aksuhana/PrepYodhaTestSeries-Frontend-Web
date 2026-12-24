import { useState } from 'react'
import { EXAMS } from '../data/exams.js'

export default function Calculator() {
  const [v, setV] = useState({ correct: 0, wrong: 0, marks: 1, negative: 0.25 })
  const score = Math.round((v.correct * v.marks - v.wrong * v.negative) * 100) / 100
  const fields = [['correct', 'Correct answers'], ['wrong', 'Wrong answers'], ['marks', 'Marks per correct'], ['negative', 'Penalty per wrong']]

  return (
    <main className="container narrow">
      <h2>Marks calculator</h2>
      <p className="muted">Works for any exam. Enter the marking scheme from your official notification.</p>
      <div className="card">
        <label className="field">Fill from a PrepYodha practice pattern
          <select defaultValue="" onChange={(e) => {
            const exam = EXAMS.find((x) => x.id === e.target.value)
            if (exam) setV({ ...v, marks: exam.marks, negative: exam.negative })
          }}>
            <option value="">Custom</option>
            {EXAMS.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
          </select>
        </label>
        {fields.map(([key, label]) => (
          <label key={key} className="field">{label}
            <input type="number" min="0" step="any" value={v[key]}
              onChange={(e) => setV({ ...v, [key]: e.target.value === '' ? '' : Math.max(0, Number(e.target.value)) })} />
          </label>
        ))}
        <p className="big">Score: <b>{score}</b></p>
      </div>
    </main>
  )
}
