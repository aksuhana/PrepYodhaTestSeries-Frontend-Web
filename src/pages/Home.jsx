import { useEffect, useRef, useState } from 'react'
import { EXAMS, CATEGORIES, testsFor } from '../data/exams.js'
import { accent } from '../data/themes.js'
import StudentHero from '../components/StudentHero.jsx'
import TiltCard from '../components/TiltCard.jsx'
import ExamLogo from '../components/ExamLogo.jsx'
import Reveal from '../components/Reveal.jsx'

const TOOLS = [
  { name: 'Mock tests', text: 'Full length and sectional tests for every exam.', icon: '📝', to: '/', color: '#5b3df5' },
  { name: 'Subject practice', text: 'Maths, Reasoning, GA or English, at your own pace.', icon: '🎯', to: '/practice', color: '#e8590c' },
  { name: 'Preparation material', text: 'Quick revision notes before you test yourself.', icon: '📖', to: '/notes', color: '#0ca678' },
  { name: 'Results and analysis', text: 'Your scores, accuracy and solutions.', icon: '📊', to: '/dashboard', color: '#1c7ed6' },
  { name: 'Marks calculator', text: 'Work out your score with negative marking.', icon: '🧮', to: '/calculator', color: '#c2255c' },
  { name: 'Study timer', text: 'Stay focused for 25, 45 or 60 minutes.', icon: '⏱️', to: '/timer', color: '#0b7285' },
]
const STEPS = [['Pick your exam', 'From BPSC to Railways to NEET.'], ['Take a mock', 'Full length or one subject at a time.'], ['Fix weak spots', 'Read solutions and try again.']]

export default function Home() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const list = useRef(null)

  const term = search.trim().toLowerCase()
  const exams = EXAMS.filter(
    (e) => (category === 'All' || e.category === category) &&
      `${e.name} ${e.category}`.toLowerCase().includes(term),
  )
  const showList = () => list.current.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="home">
      <StudentHero onGoal={(goal) => { setCategory(goal); setSearch(''); showList() }} />

      <section className="container" aria-label="Study tools">
        <div className="toolkit">
          <div className="toolkit-head">
            <h2>Your study kit</h2>
            <span>Learn, practise, test and track</span>
          </div>
          <div className="tools">
            {TOOLS.map((t) => (
              <TiltCard key={t.name} to={t.to} className="tool" style={{ '--c': t.color }}
                onClick={t.to === '/' ? (e) => { e.preventDefault(); showList() } : undefined}>
                <span className="bubble">{t.icon}</span>
                <span className="tool-text">
                  <strong>{t.name}</strong>
                  <span>{t.text}</span>
                </span>
                <span className="arrow-go" aria-hidden="true">→</span>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <main className="container section" ref={list}>
        <h2 className="title">Choose your exam</h2>
        <input className="filter" aria-label="Search exams" placeholder="Search BPSC, CTET, RRB NTPC…" value={search}
          onChange={(e) => { setSearch(e.target.value); setCategory('All') }} />
          <div className="chips">
            {CATEGORIES.map((c) => (
              <button key={c} style={accent(c)} className={c === category ? 'chip active' : 'chip'} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>
        <div className="grid exams">
          {exams.map((e) => (
            <TiltCard key={e.id} to={`/exam/${e.id}`} className="card exam" style={accent(e.category)}>
              <div className="bubble"><ExamLogo exam={e} size={36} /></div>
              <h3>{e.name}</h3>
              <p className="muted">{e.category} · {testsFor(e).length} tests</p>
              <span className="go">Start practising →</span>
              <span className="watermark">{e.icon}</span>
            </TiltCard>
          ))}
        </div>
        {!exams.length && <p className="muted center">No exam matches your search.</p>}
      </main>

      <section className="container section">
        <Reveal><h2 className="title">Three steps to selection</h2></Reveal>
        <div className="grid steps">
          {STEPS.map(([head, text], i) => (
            <Reveal key={head} delay={i * 120}>
              <div className="card"><span className="num">{i + 1}</span><h3>{head}</h3><p className="muted">{text}</p></div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="cta">
            <h2>Your next mock is one click away.</h2>
            <button onClick={showList}>Explore exams</button>
          </div>
        </Reveal>
      </section>

      <footer>PrepYodha · Practice platform, not affiliated with any exam conducting body.</footer>
    </div>
  )
}
