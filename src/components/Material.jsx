import { Link } from 'react-router-dom'
import { MATERIAL } from '../data/material.js'

export default function Material() {
  return (
    <div className="grid material">
      {MATERIAL.map((m) => (
        <article key={m.subject} className="card">
          <h3>{m.icon} {m.subject}</h3>
          <ul>{m.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          <Link to={`/test/ssc-cgl--${m.subject.toLowerCase().replace(/ /g, '-')}`}>Practice test (SSC CGL marking) →</Link>
        </article>
      ))}
    </div>
  )
}
