import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EXAMS, CATEGORIES, testsFor, findTest } from '../data/exams.js'
import ExamLogo from '../components/ExamLogo.jsx'
import { useProfile } from '../lib/profile.js'
import { accent } from '../data/themes.js'
import { getAttempts, getProgress } from '../lib/storage.js'

export default function Dashboard() {
  const profile = useProfile()
  const [category, setCategory] = useState('All')
  const attempts = getAttempts().filter((a) => findTest(a.testId))
  const average = attempts.length
    ? Math.round(attempts.reduce((sum, a) => sum + a.result.accuracy, 0) / attempts.length)
    : 0

  return (
    <main className="container wide">
      <div className="welcome">
        <div>
          <h2>{attempts.length ? 'Keep going' : 'Welcome'}, {profile.first || 'Yodha'}</h2>
          <p>{attempts.length ? 'Every mock makes the real exam easier.' : 'Take your first mock to start tracking progress.'}</p>
        </div>
        <Link className="slide-cta" to="/">Take a test →</Link>
      </div>
      <div className="tiles">
        {[['📝', 'Tests taken', attempts.length], ['🎯', 'Average accuracy', `${average}%`],
          ['🏆', 'Best accuracy', `${Math.max(0, ...attempts.map((a) => a.result.accuracy))}%`],
          ['⏳', 'In progress', EXAMS.flatMap(testsFor).filter((t) => getProgress(t.id)).length]].map(([icon, label, value]) => (
          <div key={label} className="card"><span className="icon">{icon}</span><b>{value}</b><p className="muted">{label}</p></div>
        ))}
      </div>

      <h3>My results</h3>
      {!attempts.length && (
        <div className="card row">
          <p>No attempts yet. See what a result looks like.</p>
          <Link className="btn" to="/result/sample">View sample result</Link>
        </div>
      )}
      <div className="cards-grid">
      {attempts.map((a) => {
        const test = findTest(a.testId)
        return (
          <div key={a.id} className="card row">
            <div className="ring" style={{ '--p': a.result.accuracy }}><span>{a.result.accuracy}%</span></div>
            <div className="grow">
              <h3>{test.exam.name}: {test.title}</h3>
              <p className="muted">{new Date(a.date).toLocaleString()} · {a.result.score}/{a.result.maxScore}</p>
            </div>
            <Link className="btn ghost" to={`/result/${a.id}`}>View result</Link>
          </div>
        )
      })}
      </div>

      <h3>All test patterns</h3>
      <p className="muted">These are PrepYodha practice patterns, not official exam patterns. Tap an exam to open it.</p>
      <div className="chips">
        {CATEGORIES.map((c) => (
          <button key={c} className={c === category ? 'chip active' : 'chip'} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>
      <div className="cards-grid patterns">
      {EXAMS.filter((e) => category === 'All' || e.category === category).map((exam) => (
        <details key={exam.id} className="card pattern" style={accent(exam.category)}>
          <summary><ExamLogo exam={exam} size={18} /> <strong>{exam.name}</strong> <span className="muted">+{exam.marks} / −{exam.negative}</span></summary>
          <div className="scroll">
            <table>
              <thead><tr><th>Test</th><th>Questions</th><th>Marks</th><th>Minutes</th><th /></tr></thead>
              <tbody>
                {testsFor(exam).map((t) => {
                  const done = attempts.find((a) => a.testId === t.id)
                  return (
                    <tr key={t.id}>
                      <td>{t.title}</td>
                      <td>{t.questions.length}</td>
                      <td>{t.questions.length * exam.marks}</td>
                      <td>{t.minutes}</td>
                      <td>
                        <Link to={`/test/${t.id}`}>{getProgress(t.id) ? 'Resume' : done ? 'Retake' : 'Start'}</Link>
                        {done && <> · <Link to={`/result/${done.id}`}>Result</Link></>}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </details>
      ))}
      </div>
    </main>
  )
}
