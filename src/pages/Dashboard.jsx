import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EXAMS, CATEGORIES, testsFor, findTest } from '../data/exams.js'
import ExamLogo from '../components/ExamLogo.jsx'
import { useLang } from '../i18n/LangContext.jsx'
import { pair } from '../i18n/translate.js'
import { useProfile } from '../lib/profile.js'
import { accent } from '../data/themes.js'
import { getAttempts, getProgress } from '../lib/storage.js'

export default function Dashboard() {
  const profile = useProfile()
  const { t, name, title, word } = useLang()
  const [category, setCategory] = useState('All')
  const attempts = getAttempts().filter((a) => findTest(a.testId))
  const average = attempts.length
    ? Math.round(attempts.reduce((sum, a) => sum + a.result.accuracy, 0) / attempts.length)
    : 0
  const who = profile.first || pair('Yodha')

  return (
    <main className="container wide">
      <div className="welcome">
        <div>
          <h2>{attempts.length ? t('Keep going, {name}', { name: who }) : t('Welcome, {name}', { name: who })}</h2>
          <p>{attempts.length ? t('Every mock makes the real exam easier.') : t('Take your first mock to start tracking progress.')}</p>
        </div>
        <Link className="slide-cta" to="/">{t('Take a test')} →</Link>
      </div>
      <div className="tiles">
        {[['📝', 'Tests taken', attempts.length], ['🎯', 'Average accuracy', `${average}%`],
          ['🏆', 'Best accuracy', `${Math.max(0, ...attempts.map((a) => a.result.accuracy))}%`],
          ['⏳', 'In progress', EXAMS.flatMap(testsFor).filter((x) => getProgress(x.id)).length]].map(([icon, label, value]) => (
          <div key={label} className="card"><span className="icon">{icon}</span><b>{value}</b><p className="muted">{t(label)}</p></div>
        ))}
      </div>

      <h3>{t('My results')}</h3>
      {!attempts.length && (
        <div className="card row">
          <p>{t('No attempts yet. See what a result looks like.')}</p>
          <Link className="btn" to="/result/sample">{t('View sample result')}</Link>
        </div>
      )}
      <div className="cards-grid">
      {attempts.map((a) => {
        const test = findTest(a.testId)
        return (
          <div key={a.id} className="card row">
            <div className="ring" style={{ '--p': a.result.accuracy }}><span>{a.result.accuracy}%</span></div>
            <div className="grow">
              <h3>{name(test.exam)}: {title(test)}</h3>
              <p className="muted">{new Date(a.date).toLocaleString()} · {a.result.score}/{a.result.maxScore}</p>
            </div>
            <Link className="btn ghost" to={`/result/${a.id}`}>{t('View result')}</Link>
          </div>
        )
      })}
      </div>

      <h3>{t('All test patterns')}</h3>
      <p className="muted">{t('These are PrepYodha practice patterns, not official exam patterns. Tap an exam to open it.')}</p>
      <div className="chips">
        {CATEGORIES.map((c) => (
          <button key={c} className={c === category ? 'chip active' : 'chip'} onClick={() => setCategory(c)}>{word(c)}</button>
        ))}
      </div>
      <div className="cards-grid patterns">
      {EXAMS.filter((e) => category === 'All' || e.category === category).map((exam) => (
        <details key={exam.id} className="card pattern" style={accent(exam.category)}>
          <summary><ExamLogo exam={exam} size={18} /> <strong>{name(exam)}</strong> <span className="muted">+{exam.marks} / −{exam.negative}</span></summary>
          <div className="scroll">
            <table>
              <thead><tr><th>{t('Test')}</th><th>{t('Questions')}</th><th>{t('Marks')}</th><th>{t('Minutes')}</th><th /></tr></thead>
              <tbody>
                {testsFor(exam).map((x) => {
                  const done = attempts.find((a) => a.testId === x.id)
                  return (
                    <tr key={x.id}>
                      <td>{title(x)}</td>
                      <td>{x.questions.length}</td>
                      <td>{x.questions.length * exam.marks}</td>
                      <td>{x.minutes}</td>
                      <td>
                        <Link to={`/test/${x.id}`}>{getProgress(x.id) ? t('Resume') : done ? t('Retake') : t('Start')}</Link>
                        {done && <> · <Link to={`/result/${done.id}`}>{t('Result')}</Link></>}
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
