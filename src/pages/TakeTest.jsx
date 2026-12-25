import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { findTest } from '../data/exams.js'
import { scoreTest } from '../lib/score.js'
import { Lx, LangSwitch, useLang } from '../i18n/LangContext.jsx'
import { getProgress, saveProgress, clearProgress, saveAttempt } from '../lib/storage.js'

const STATE_NAME = { answered: 'Answered', notanswered: 'Not answered', notvisited: 'Not visited', marked: 'Marked', 'marked answered': 'Marked' }
const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

// Consent is given in the start dialog on the exam page, so the test opens straight away.
const freshState = (test) => {
  const start = Date.now()
  return { startedAt: start, current: 0, answers: {}, marked: {}, visited: { [test.questions[0].id]: true }, times: {}, qStart: start }
}

// Adds the time spent on the current question since it was opened.
const bank = (s, at, test) => {
  const id = test.questions[s.current].id
  return { ...(s.times ?? {}), [id]: (s.times?.[id] ?? 0) + Math.max(0, at - (s.qStart ?? at)) / 1000 }
}

export default function TakeTest() {
  const { testId } = useParams()
  const { t, name, title, word } = useLang()
  const [test] = useState(() => findTest(testId))
  const location = useLocation()
  const [state, setState] = useState(() => getProgress(testId) ?? (location.state?.consented ? freshState(findTest(testId)) : null))
  const [now, setNow] = useState(Date.now())
  const [agreed, setAgreed] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const submitted = useRef(false)
  const navigate = useNavigate()

  const submit = useCallback(() => {
    if (submitted.current) return
    submitted.current = true
    const id = String(Date.now())
    const end = Math.min(Date.now(), state.startedAt + test.minutes * 60000)
    const times = Object.fromEntries(Object.entries(bank(state, end, test)).map(([k, v]) => [k, Math.round(v)]))
    saveAttempt({
      id,
      testId,
      date: new Date().toISOString(),
      answers: state.answers,
      times,
      seconds: Math.min(test.minutes * 60, Math.round((Date.now() - state.startedAt) / 1000)),
      result: scoreTest(test.questions, state.answers, test.exam),
    })
    clearProgress(testId)
    navigate(`/result/${id}`, { replace: true })
  }, [state, test, testId, navigate])

  // The timer is derived from the start time, so a page refresh cannot reset it.
  const total = test ? test.minutes * 60 : 0
  const left = state && test ? Math.max(0, Math.ceil((state.startedAt + total * 1000 - now) / 1000)) : null

  useEffect(() => {
    if (!state) return
    saveProgress(testId, state)
    const timer = setInterval(() => setNow(Date.now()), 500)
    return () => { clearInterval(timer) }
  }, [state, testId])

  useEffect(() => { if (left === 0) submit() }, [left, submit])

  // Warn before a refresh or tab close while a test is running.
  const running = Boolean(state) && !submitted.current
  useEffect(() => {
    if (!running) return
    const warn = (e) => { e.preventDefault() }
    window.addEventListener('beforeunload', warn)
    return () => { window.removeEventListener('beforeunload', warn) }
  }, [running])

  const goTo = useCallback((i) => setState((s) => {
    const n = test.questions.length
    const next = Math.min(n - 1, Math.max(0, i))
    const at = Date.now()
    return { ...s, current: next, times: bank(s, at, test), qStart: at, visited: { ...s.visited, [test.questions[next].id]: true } }
  }), [test])

  const select = useCallback((i) => setState((s) => {
    const id = test.questions[s.current].id
    return { ...s, answers: { ...s.answers, [id]: i } }
  }), [test])

  const clear = useCallback(() => setState((s) => {
    const rest = { ...s.answers }
    delete rest[test.questions[s.current].id]
    return { ...s, answers: rest }
  }), [test])

  const toggleMark = useCallback(() => setState((s) => {
    const id = test.questions[s.current].id
    return { ...s, marked: { ...s.marked, [id]: !s.marked[id] } }
  }), [test])

  const markAndNext = () => { setState((s) => {
    const id = test.questions[s.current].id
    return { ...s, marked: { ...s.marked, [id]: true } }
  }); goTo(state.current + 1) }

  // Keyboard: 1-4 or A-D choose, N/P move, M marks, C clears.
  useEffect(() => {
    if (!state || confirming) return
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return
      const k = e.key.toLowerCase()
      const opt = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : 'abcd'.indexOf(k)
      if (opt >= 0) select(opt)
      else if (k === 'n' || k === 'arrowright') goTo(state.current + 1)
      else if (k === 'p' || k === 'arrowleft') goTo(state.current - 1)
      else if (k === 'm') toggleMark()
      else if (k === 'c') clear()
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey) }
  }, [state, confirming, select, goTo, toggleMark, clear])

  useEffect(() => {
    if (!confirming) return
    const onKey = (e) => { if (e.key === 'Escape') setConfirming(false) }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey) }
  }, [confirming])

  if (!test) return <main className="container"><h2>{t('Test not found')}</h2></main>

  if (!state) {
    const sections = [...new Set(test.questions.map((q) => q.subject))]
    return (
      <main className="container narrow instructions">
        <div className="lang-pick"><span>{t('Test language')}</span><LangSwitch /></div>
        <p className="muted">{name(test.exam)}</p>
        <h2>{title(test)}</h2>
        <div className="facts">
          <div><b>{test.questions.length}</b>{t('questions')}</div>
          <div><b>{test.minutes}</b>{t('minutes')}</div>
          <div><b>{test.questions.length * test.exam.marks}</b>{t('total marks')}</div>
        </div>
        <div className="card">
          <h3>{t('Read before you begin')}</h3>
          <ul>
            <li>{t('Correct answer: +{a}. Wrong answer: −{b}. Unanswered: 0.', { a: test.exam.marks, b: test.exam.negative })}</li>
            <li>{t('Sections: {list}. You can move between questions freely.', { list: { en: sections.join(', '), hi: sections.map((n) => word(n)).join(', ') } })}</li>
            <li>{t('The test submits itself when the timer ends. Refreshing will not reset the timer.')}</li>
            <li>{t('Keyboard: 1–4 choose, N next, P previous, M mark, C clear.')}</li>
          </ul>
          <div className="legend">
            <span><i className="p answered" />{t('Answered')}</span><span><i className="p notanswered" />{t('Not answered')}</span>
            <span><i className="p notvisited" />{t('Not visited')}</span><span><i className="p marked" />{t('Marked for review')}</span>
          </div>
        </div>
        <label className="agree"><input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} /> {t('I have read the instructions.')}</label>
        <button className="btn" disabled={!agreed} onClick={() => {
          const fresh = freshState(test)
          setNow(fresh.startedAt)
          setState(fresh)
        }}>{t('Start test')}</button>{' '}
        <Link to={`/exam/${test.exam.id}`}>{t('Back')}</Link>
      </main>
    )
  }

  const { current, answers, marked, visited } = state
  const question = test.questions[current]
  const sections = [...new Set(test.questions.map((q) => q.subject))]
  const isLast = current === test.questions.length - 1

  const kind = (q) => {
    const a = answers[q.id] !== undefined
    return marked[q.id] ? (a ? 'marked answered' : 'marked') : a ? 'answered' : visited[q.id] ? 'notanswered' : 'notvisited'
  }
  const count = (fn) => test.questions.filter(fn).length
  const counts = {
    answered: count((q) => answers[q.id] !== undefined),
    marked: count((q) => marked[q.id]),
    notanswered: count((q) => visited[q.id] && answers[q.id] === undefined),
    notvisited: count((q) => !visited[q.id]),
  }
  const used = 1 - left / total

  const palette = (
    <>
      {sections.map((sec) => (
        <div key={sec}>
          {sections.length > 1 && <p className="muted pal-title">{word(sec)}</p>}
          <div className="pal">
            {test.questions.map((q, i) => q.subject === sec && (
              <button key={q.id} className={`${kind(q)}${i === current ? ' current' : ''}`}
                aria-label={t('Question {n}, {state}', { n: i + 1, state: t(STATE_NAME[kind(q)]) })} onClick={() => { goTo(i); setPaletteOpen(false) }}>{i + 1}</button>
            ))}
          </div>
        </div>
      ))}
      <div className="legend stack">
        <span><i className="p answered" />{t('Answered')} ({counts.answered})</span>
        <span><i className="p notanswered" />{t('Not answered')} ({counts.notanswered})</span>
        <span><i className="p notvisited" />{t('Not visited')} ({counts.notvisited})</span>
        <span><i className="p marked" />{t('Marked')} ({counts.marked})</span>
      </div>
    </>
  )

  return (
    <div className="t-page">
      <header className="t-bar">
        <div className="t-title"><b>{name(test.exam)}</b><span>{title(test)}</span></div>
        <LangSwitch compact />
        <div className={left < 60 ? 'clock-box low' : 'clock-box'} role="timer">
          <span>{t('Time left')}</span><b>{fmt(left)}</b>
        </div>
        <button className="btn submit-top" onClick={() => setConfirming(true)}>{t('Submit')}</button>
        <div className="t-progress"><div style={{ width: `${used * 100}%` }} /></div>
      </header>

      {sections.length > 1 && (
        <nav className="t-sections" aria-label={t('Sections')}>
          {sections.map((sec) => (
            <button key={sec} className={question.subject === sec ? 'on' : ''}
              onClick={() => goTo(test.questions.findIndex((q) => q.subject === sec))}>{word(sec)}</button>
          ))}
        </nav>
      )}

      <div className="t-body">
        <section className="t-question">
          <div className="q-head">
            <span className="q-no"><small>{t('Question')}</small><b>{String(current + 1).padStart(2, '0')}</b><i>/ {test.questions.length}</i></span>
            <span className="q-subject">{word(question.subject)}</span>
            <span className="q-marks">
              <span className="mk plus"><b>+{test.exam.marks}</b>{t('correct')}</span>
              <span className="mk minus"><b>−{test.exam.negative}</b>{t('wrong')}</span>
            </span>
          </div>
          <h3 className="q-text"><Lx en={question.text} hi={question.hi.text} /></h3>
          <div className="opts" role="radiogroup" aria-label={t('Options')}>
            {question.options.map((opt, i) => (
              <button key={opt} role="radio" aria-checked={answers[question.id] === i}
                className={answers[question.id] === i ? `opt picked l${i}` : `opt l${i}`} onClick={() => select(i)}>
                <i>{'ABCD'[i]}</i><span><Lx en={opt} hi={question.hi.options[i]} /></span><em aria-hidden="true">✓</em>
              </button>
            ))}
          </div>
          <div className="q-actions">
            <button className="btn ghost" onClick={() => goTo(current - 1)} disabled={current === 0}>← {t('Previous')}</button>
            <button className="btn ghost" onClick={toggleMark}>{marked[question.id] ? t('Unmark') : t('Mark for review')}</button>
            <button className="btn ghost" onClick={clear} disabled={answers[question.id] === undefined}>{t('Clear')}</button>
            <span className="grow" />
            {!isLast && <button className="btn ghost review" onClick={markAndNext}>{t('Mark & Next')}</button>}
            {isLast
              ? <button className="btn" onClick={() => setConfirming(true)}>{t('Review & Submit')}</button>
              : <button className="btn" onClick={() => goTo(current + 1)}>{t('Save & Next')} →</button>}
          </div>
        </section>

        <aside className="t-palette">
          <div className="t-palette-card"><div className="pal-head"><b>{counts.answered}<span>/{test.questions.length}</span></b><span>{t('answered')}</span><div className="pal-bar"><div style={{ width: `${(counts.answered / test.questions.length) * 100}%` }} /></div></div>{palette}</div>
        </aside>
      </div>

      <button className="pal-toggle" onClick={() => setPaletteOpen(true)}>
        {t('Questions')} · {t('{a}/{b} answered', { a: counts.answered, b: test.questions.length })}
      </button>
      {paletteOpen && (
        <div className="sheet" onClick={() => setPaletteOpen(false)}>
          <div className="sheet-body" onClick={(e) => e.stopPropagation()}>
            <div className="row"><h3>{t('Question palette')}</h3><button className="btn ghost" onClick={() => setPaletteOpen(false)}>{t('Close')}</button></div>
            {palette}
          </div>
        </div>
      )}

      {confirming && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={t('Submit test')} onClick={() => setConfirming(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>{t('Submit your test?')}</h3>
            <div className="facts">
              <div><b>{counts.answered}</b>{t('answered')}</div>
              <div><b>{test.questions.length - counts.answered}</b>{t('unanswered')}</div>
              <div><b>{counts.marked}</b>{t('marked')}</div>
            </div>
            <p className="muted">{t('Time left {time}. You cannot change answers after submitting.', { time: fmt(left) })}</p>
            <div className="q-actions">
              <button className="btn ghost" autoFocus onClick={() => setConfirming(false)}>{t('Back to test')}</button>
              <span className="grow" />
              <button className="btn" onClick={submit}>{t('Yes, submit')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
