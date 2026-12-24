import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { QUESTIONS } from '../data/questions.js'

const SUBJECTS = ['All subjects', ...new Set(QUESTIONS.map((q) => q.subject))]

export default function Practice() {
  const wanted = useSearchParams()[0].get('subject')
  const [subject, setSubject] = useState(SUBJECTS.includes(wanted) ? wanted : SUBJECTS[0])
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const pool = QUESTIONS.filter((q) => subject === SUBJECTS[0] || q.subject === subject)
  const q = pool[index % pool.length]
  const done = picked !== null

  return (
    <main className="container narrow">
      <h2>Subject practice</h2>
      <p className="muted">Untimed. Pick a subject and see the explanation after each answer.</p>
      <div className="chips">
        {SUBJECTS.map((s) => (
          <button key={s} className={s === subject ? 'chip active' : 'chip'}
            onClick={() => { setSubject(s); setIndex(0); setPicked(null) }}>{s}</button>
        ))}
      </div>
      <div className="card">
        <p className="muted">{q.subject} · {(index % pool.length) + 1} of {pool.length}</p>
        <h3>{q.text}</h3>
        {q.options.map((opt, i) => (
          <button key={opt} disabled={done} onClick={() => setPicked(i)}
            className={`option choice ${!done ? '' : i === q.answer ? 'right' : i === picked ? 'wrong' : ''}`}>{opt}</button>
        ))}
        <div aria-live="polite">
          {done && <p><b>{picked === q.answer ? 'Correct.' : 'Not quite.'}</b> {q.explanation}</p>}
        </div>
        <button className="btn" onClick={() => { setIndex(index + 1); setPicked(null) }}>{done ? 'Next' : 'Skip'}</button>
      </div>
    </main>
  )
}
