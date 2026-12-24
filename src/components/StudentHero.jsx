import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Avatar from './Avatar.jsx'
import usePointerParallax from '../lib/usePointerParallax.js'
import { openProfile, useProfile } from '../lib/profile.js'
import { findTest, EXAMS } from '../data/exams.js'
import { getAttempts, getProgress } from '../lib/storage.js'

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
  const ref = useRef(null)
  usePointerParallax(ref)
  const attempts = getAttempts().filter((a) => findTest(a.testId))
  const open = EXAMS.flatMap((e) => ['full', 'maths', 'reasoning', 'general-awareness', 'english'].map((k) => `${e.id}--${k}`))
    .find((id) => getProgress(id))
  const last = attempts[0]
  const today = attempts.filter((a) => new Date(a.date).toDateString() === new Date().toDateString()).length
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <header className="student" ref={ref}>
      <span className="wm" aria-hidden="true">{profile.name || 'PrepYodha'}</span>
      <span className="orb o1" aria-hidden="true" />
      <span className="orb o2" aria-hidden="true" />
      <div className="container student-inner">
        <div>
          <div className="hello-row">
            <button className="hello-avatar" onClick={openProfile} aria-label="Edit your name and photo"><Avatar name={profile.name} photo={profile.photo} size={64} /></button>
            <div>
              <p className="hello">{greeting}, {profile.first || 'future officer'} 👋</p>
              {!profile.name && <button className="link-btn" onClick={openProfile}>Add your name and photo</button>}
            </div>
          </div>
          <h1>Your selection starts with <em>today’s practice.</em></h1>
          <p className="ask">What are you preparing for?</p>
          <div className="goals">
            {GOALS.map(([icon, label, category]) => (
              <button key={category} onClick={() => onGoal(category)}><span>{icon}</span>{label}</button>
            ))}
          </div>
        </div>

        <aside className="today">
          <h2>📅 My study today</h2>
          <div className="today-stats">
            <div><b>🔥 {streak(attempts)}</b>day streak</div>
            <div><b>📝 {today}</b>tests today</div>
            <div><b>🎯 {last ? `${last.result.accuracy}%` : '–'}</b>last accuracy</div>
          </div>
          {open ? (
            <Link className="today-cta" to={`/test/${open}`}>▶ Resume {findTest(open).exam.name} test</Link>
          ) : (
            <Link className="today-cta" to="/practice">▶ {today ? 'Practise more' : 'Start today’s practice'}</Link>
          )}
          <Link className="today-link" to={last ? `/result/${last.id}` : '/result/sample'}>
            {last ? 'Review my last result' : 'See what my result will look like'} →
          </Link>
        </aside>
      </div>
    </header>
  )
}
