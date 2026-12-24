import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ExamLogo from '../components/ExamLogo.jsx'
import StartModal from '../components/StartModal.jsx'
import { findExam, testsFor } from '../data/exams.js'
import { accent } from '../data/themes.js'
import { getAttempts } from '../lib/storage.js'
import { testStatus } from '../lib/stats.js'

const FILTERS = [['all', 'All'], ['full', 'Full mocks'], ['sectional', 'Sectional'], ['new', 'Not attempted'], ['progress', 'In progress'], ['done', 'Completed']]
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export default function Exam() {
  const exam = findExam(useParams().examId)
  const [filter, setFilter] = useState('all')
  const [starting, setStarting] = useState(null)
  if (!exam) return <main className="container"><h2>Exam not found</h2></main>

  const attempts = getAttempts()
  const rows = testsFor(exam).map((test) => ({ test, st: testStatus(test, attempts) }))
  const shown = rows.filter(({ test, st }) =>
    filter === 'all' || (filter === 'full' && test.kind === 'Full mock') ||
    (filter === 'sectional' && test.kind === 'Sectional') || st.state === filter)
  const done = rows.filter((r) => r.st.state !== 'new' && r.st.last)
  const avg = done.length ? Math.round(done.reduce((sum, r) => sum + r.st.last.pct, 0) / done.length) : null
  const stats = [
    ['📚', rows.length, 'tests'],
    ['✅', done.length, 'attempted'],
    ['⏳', rows.filter((r) => r.st.state === 'progress').length, 'in progress'],
    ['📈', avg === null ? '–' : `${avg}%`, 'average score'],
  ]

  return (
    <main className="container" style={accent(exam.category)}>
      <section className="ex-hero">
        <span className="ex-logo"><ExamLogo exam={exam} size={44} /></span>
        <div className="grow">
          <p>{exam.category}</p>
          <h2>{exam.name} Test Series</h2>
          <p><span className="plus">+{exam.marks}</span> correct · <span className="minus">−{exam.negative}</span> wrong (practice values)</p>
        </div>
        <div className="ex-stats">
          {stats.map(([icon, value, label]) => <div key={label}><span>{icon}</span><b>{value}</b>{label}</div>)}
        </div>
      </section>

      <div className="chips">
        {FILTERS.map(([id, label]) => (
          <button key={id} className={id === filter ? 'chip active' : 'chip'} onClick={() => setFilter(id)}>{label}</button>
        ))}
      </div>

      <div className="test-grid">
        {shown.map(({ test, st }) => (
          <article key={test.id} className={`tcard ${st.state}`}>
            <div className="tcard-top">
              <span className="t-icon">{test.icon}</span>
              <span className={`badge-s ${st.state}`}>{{ new: 'New', progress: 'In progress', done: 'Completed' }[st.state]}</span>
            </div>
            <h3>{test.title}</h3>
            <p className="meta"><span>❓ {test.questions.length} questions</span><span>⏱ {test.minutes} min</span><span>🏅 {test.questions.length * exam.marks} marks</span></p>

            {st.state === 'new' && <p className="muted note">Not attempted yet. All {test.questions.length} questions pending.</p>}

            {st.state === 'progress' && (
              <div className="prog">
                <div className="bar"><div style={{ width: `${(st.live.answered / test.questions.length) * 100}%` }} /></div>
                <p><b>{st.live.answered}</b> answered · <b>{st.live.pending}</b> pending</p>
                <p className="muted">{st.live.secondsLeft ? `${mmss(st.live.secondsLeft)} left` : 'Time is up. Open to see your result.'}</p>
              </div>
            )}

            {st.state === 'done' && (
              <div className="last">
                <div className="ring" style={{ '--p': st.last.pct }}><span>{st.last.pct}%</span></div>
                <div>
                  <p><b>{st.last.result.score}</b>/{st.last.result.maxScore} · {st.last.result.accuracy}% accuracy</p>
                  <p className="muted">{st.last.result.correct} correct · {st.last.result.wrong} wrong · {st.last.result.skipped} skipped</p>
                  <p className="muted">Last: {new Date(st.last.date).toLocaleDateString()} · Best {st.best}% · {st.count} attempt{st.count > 1 ? 's' : ''}</p>
                </div>
              </div>
            )}

            <div className="tcard-actions">
              {st.state === 'progress'
                ? <Link className="btn" to={`/test/${test.id}`}>Resume</Link>
                : <button className="btn" onClick={() => setStarting(test)}>{st.state === 'done' ? 'Reattempt' : 'Start test'}</button>}
              {st.state === 'done' && <Link className="btn ghost" to={`/result/${st.last.id}`}>View result</Link>}
            </div>
          </article>
        ))}
      </div>
      {!shown.length && <p className="muted center">No tests in this view yet.</p>}
      {starting && <StartModal test={starting} onClose={() => setStarting(null)} />}
    </main>
  )
}
