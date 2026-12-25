import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { QUESTIONS } from '../data/questions.js'
import { Lx, useLang } from '../i18n/LangContext.jsx'

const ALL = 'All subjects'
const SUBJECTS = [ALL, ...new Set(QUESTIONS.map((q) => q.subject))]

export default function Practice() {
  const { t, word } = useLang()
  const wanted = useSearchParams()[0].get('subject')
  const [subject, setSubject] = useState(SUBJECTS.includes(wanted) ? wanted : ALL)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const pool = QUESTIONS.filter((q) => subject === ALL || q.subject === subject)
  const q = pool[index % pool.length]
  const done = picked !== null

  return (
    <main className="container narrow">
      <h2>{t('Subject practice')}</h2>
      <p className="muted">{t('Untimed. Pick a subject and see the explanation after each answer.')}</p>
      <div className="chips">
        {SUBJECTS.map((s) => (
          <button key={s} className={s === subject ? 'chip active' : 'chip'}
            onClick={() => { setSubject(s); setIndex(0); setPicked(null) }}>{word(s)}</button>
        ))}
      </div>
      <div className="card">
        <p className="muted">{word(q.subject)} · {t('{a} of {b}', { a: (index % pool.length) + 1, b: pool.length })}</p>
        <h3><Lx en={q.text} hi={q.hi.text} /></h3>
        {q.options.map((opt, i) => (
          <button key={opt} disabled={done} onClick={() => setPicked(i)}
            className={`option choice ${!done ? '' : i === q.answer ? 'right' : i === picked ? 'wrong' : ''}`}><Lx en={opt} hi={q.hi.options[i]} /></button>
        ))}
        <div aria-live="polite">
          {done && <p><b>{picked === q.answer ? t('Correct.') : t('Not quite.')}</b> <Lx en={q.explanation} hi={q.hi.explanation} /></p>}
        </div>
        <button className="btn" onClick={() => { setIndex(index + 1); setPicked(null) }}>{done ? t('Next') : t('Skip')}</button>
      </div>
    </main>
  )
}
