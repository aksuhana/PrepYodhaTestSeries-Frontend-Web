import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LangContext.jsx'

export default function StudyTimer() {
  const { t } = useLang()
  const [minutes, setMinutes] = useState(25)
  const [left, setLeft] = useState(25 * 60)
  const [endsAt, setEndsAt] = useState(null)

  useEffect(() => {
    if (!endsAt) return
    const tick = setInterval(() => {
      const rest = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000))
      setLeft(rest)
      if (!rest) setEndsAt(null)
    }, 250)
    return () => { clearInterval(tick) }
  }, [endsAt])

  const choose = (m) => { setMinutes(m); setLeft(m * 60); setEndsAt(null) }

  return (
    <main className="container narrow center">
      <h2>{t('Study timer')}</h2>
      <p className="muted">{t('Focus on one topic until the clock reaches zero. Keep this page open.')}</p>
      <div className="chips center-row">
        {[25, 45, 60].map((m) => (
          <button key={m} className={m === minutes ? 'chip active' : 'chip'} onClick={() => choose(m)}>{t('{n} min', { n: m })}</button>
        ))}
      </div>
      <p className="clock">{String(Math.floor(left / 60)).padStart(2, '0')}:{String(left % 60).padStart(2, '0')}</p>
      <p aria-live="polite">{left === 0 ? t('Time is up. Take a short break.') : ''}</p>
      <button className="btn" disabled={!left} onClick={() => setEndsAt(endsAt ? null : Date.now() + left * 1000)}>{endsAt ? t('Pause') : t('Start')}</button>{' '}
      <button className="btn ghost" onClick={() => choose(minutes)}>{t('Reset')}</button>
    </main>
  )
}
