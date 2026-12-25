import { useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { findTest } from '../data/exams.js'
import { getAttempt } from '../lib/storage.js'
import { scoreTest } from '../lib/score.js'
import { focusPlan, marksLedger, nextTier, outcomes, pickQuote, scorePct, tierFor } from '../lib/analysis.js'
import PaperModal from '../components/PaperModal.jsx'
import PaperIcon from '../components/PaperIcons.jsx'
import Avatar from '../components/Avatar.jsx'
import { Lx, useLang } from '../i18n/LangContext.jsx'
import { mmss } from '../lib/format.js'
import { pair } from '../i18n/translate.js'
import usePointerParallax from '../lib/usePointerParallax.js'
import { openProfile, useProfile } from '../lib/profile.js'
import { COLORS, Donut, Mark, MarksField, RankBadge, ScoreRing, SubjectBars, TimeBars, Timeline } from '../components/Charts.jsx'

// A made-up attempt so new visitors can preview the report. It is never saved.
function sampleAttempt() {
  const test = findTest('ssc-cgl--full')
  const answers = {}
  const times = {}
  test.questions.forEach((q, i) => {
    times[q.id] = 14 + ((i * 17) % 38) + (i === 4 ? 55 : 0)
    if (i % 7 === 6) return
    answers[q.id] = i % 4 === 3 ? (q.answer + 1) % 4 : q.answer
  })
  const seconds = Object.values(times).reduce((a, b) => a + b, 0)
  return { id: 'sample', testId: test.id, seconds, times, answers, result: scoreTest(test.questions, answers, test.exam) }
}

const LABEL = { correct: 'Correct', wrong: 'Wrong', skipped: 'Skipped' }

export default function Result() {
  const { t, name, title, kind, word } = useLang()
  const { attemptId } = useParams()
  const attempt = useMemo(() => (attemptId === 'sample' ? sampleAttempt() : getAttempt(attemptId)), [attemptId])
  const [filter, setFilter] = useState('all')
  const [paper, setPaper] = useState(null)
  const profile = useProfile()
  const heroRef = useRef(null)
  usePointerParallax(heroRef)
  const test = attempt && findTest(attempt.testId)
  if (!test) return <main className="container"><h2>{t('Result not found')}</h2></main>

  const { exam } = test
  const r = attempt.result
  const hasTimes = Boolean(attempt.times)
  const rows = outcomes(test.questions, attempt.answers, attempt.times)
  const pct = scorePct(r)
  const tier = tierFor(pct)
  const next = nextTier(pct)
  const plan = focusPlan(test, attempt, t)
  const quote = pickQuote(tier.name, attempt.id ?? attempt.testId)
  const ledger = marksLedger(test, r)
  const shown = rows.filter((x) => filter === 'all' || x.status === filter)
  const counts = { all: rows.length, correct: r.correct, wrong: r.wrong, skipped: r.skipped }
  const track = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--px', ((e.clientX - box.left) / box.width - 0.5).toFixed(3))
    e.currentTarget.style.setProperty('--py', ((e.clientY - box.top) / box.height - 0.5).toFixed(3))
  }
  const jump = (i) => {
    setFilter('all')
    setTimeout(() => document.getElementById(`q-${i + 1}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50)
  }

  return (
    <main className="container wide report" style={{ '--tier': tier.color }}>
      {attemptId === 'sample' && <p className="notice">{t('Sample report with made-up answers and times, not a real attempt.')}</p>}

      <section className="rank-hero" ref={heroRef}>
        <span className="wm" aria-hidden="true">{profile.name || word(tier.name)}</span>
        <span className="orb o1" aria-hidden="true" />
        <span className="orb o2" aria-hidden="true" />
        <MarksField correct={r.correct} wrong={r.wrong} />
        <div className="who">
          <button className="who-photo" onClick={openProfile} aria-label={t('Edit your name and photo')}>
            <Avatar name={profile.name} photo={profile.photo} size={132} />
          </button>
          <span className="sticker"><RankBadge tier={tier} size={72} /></span>
        </div>
        <div className="rank-text">
          <p className="rank-sub">{name(exam)} · {title(test)}</p>
          <h2>{profile.first ? t('{name}, you are a', { name: profile.first }) : t('You are a')} <em>{word(tier.name)}</em></h2>
          <p className="stars">{'★'.repeat(tier.stars)}{'☆'.repeat(5 - tier.stars)}</p>
          <p className="quote">“<Lx en={quote.en} hi={quote.hi} />”</p>
          {next
            ? <p className="next-rank">{t('{n}% more to reach {rank}', { n: next.needed, rank: pair(next.name, next.hi) })}</p>
            : <p className="next-rank">{t('Highest rank reached. Defend it.')}</p>}
          <div className="rank-track"><div style={{ width: `${pct}%` }} />{TIERS_MARKS}</div>
        </div>
        <div className="rank-score"><ScoreRing score={r.score} max={r.maxScore} pct={pct} /></div>
      </section>

      <section className="paper-bar" aria-label={t('Question paper and answer keys')}>
        {[
          ['paper', 'paper', t('Question paper'), t('{n} questions, no answers', { n: rows.length }), '#5b3df5'],
          ['yours', 'yours', t('Your answer key'), t('{n} answers you marked', { n: rows.length - r.skipped }), '#e8590c'],
          ['correct', 'correct', t('Correct answer key'), t('Right answers from the system'), '#0ca678'],
          ['compare', 'compare', t('Compare'), t('Yours vs correct, with marks'), '#1c7ed6'],
        ].map(([id, icon, title, text, color]) => (
          <button key={id} onClick={() => setPaper(id)} style={{ '--c': color }}>
            <span className="pb-icon"><PaperIcon name={icon} size={26} /></span>
            <span className="pb-text"><b>{title}</b><small>{text}</small></span>
            <span className="pb-go" aria-hidden="true">→</span>
          </button>
        ))}
      </section>
      {paper && <PaperModal test={test} rows={rows} initial={paper} onClose={() => setPaper(null)} />}

      <div className="report-grid">
        <div className="report-main">
          <div className="stat-row">
          <section className="panel">
              <h3>{t('Your answers')}</h3>
              <Donut centre={`${r.accuracy}%`} sub={t('accuracy')} parts={[
                { label: t('Correct'), value: r.correct, color: COLORS.correct },
                { label: t('Wrong'), value: r.wrong, color: COLORS.wrong },
                { label: t('Skipped'), value: r.skipped, color: COLORS.skipped },
              ]} />
          </section>
          <section className="panel">
              <h3>{t('Marks ledger')}</h3>
              <ul className="ledger">
                <li><span>{t('Earned from correct')}</span><b className="plus">+{ledger.earned}</b></li>
                <li><span>{t('Lost to penalty')}</span><b className="minus">−{ledger.penalty}</b></li>
                <li><span>{t('Left on skipped')}</span><b>{ledger.left}</b></li>
                <li><span>{t('Time used')}</span><b>{t('{time} of {m}m', { time: mmss(t, attempt.seconds), m: test.minutes })}</b></li>
              </ul>
          </section>

          <section className="panel">
            <h3>{t('Subject strength')}</h3>
            <SubjectBars subjects={r.subjects} />
            <p className="legend-line"><i style={{ background: COLORS.correct }} />{t('Correct')} <i style={{ background: COLORS.wrong }} />{t('Wrong')} <i style={{ background: COLORS.skipped }} />{t('Skipped')}</p>
          </section>
          </div>

          <section className="panel">
            <h3>{t('Time on each question')}</h3>
            {hasTimes ? (
              <>
                <TimeBars rows={rows} onPick={jump} />
                <p className="muted small">{t('Taller bar, more time. Tap a bar to open that question. Strip below shows the paper in order.')}</p>
                <Timeline rows={rows} />
              </>
            ) : <p className="muted">{t('Time per question was not recorded for this older attempt. New tests record it.')}</p>}
          </section>

          <section>
            <h3>{t('All questions with solutions')}</h3>
            <div className="qnav" aria-label={t('Jump to question')}>
              {rows.map((x) => <button key={x.q.id} className={x.status} onClick={() => jump(x.i)} aria-label={t('Question {n}, {status}', { n: x.i + 1, status: t(LABEL[x.status]) })}><span>{x.i + 1}</span><Mark kind={x.status} size={14} width={3.4} /></button>)}
            </div>
            <div className="chips">
              {Object.keys(counts).map((k) => (
                <button key={k} className={k === filter ? 'chip active' : 'chip'} onClick={() => setFilter(k)}>
                  {k === 'all' ? t('All') : t(LABEL[k])} ({counts[k]})
                </button>
              ))}
            </div>
            <div className="rq-grid">
            {shown.map((x) => (
              <article key={x.q.id} id={`q-${x.i + 1}`} className={`rq ${x.status}`} onPointerMove={track}>
                <span className={`rq-glyph ${x.status}`}><Mark kind={x.status} size={150} width={2} /></span>
                <header>
                  <b>Q{x.i + 1}</b>
                  <span className="subj">{word(x.q.subject)}</span>
                  <span className={`st ${x.status}`}>
                    {x.status === 'correct' && <><Mark kind="correct" size={13} width={3.2} /> {t('Correct')} +{exam.marks}</>}
                    {x.status === 'wrong' && <><Mark kind="wrong" size={13} width={3.2} /> {t('Wrong')} −{exam.negative}</>}
                    {x.status === 'skipped' && `– ${t('Skipped')} 0`}
                  </span>
                  {x.time !== undefined && <span className="took">⏱ {mmss(t, x.time)}</span>}
                </header>
                <p className="rq-text"><Lx en={x.q.text} hi={x.q.hi.text} /></p>
                {x.q.options.map((opt, i) => (
                  <div key={opt} className={`ro ${i === x.q.answer ? 'right' : i === x.picked ? 'wrong' : ''}`}>
                    <i>{'ABCD'[i]}</i><span><Lx en={opt} hi={x.q.hi.options[i]} /></span>
                    {i === x.q.answer && <em>{t('Correct answer')}</em>}
                    {i === x.picked && i !== x.q.answer && <em>{t('Your answer')}</em>}
                    {i === x.picked && i === x.q.answer && <em>{t('You chose this')}</em>}
                  </div>
                ))}
                <div className="solution"><b>💡 {t('Solution')}</b><p><Lx en={x.q.explanation} hi={x.q.hi.explanation} /></p></div>
              </article>
            ))}
            </div>
          </section>
        </div>

        <aside className="focus">
          <h3>🎯 {t('Where to focus')}</h3>
          {plan.map((p) => (
            <div key={p.title} className={`fp ${p.level}`}>
              <p className="fp-title"><span>{p.icon}</span>{p.title}<em>{t({ high: 'High priority', medium: 'Medium', good: 'Strong' }[p.level])}</em></p>
              <p>{p.text}</p>
              {p.action && <Link to={p.action.to}>{p.action.label} →</Link>}
            </div>
          ))}
          <Link className="btn full" to={`/exam/${exam.id}`}>{t('Reattempt or pick another test')}</Link>
        </aside>
      </div>
    </main>
  )
}

const TIERS_MARKS = [25, 45, 65, 85].map((m) => <span key={m} style={{ left: `${m}%` }} />)
