import { useEffect, useRef, useState } from 'react'
import { EXAMS, CATEGORIES, testsFor } from '../data/exams.js'
import { accent } from '../data/themes.js'
import StudentHero from '../components/StudentHero.jsx'
import TiltCard from '../components/TiltCard.jsx'
import ExamLogo from '../components/ExamLogo.jsx'
import Reveal from '../components/Reveal.jsx'
import { useLang } from '../i18n/LangContext.jsx'
import { pair } from '../i18n/translate.js'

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
  const { t, name, word } = useLang()
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const list = useRef(null)

  const term = search.trim().toLowerCase()
  const exams = EXAMS.filter(
    (e) => (category === 'All' || e.category === category) &&
      `${e.name} ${e.hi ?? ''} ${e.category} ${pair(e.category).hi}`.toLowerCase().includes(term),
  )
  const showList = () => list.current.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="home">
      <StudentHero onGoal={(goal) => { setCategory(goal); setSearch(''); showList() }} />

      <section className="container" aria-label={t('Study tools')}>
        <div className="toolkit">
          <div className="toolkit-head">
            <h2>{t('Your study kit')}</h2>
            <span>{t('Learn, practise, test and track')}</span>
          </div>
          <div className="tools">
            {TOOLS.map((tool) => (
              <TiltCard key={tool.name} to={tool.to} className="tool" style={{ '--c': tool.color }}
                onClick={tool.to === '/' ? (e) => { e.preventDefault(); showList() } : undefined}>
                <span className="bubble">{tool.icon}</span>
                <span className="tool-text">
                  <strong>{t(tool.name)}</strong>
                  <span>{t(tool.text)}</span>
                </span>
                <span className="arrow-go" aria-hidden="true">→</span>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <main className="container section" ref={list}>
        <h2 className="title">{t('Choose your exam')}</h2>
        <input className="filter" aria-label={t('Search exams')} placeholder={t('Search BPSC, CTET, RRB NTPC…')} value={search}
          onChange={(e) => { setSearch(e.target.value); setCategory('All') }} />
          <div className="chips">
            {CATEGORIES.map((c) => (
              <button key={c} style={accent(c)} className={c === category ? 'chip active' : 'chip'} onClick={() => setCategory(c)}>{word(c)}</button>
            ))}
          </div>
        <div className="grid exams">
          {exams.map((e) => (
            <TiltCard key={e.id} to={`/exam/${e.id}`} className="card exam" style={accent(e.category)}>
              <div className="bubble"><ExamLogo exam={e} size={36} /></div>
              <h3>{name(e)}</h3>
              <p className="muted">{t('{category} · {n} tests', { category: pair(e.category), n: testsFor(e).length })}</p>
              <span className="go">{t('Start practising')} →</span>
              <span className="watermark">{e.icon}</span>
            </TiltCard>
          ))}
        </div>
        {!exams.length && <p className="muted center">{t('No exam matches your search.')}</p>}
      </main>

      <section className="container section">
        <Reveal><h2 className="title">{t('Three steps to selection')}</h2></Reveal>
        <div className="grid steps">
          {STEPS.map(([head, text], i) => (
            <Reveal key={head} delay={i * 120}>
              <div className="card"><span className="num">{i + 1}</span><h3>{t(head)}</h3><p className="muted">{t(text)}</p></div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="cta">
            <h2>{t('Your next mock is one click away.')}</h2>
            <button onClick={showList}>{t('Explore exams')}</button>
          </div>
        </Reveal>
      </section>

      <footer>{t('PrepYodha · Practice platform, not affiliated with any exam conducting body.')}</footer>
    </div>
  )
}
