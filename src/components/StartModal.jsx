import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const RULES = [
  'Do not refresh or close the page. If you do, the timer keeps running.',
  'The test submits automatically when the timer reaches zero.',
  'You can move between questions and change answers until you submit.',
  'Your answers and results are saved in this browser only.',
]

export default function StartModal({ test, onClose }) {
  const navigate = useNavigate()
  const [read, setRead] = useState(false)
  const [agree, setAgree] = useState(false)
  const { exam } = test

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey) }
  }, [onClose])

  return (
    <div className="modal start" role="dialog" aria-modal="true" aria-label={`Start ${test.title}`} onClick={onClose}>
      <div className="modal-card start-card" onClick={(e) => e.stopPropagation()}>
        <div className="start-head">
          <span className="start-icon">{test.icon}</span>
          <div>
            <p className="muted">{exam.name} · {test.kind}</p>
            <h3>{test.title}</h3>
          </div>
        </div>
        <div className="facts">
          <div><b>{test.questions.length}</b>questions</div>
          <div><b>{test.minutes}</b>minutes</div>
          <div><b>{test.questions.length * exam.marks}</b>marks</div>
        </div>
        <div className="marking">
          <span className="plus">+{exam.marks} correct</span>
          <span className="minus">−{exam.negative} wrong</span>
          <span>0 unanswered</span>
        </div>
        <ul className="rules">{RULES.map((r) => <li key={r}>{r}</li>)}</ul>
        <label className="consent"><input type="checkbox" checked={read} onChange={(e) => setRead(e.target.checked)} /> I have read the instructions and the marking scheme.</label>
        <label className="consent"><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} /> I agree to follow the rules and start the test now.</label>
        <div className="q-actions">
          <button className="btn ghost" autoFocus onClick={onClose}>Cancel</button>
          <span className="grow" />
          <button className="btn" disabled={!(read && agree)} onClick={() => navigate(`/test/${test.id}`, { state: { consented: true } })}>Start test →</button>
        </div>
      </div>
    </div>
  )
}
