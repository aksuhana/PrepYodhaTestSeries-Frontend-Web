import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LangSwitch, useLang } from '../i18n/LangContext.jsx'

const RULES = [
  'Do not refresh or close the page. If you do, the timer keeps running.',
  'The test submits automatically when the timer reaches zero.',
  'You can move between questions and change answers until you submit.',
  'Your answers and results are saved in this browser only.',
]

export default function StartModal({ test, onClose }) {
  const navigate = useNavigate()
  const { t, name, title, kind } = useLang()
  const [read, setRead] = useState(false)
  const [agree, setAgree] = useState(false)
  const { exam } = test

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey) }
  }, [onClose])

  return (
    <div className="modal start" role="dialog" aria-modal="true" aria-label={title(test)} onClick={onClose}>
      <div className="modal-card start-card" onClick={(e) => e.stopPropagation()}>
        <div className="start-head">
          <span className="start-icon">{test.icon}</span>
          <div>
            <p className="muted">{name(exam)} · {kind(test)}</p>
            <h3>{title(test)}</h3>
          </div>
        </div>
        <div className="lang-pick">
          <span>{t('Test language')}</span>
          <LangSwitch />
        </div>
        <div className="facts">
          <div><b>{test.questions.length}</b>{t('questions')}</div>
          <div><b>{test.minutes}</b>{t('minutes')}</div>
          <div><b>{test.questions.length * exam.marks}</b>{t('marks')}</div>
        </div>
        <div className="marking">
          <span className="plus">{t('+{n} correct', { n: exam.marks })}</span>
          <span className="minus">{t('−{n} wrong', { n: exam.negative })}</span>
          <span>{t('0 unanswered')}</span>
        </div>
        <ul className="rules">{RULES.map((r) => <li key={r}>{t(r)}</li>)}</ul>
        <label className="consent"><input type="checkbox" checked={read} onChange={(e) => setRead(e.target.checked)} /> {t('I have read the instructions and the marking scheme.')}</label>
        <label className="consent"><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} /> {t('I agree to follow the rules and start the test now.')}</label>
        <div className="q-actions">
          <button className="btn ghost" autoFocus onClick={onClose}>{t('Cancel')}</button>
          <span className="grow" />
          <button className="btn" disabled={!(read && agree)} onClick={() => navigate(`/test/${test.id}`, { state: { consented: true } })}>{t('Start test')} →</button>
        </div>
      </div>
    </div>
  )
}
