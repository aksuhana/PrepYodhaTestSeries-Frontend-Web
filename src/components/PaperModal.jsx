import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Mark } from './Charts.jsx'
import Avatar from './Avatar.jsx'
import PaperIcon from './PaperIcons.jsx'
import { useProfile } from '../lib/profile.js'
import { Lx, useLang } from '../i18n/LangContext.jsx'

const L = (i) => 'ABCD'[i]
const STATUS = { correct: 'Correct', wrong: 'Wrong', skipped: 'Skipped' }
const TABS = [['paper', 'Question paper', 'paper'], ['yours', 'Your answer key', 'yours'], ['correct', 'Correct answer key', 'correct'], ['compare', 'Compare', 'compare']]
const SECTION_COLORS = ['#5b3df5', '#e8590c', '#0ca678', '#c2255c']

// Repeating diagonal watermark. Inline SVG (not a CSS background) so it also prints.
function Watermark({ line }) {
  return (
    <svg className="wm-layer" aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern id="paper-wm" width="340" height="210" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
          <text x="10" y="90" className="wm-big">PREPYODHA</text>
          <text x="10" y="124" className="wm-small">{line}</text>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#paper-wm)" />
    </svg>
  )
}

// Question paper and answer keys for one attempt. `rows` come from outcomes() in lib/analysis.js.
export default function PaperModal({ test, rows, initial, onClose }) {
  const { t, name, title, kind, word } = useLang()
  const [tab, setTab] = useState(initial)
  const profile = useProfile()
  const { exam } = test
  const sections = [...new Set(test.questions.map((q) => q.subject))]
  const total = rows.length
  const today = new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])

  const sum = {
    answered: rows.filter((x) => x.picked !== undefined).length,
    correct: rows.filter((x) => x.status === 'correct').length,
    wrong: rows.filter((x) => x.status === 'wrong').length,
  }

  return createPortal(
    <div className="paper-modal" role="dialog" aria-modal="true" aria-label={t('Question paper and answer keys')} onClick={onClose}>
      <div className="pm-card" onClick={(e) => e.stopPropagation()}>
        <header className="pm-head">
          <div>
            <h3>{name(exam)}: {title(test)}</h3>
            <p className="muted">{t('{n} questions · {m} minutes · {marks} marks', { n: total, m: test.minutes, marks: total * exam.marks })} · +{exam.marks} / −{exam.negative}</p>
          </div>
          <div className="pm-actions">
            <button className="btn ghost with-icon" onClick={() => window.print()}><PaperIcon name="print" size={18} />{t('Print / Save as PDF')}</button>
            <button className="btn with-icon" onClick={onClose} autoFocus><PaperIcon name="close" size={18} />{t('Close')}</button>
          </div>
        </header>
        <div className="pm-tabs" role="tablist">
          {TABS.map(([id, label, icon]) => (
            <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>
              <PaperIcon name={icon} size={18} />{t(label)}
            </button>
          ))}
        </div>

        <div className="pm-body">
          {tab === 'paper' && (
            <article className="qp-sheet">
              <Watermark line={`${profile.name || t('Practice paper')} · ${today}`} />
              <header className="sheet-head">
                <div className="sheet-brand">⚔️<b>Prep<span>Yodha</span></b><small>{t('Mock test series')}</small></div>
                <div className="sheet-cand">
                  <Avatar name={profile.name} photo={profile.photo} size={46} />
                  <span><small>{t('Candidate')}</small><b>{profile.name || '____________________'}</b></span>
                </div>
              </header>
              <div className="sheet-title">
                <p>{word(exam.category)} · {kind(test)}</p>
                <h2>{name(exam)}</h2>
                <h3>{title(test)}</h3>
              </div>
              <div className="sheet-info">
                <div><small>{t('Questions')}</small><b>{total}</b></div>
                <div><small>{t('Duration')}</small><b>{t('{m} min', { m: test.minutes })}</b></div>
                <div><small>{t('Maximum marks')}</small><b>{total * exam.marks}</b></div>
                <div><small>{t('Marking')}</small><b><span className="plus">+{exam.marks}</span> / <span className="minus">−{exam.negative}</span></b></div>
              </div>
              <div className="sheet-rules">
                <b>{t('General instructions')}</b>
                <ol>
                  <li>{t('Each question has four options. Choose the one best answer.')}</li>
                  <li>{t('A correct answer earns +{p}. A wrong answer loses {n}. No answer scores 0.', { p: exam.marks, n: exam.negative })}</li>
                  <li>{t('This is a practice paper, not an official exam paper.')}</li>
                </ol>
              </div>

              {sections.map((name, si) => {
                const qs = rows.filter((x) => x.q.subject === name)
                return (
                  <section key={name} className="sheet-sec" style={{ '--sc': SECTION_COLORS[si % SECTION_COLORS.length] }}>
                    <div className="sec-band">
                      <span className="sec-no">{String.fromCharCode(65 + si)}</span>
                      <b>{word(name)}</b>
                      <em>{t('{n} questions · {marks} marks', { n: qs.length, marks: qs.length * exam.marks })}</em>
                    </div>
                    {qs.map((x) => (
                      <div key={x.q.id} className="pq">
                        <span className="pq-no">{x.i + 1}</span>
                        <div className="pq-main">
                          <p><Lx en={x.q.text} hi={x.q.hi.text} /></p>
                          <ol>{x.q.options.map((o, oi) => <li key={o}><i>{L(oi)}</i><span><Lx en={o} hi={x.q.hi.options[oi]} /></span></li>)}</ol>
                        </div>
                      </div>
                    ))}
                  </section>
                )
              })}
              <footer className="sheet-foot">
                <span>{t('PrepYodha practice paper · not affiliated with any exam conducting body')}</span>
                <span>{t('— End of paper —')}</span>
              </footer>
            </article>
          )}

          {tab === 'yours' && (
            <>
              <p className="pm-sum">{t('You answered {n} of {total}. Green is correct, red is wrong, grey is not answered.', { n: sum.answered, total })}</p>
              <div className="key-grid">
                {rows.map((x) => (
                  <div key={x.q.id} className={`kc ${x.status}`}>
                    <span>Q{x.i + 1}</span><b>{x.picked === undefined ? '–' : L(x.picked)}</b>
                    <Mark kind={x.status} size={16} width={3.2} />
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'correct' && (
            <>
              <p className="pm-sum">{t('Correct answers from the PrepYodha question bank, generated by the system. Solutions are in the report.')}</p>
              <div className="key-grid">
                {rows.map((x) => <div key={x.q.id} className="kc plain"><span>Q{x.i + 1}</span><b>{L(x.q.answer)}</b></div>)}
              </div>
            </>
          )}

          {tab === 'compare' && (
            <div className="scroll">
              <table className="cmp">
                <thead><tr><th>Q</th><th>{t('Subject')}</th><th>{t('Your answer')}</th><th>{t('Correct answer')}</th><th>{t('Result')}</th><th>{t('Marks')}</th></tr></thead>
                <tbody>
                  {rows.map((x) => (
                    <tr key={x.q.id} className={x.status}>
                      <td>{x.i + 1}</td>
                      <td>{word(x.q.subject)}</td>
                      <td>{x.picked === undefined ? '–' : <>{L(x.picked)}. <Lx en={x.q.options[x.picked]} hi={x.q.hi.options[x.picked]} /></>}</td>
                      <td>{L(x.q.answer)}. <Lx en={x.q.options[x.q.answer]} hi={x.q.hi.options[x.q.answer]} /></td>
                      <td><Mark kind={x.status} size={14} width={3.2} /> {t(STATUS[x.status])}</td>
                      <td>{x.status === 'correct' ? `+${exam.marks}` : x.status === 'wrong' ? `−${exam.negative}` : '0'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="pm-sum">{t('{c} correct · {w} wrong · {k} not answered', { c: sum.correct, w: sum.wrong, k: total - sum.answered })}</p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
