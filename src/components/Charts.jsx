// Small SVG/CSS charts with no library.
import { useLang } from '../i18n/LangContext.jsx'
import { mmss } from '../lib/format.js'
import { pair } from '../i18n/translate.js'

export const COLORS = { correct: '#16a34a', wrong: '#d92d20', skipped: '#adb5bd' }
const STATUS = { correct: 'Correct', wrong: 'Wrong', skipped: 'Skipped' }

export function Donut({ parts, centre, sub }) {
  const total = parts.reduce((sum, p) => sum + p.value, 0) || 1
  const R = 54
  const C = 2 * Math.PI * R
  let offset = 0
  return (
    <div className="donut">
      <svg viewBox="0 0 140 140" role="img" aria-label={parts.map((p) => `${p.label} ${p.value}`).join(', ')}>
        <circle cx="70" cy="70" r={R} fill="none" stroke="#eef0f6" strokeWidth="18" />
        {parts.map((p) => {
          const len = (p.value / total) * C
          const el = p.value > 0 && (
            <circle key={p.label} cx="70" cy="70" r={R} fill="none" stroke={p.color} strokeWidth="18"
              strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-offset} transform="rotate(-90 70 70)">
              <title>{p.label}: {p.value}</title>
            </circle>
          )
          offset += len
          return el
        })}
        <text x="70" y="68" textAnchor="middle" className="donut-n">{centre}</text>
        <text x="70" y="88" textAnchor="middle" className="donut-s">{sub}</text>
      </svg>
      <ul>
        {parts.map((p) => <li key={p.label}><i style={{ background: p.color }} />{p.label}<b>{p.value}</b></li>)}
      </ul>
    </div>
  )
}

export function SubjectBars({ subjects }) {
  const { t, word } = useLang()
  return (
    <div className="sbars">
      {Object.entries(subjects).map(([name, s]) => {
        const skipped = s.total - s.correct - s.wrong
        return (
          <div key={name} className="sbar">
            <span>{word(name)}</span>
            <div className="sbar-track" title={t('{c} correct, {w} wrong, {k} skipped', { c: s.correct, w: s.wrong, k: skipped })}>
              <div style={{ width: `${(s.correct / s.total) * 100}%`, background: COLORS.correct }} />
              <div style={{ width: `${(s.wrong / s.total) * 100}%`, background: COLORS.wrong }} />
              <div style={{ width: `${(skipped / s.total) * 100}%`, background: COLORS.skipped }} />
            </div>
            <b>{Math.round((s.correct / s.total) * 100)}%</b>
          </div>
        )
      })}
    </div>
  )
}

// One bar per question, tall = more time. Colour shows the outcome.
export function TimeBars({ rows, onPick }) {
  const { t } = useLang()
  const times = rows.map((r) => r.time ?? 0)
  const max = Math.max(...times, 1)
  const avg = times.reduce((a, b) => a + b, 0) / rows.length
  return (
    <div className="tbars">
      <div className="tbars-plot">
        <span className="avg-line" style={{ bottom: `${(avg / max) * 100}%` }}><em>{t('avg {time}', { time: mmss(t, Math.round(avg)) })}</em></span>
        {rows.map((r) => (
          <button key={r.q.id} className="tbar" onClick={() => onPick(r.i)} aria-label={t('Question {n}, {time}, {status}', { n: r.i + 1, time: mmss(t, r.time ?? 0), status: t(STATUS[r.status]) })}
            title={`Q${r.i + 1} · ${mmss(t, r.time ?? 0)} · ${t(STATUS[r.status])}`}>
            <span style={{ height: `${Math.max(3, ((r.time ?? 0) / max) * 100)}%`, background: COLORS[r.status] }} />
          </button>
        ))}
      </div>
      <div className="tbars-x">{rows.map((r) => <span key={r.q.id}>{r.i + 1}</span>)}</div>
    </div>
  )
}

// The whole paper as one strip: each question's width is the time it took.
export function Timeline({ rows }) {
  const { t } = useLang()
  return (
    <div className="timeline" role="img" aria-label={t('Time taken by each question in order')}>
      {rows.map((r) => (
        <span key={r.q.id} style={{ flexGrow: Math.max(r.time ?? 0, 1), background: COLORS[r.status] }} title={`Q${r.i + 1} · ${mmss(t, r.time ?? 0)} · ${t(STATUS[r.status])}`} />
      ))}
    </div>
  )
}

export function RankBadge({ tier, size = 120 }) {
  const { lang, t } = useLang()
  const rank = lang === 'en' ? tier.name : tier.hi
  const stars = '★'.repeat(tier.stars) + '☆'.repeat(5 - tier.stars)
  return (
    <svg width={size} height={size * 1.15} viewBox="0 0 120 138" role="img" aria-label={t('{rank} rank', { rank: pair(tier.name, tier.hi) })}>
      <defs>
        <linearGradient id="badge-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={tier.color} />
          <stop offset="1" stopColor="#1b1045" />
        </linearGradient>
      </defs>
      <path d="M60 4 L110 22 V66 C110 98 88 122 60 134 C32 122 10 98 10 66 V22 Z" fill="url(#badge-g)" stroke="#fff" strokeWidth="4" />
      <path d="M60 16 L100 30 V66 C100 92 82 112 60 122 C38 112 20 92 20 66 V30 Z" fill="none" stroke="rgba(255,255,255,.45)" strokeWidth="1.5" />
      <text x="60" y="62" textAnchor="middle" fontSize="30" fontWeight="800" fill="#fff">{rank[0]}</text>
      <text x="60" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" letterSpacing="1">{rank.toUpperCase()}</text>
      <text x="60" y="102" textAnchor="middle" fontSize="13" fill="#ffd36b" letterSpacing="2">{stars}</text>
    </svg>
  )
}

const MARK_PATH = { correct: 'M6 12.5l4 4L18 8', wrong: 'M7 7l10 10M17 7L7 17', skipped: 'M7 12h10' }

// A tick, cross or dash, drawn as a stroke so it can be reused big and small.
export function Mark({ kind, size = 24, color = 'currentColor', width = 2.6 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={MARK_PATH[kind]} />
    </svg>
  )
}

// Marks inside a ring, like 78/100.
export function ScoreRing({ score, max, pct }) {
  const { t } = useLang()
  const R = 72
  const C = 2 * Math.PI * R
  return (
    <svg className="score-ring" viewBox="0 0 180 180" role="img" aria-label={t('{score} marks out of {max}, {pct} percent', { score, max, pct })}>
      <defs>
        <linearGradient id="ring-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd36b" /><stop offset="1" stopColor="#ff7a1f" /></linearGradient>
      </defs>
      <circle cx="90" cy="90" r={R} fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="14" />
      <circle className="ring-arc" cx="90" cy="90" r={R} fill="none" stroke="url(#ring-g)" strokeWidth="14" strokeLinecap="round"
        strokeDasharray={`${(pct / 100) * C} ${C}`} transform="rotate(-90 90 90)" />
      <text x="90" y="92" textAnchor="middle" fill="#fff" fontWeight="800">
        <tspan fontSize="40">{score}</tspan><tspan fontSize="21" opacity=".75">/{max}</tspan>
      </text>
      <text x="90" y="118" textAnchor="middle" fill="#ffd36b" fontSize="15" fontWeight="700">{t('{pct}% score', { pct })}</text>
    </svg>
  )
}

// One floating tick per correct answer and one cross per wrong answer (up to 7 each), drifting at different depths.
const SLOTS = [[6, 18, 90, 46, -14], [14, 72, 40, 30, 10], [26, 8, 120, 38, 18], [34, 78, 60, 52, -8], [48, 14, 30, 34, 12], [56, 70, 100, 44, -18],
  [66, 10, 70, 36, 8], [72, 80, 130, 30, -12], [82, 22, 50, 48, 16], [88, 66, 110, 40, -6], [94, 12, 80, 32, 14], [38, 40, 140, 26, -20], [60, 44, 20, 28, 6], [20, 46, 150, 24, 22]]

export function MarksField({ correct, wrong }) {
  const items = []
  const ticks = Math.min(correct, 7)
  const crosses = Math.min(wrong, 7)
  for (let i = 0; i < ticks; i++) items.push({ kind: 'correct', slot: SLOTS[i * 2] })
  for (let i = 0; i < crosses; i++) items.push({ kind: 'wrong', slot: SLOTS[i * 2 + 1] })
  return (
    <div className="marks-field" aria-hidden="true">
      {items.map(({ kind, slot: [x, y, depth, size, rot] }, n) => (
        <span key={n} className={`mf ${kind}`} style={{ left: `${x}%`, top: `${y}%`, '--d': depth, '--r': `${rot}deg`, width: size, height: size }}>
          <Mark kind={kind} size={size * 0.6} color="#fff" width={3} />
        </span>
      ))}
    </div>
  )
}
