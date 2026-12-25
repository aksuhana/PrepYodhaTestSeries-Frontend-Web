import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ExamLogo from '../components/ExamLogo.jsx'
import StartModal from '../components/StartModal.jsx'
import { findExam, testsFor } from '../data/exams.js'
import { accent } from '../data/themes.js'
import { useLang } from '../i18n/LangContext.jsx'
import { pair } from '../i18n/translate.js'
import { getAttempts } from '../lib/storage.js'
import { testStatus } from '../lib/stats.js'

const FILTERS = [['all', 'All'], ['full', 'Full mocks'], ['sectional', 'Sectional'], ['new', 'Not attempted'], ['progress', 'In progress'], ['done', 'Completed']]
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export default function Exam() {
  const exam = findExam(useParams().examId)
  const { t, name, title, kind, word } = useLang()
  const [filter, setFilter] = useState('all')
  const [starting, setStarting] = useState(null)
  if (!exam) return <main className="container"><h2>{t('Exam not found')}</h2></main>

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
  const stateLabel = { new: 'New', progress: 'In progress', done: 'Completed' }

  return (
    <main className="container" style={accent(exam.category)}>
      <section className="ex-hero">
        <span className="ex-logo"><ExamLogo exam={exam} size={44} /></span>
        <div className="grow">
          <p>{word(exam.category)}</p>
          <h2>{t('{exam} Test Series', { exam: pair(exam.name, exam.hi) })}</h2>
          <p><span className="plus">+{exam.marks}</span> {t('correct')} · <span className="minus">−{exam.negative}</span> {t('wrong')} {t('(practice values)')}</p>
        </div>
        <div className="ex-stats">
          {stats.map(([icon, value, label]) => <div key={label}><span>{icon}</span><b>{value}</b>{t(label)}</div>)}
        </div>
      </section>

      <div className="chips">
        {FILTERS.map(([id, label]) => (
          <button key={id} className={id === filter ? 'chip active' : 'chip'} onClick={() => setFilter(id)}>{t(label)}</button>
        ))}
      </div>

      <div className="test-grid">
        {shown.map(({ test, st }) => (
          <article key={test.id} className={`tcard ${st.state}`}>
            <div className="tcard-top">
              <span className="t-icon">{test.icon}</span>
              <span className={`badge-s ${st.state}`}>{t(stateLabel[st.state])}</span>
            </div>
            <h3>{title(test)}</h3>
            <p className="meta">
              <span>❓ {t('{n} questions', { n: test.questions.length })}</span>
              <span>⏱ {t('{n} min', { n: test.minutes })}</span>
              <span>🏅 {t('{n} marks', { n: test.questions.length * exam.marks })}</span>
            </p>

            {st.state === 'new' && <p className="muted note">{t('Not attempted yet. All {n} questions pending.', { n: test.questions.length })}</p>}

            {st.state === 'progress' && (
              <div className="prog">
                <div className="bar"><div style={{ width: `${(st.live.answered / test.questions.length) * 100}%` }} /></div>
                <p>{t('{a} answered · {p} pending', { a: st.live.answered, p: st.live.pending })}</p>
                <p className="muted">{st.live.secondsLeft ? t('{time} left', { time: mmss(st.live.secondsLeft) }) : t('Time is up. Open to see your result.')}</p>
              </div>
            )}

            {st.state === 'done' && (
              <div className="last">
                <div className="ring" style={{ '--p': st.last.pct }}><span>{st.last.pct}%</span></div>
                <div>
                  <p><b>{st.last.result.score}</b>/{st.last.result.maxScore} · {t('{n}% accuracy', { n: st.last.result.accuracy })}</p>
                  <p className="muted">{t('{c} correct · {w} wrong · {s} skipped', { c: st.last.result.correct, w: st.last.result.wrong, s: st.last.result.skipped })}</p>
                  <p className="muted">{t('Last: {date} · Best {best}% · {n} attempts', { date: new Date(st.last.date).toLocaleDateString(), best: st.best, n: st.count })}</p>
                </div>
              </div>
            )}

            <div className="tcard-actions">
              {st.state === 'progress'
                ? <Link className="btn" to={`/test/${test.id}`}>{t('Resume')}</Link>
                : <button className="btn" onClick={() => setStarting(test)}>{st.state === 'done' ? t('Reattempt') : t('Start test')}</button>}
              {st.state === 'done' && <Link className="btn ghost" to={`/result/${st.last.id}`}>{t('View result')}</Link>}
            </div>
          </article>
        ))}
      </div>
      {!shown.length && <p className="muted center">{t('No tests in this view yet.')}</p>}
      {starting && <StartModal test={starting} onClose={() => setStarting(null)} />}
    </main>
  )
}
