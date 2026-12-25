import { Link } from 'react-router-dom'
import { MATERIAL } from '../data/material.js'
import { Lx, useLang } from '../i18n/LangContext.jsx'

export default function Material() {
  const { t } = useLang()
  return (
    <div className="grid material">
      {MATERIAL.map((m) => (
        <article key={m.subject} className="card">
          <h3>{m.icon} <Lx en={m.subject} hi={m.subjectHi} /></h3>
          <ul>{m.notes.map((n, i) => <li key={n}><Lx en={n} hi={m.hi[i]} /></li>)}</ul>
          <Link to={`/test/ssc-cgl--${m.subject.toLowerCase().replace(/ /g, '-')}`}>{t('Practice test (SSC CGL marking)')} →</Link>
        </article>
      ))}
    </div>
  )
}
