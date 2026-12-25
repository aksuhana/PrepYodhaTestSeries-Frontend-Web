import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Avatar from './Avatar.jsx'
import { findTest, EXAMS } from '../data/exams.js'
import { useLang } from '../i18n/LangContext.jsx'
import { examPair, pair } from '../i18n/translate.js'
import { getAttempts, getProgress } from '../lib/storage.js'
import usePointerParallax from '../lib/usePointerParallax.js'
import { openProfile, useProfile } from '../lib/profile.js'

const GOALS = [
  ['🏯', 'Bihar exams', 'Bihar'], ['🚆', 'Railway', 'Railways'], ['📚', 'Teaching / TET', 'Teaching'], ['🏛️', 'SSC', 'SSC'],
  ['🏦', 'Banking', 'Banking'], ['⚖️', 'UPSC', 'UPSC'], ['🎖️', 'Defence', 'Defence'], ['🩺', 'JEE / NEET', 'Entrance'],
]

// Days in a row with at least one test, counting back from today (or yesterday).
function streak(attempts) {
  const days = new Set(attempts.map((a) => new Date(a.date).toDateString()))
  const day = new Date()
  if (!days.has(day.toDateString())) day.setDate(day.getDate() - 1)
  let count = 0
  while (days.has(day.toDateString())) { count++; day.setDate(day.getDate() - 1) }
  return count
}

export default function StudentHero({ onGoal }) {
  const profile = useProfile()
  const { t } = useLang()
  const ref = useRef(null)
  usePointerParallax(ref)
  const attempts = getAttempts().filter((a) => findTest(a.testId))
  const open = EXAMS.flatMap((e) => ['full', 'maths', 'reasoning', 'general-awareness', 'english'].map((k) => `${e.id}--${k}`))
    .find((id) => getProgress(id))
  const last = attempts[0]
  const today = attempts.filter((a) => new Date(a.date).toDateString() === new Date().toDateString()).length
  const hour = new Date().getHours()
  const who = profile.first || pair('future officer')
  const greeting = hour < 12 ? t('Good morning, {name}', { name: who }) : hour < 17 ? t('Good afternoon, {name}', { name: who }) : t('Good evening, {name}', { name: who })

  return (
    <header className="student" ref={ref}>
      <span className="wm" aria-hidden="true">{profile.name || 'PrepYodha'}</span>
      <span className="orb o1" aria-hidden="true" />
      <span className="orb o2" aria-hidden="true" />
      <div className="container student-inner">
        <div>
          <div className="hello-row">
            <button className="hello-avatar" onClick={openProfile} aria-label={t('Edit your name and photo')}><Avatar name={profile.name} photo={profile.photo} size={64} /></button>
            <div>
              <p className="hello">{greeting} 👋</p>
              {!profile.name && <button className="link-btn" onClick={openProfile}>{t('Add your name and photo')}</button>}
            </div>
          </div>
          <h1>{t('Your selection starts with')} <em>{t('today’s practice.')}</em></h1>
          <p className="ask">{t('What are you preparing for?')}</p>
          <div className="goals">
            {GOALS.map(([icon, label, category]) => (
              <button key={category} onClick={() => onGoal(category)}><span>{icon}</span>{t(label)}</button>
            ))}
          </div>
        </div>

        <aside className="today">
          <h2>📅 {t('My study today')}</h2>
          <div className="today-stats">
            <div><b>🔥 {streak(attempts)}</b>{t('day streak')}</div>
            <div><b>📝 {today}</b>{t('tests today')}</div>
            <div><b>🎯 {last ? `${last.result.accuracy}%` : '–'}</b>{t('last accuracy')}</div>
          </div>
          {open ? (
            <Link className="today-cta" to={`/test/${open}`}>▶ {t('Resume {exam} test', { exam: examPair(findTest(open).exam) })}</Link>
          ) : (
            <Link className="today-cta" to="/practice">▶ {today ? t('Practise more') : t('Start today’s practice')}</Link>
          )}
          <Link className="today-link" to={last ? `/result/${last.id}` : '/result/sample'}>
            {last ? t('Review my last result') : t('See what my result will look like')} →
          </Link>
        </aside>
      </div>
    </header>
  )
}
