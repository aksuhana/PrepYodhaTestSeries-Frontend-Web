import { QUESTIONS } from './questions.js'

// Timings and marking below are demo values, not official exam patterns.
export const EXAMS = [
  { id: 'bpsc', name: 'BPSC 70th/71st CCE', hi: 'बीपीएससी 70वीं/71वीं सीसीई', category: 'Bihar', icon: '🏯', marks: 1, negative: 0.33 },
  { id: 'bihar-si', name: 'Bihar Police SI', hi: 'बिहार पुलिस दारोगा (SI)', category: 'Bihar', icon: '👮', marks: 2, negative: 0.4 },
  { id: 'bihar-constable', name: 'Bihar Police Constable', hi: 'बिहार पुलिस सिपाही', category: 'Bihar', icon: '🚓', marks: 1, negative: 0 },
  { id: 'bssc-inter', name: 'BSSC Inter Level', hi: 'बीएसएससी इंटर स्तरीय', category: 'Bihar', icon: '🗂️', marks: 4, negative: 1 },
  { id: 'bssc-cgl', name: 'BSSC Graduate Level', hi: 'बीएसएससी स्नातक स्तरीय', category: 'Bihar', icon: '🎓', marks: 4, negative: 1 },
  { id: 'bihar-stet', name: 'Bihar STET', hi: 'बिहार STET', category: 'Bihar', icon: '🧑‍🏫', marks: 1, negative: 0 },
  { id: 'bpsc-tre', name: 'BPSC Teacher (TRE)', hi: 'बीपीएससी शिक्षक (TRE)', category: 'Bihar', icon: '🏫', marks: 1, negative: 0 },
  { id: 'ctet', name: 'CTET', category: 'Teaching', icon: '📚', marks: 1, negative: 0 },
  { id: 'uptet', name: 'UPTET', category: 'Teaching', icon: '✏️', marks: 1, negative: 0 },
  { id: 'reet', name: 'REET', category: 'Teaching', icon: '📒', marks: 1, negative: 0 },
  { id: 'kvs', name: 'KVS Teacher', hi: 'KVS शिक्षक', category: 'Teaching', icon: '🍎', marks: 1, negative: 0.25 },
  { id: 'ugc-net', name: 'UGC NET', category: 'Teaching', icon: '🔬', marks: 2, negative: 0 },
  { id: 'rrb-ntpc', name: 'RRB NTPC', category: 'Railways', icon: '🚆', marks: 1, negative: 0.33 },
  { id: 'rrb-group-d', name: 'RRB Group D', hi: 'RRB ग्रुप D', category: 'Railways', icon: '🛤️', marks: 1, negative: 0.33 },
  { id: 'rrb-alp', name: 'RRB ALP', category: 'Railways', icon: '🚂', marks: 1, negative: 0.33 },
  { id: 'rrb-je', name: 'RRB JE', category: 'Railways', icon: '🔧', marks: 1, negative: 0.33 },
  { id: 'rpf-si', name: 'RPF SI & Constable', hi: 'RPF SI व कांस्टेबल', category: 'Railways', icon: '🚉', marks: 1, negative: 0.33 },
  { id: 'ssc-cgl', name: 'SSC CGL', category: 'SSC', icon: '🏛️', marks: 2, negative: 0.5 },
  { id: 'ssc-chsl', name: 'SSC CHSL', category: 'SSC', icon: '📝', marks: 2, negative: 0.5 },
  { id: 'ssc-mts', name: 'SSC MTS', category: 'SSC', icon: '📋', marks: 3, negative: 1 },
  { id: 'ssc-gd', name: 'SSC GD Constable', hi: 'SSC GD कांस्टेबल', category: 'SSC', icon: '🪖', marks: 2, negative: 0.25 },
  { id: 'ssc-cpo', name: 'SSC CPO', category: 'SSC', icon: '🚨', marks: 1, negative: 0.25 },
  { id: 'ibps-po', name: 'IBPS PO', category: 'Banking', icon: '🏦', marks: 1, negative: 0.25 },
  { id: 'ibps-clerk', name: 'IBPS Clerk', hi: 'IBPS क्लर्क', category: 'Banking', icon: '💳', marks: 1, negative: 0.25 },
  { id: 'sbi-po', name: 'SBI PO', category: 'Banking', icon: '💰', marks: 1, negative: 0.25 },
  { id: 'rbi-grade-b', name: 'RBI Grade B', hi: 'RBI ग्रेड B', category: 'Banking', icon: '🪙', marks: 1, negative: 0.25 },
  { id: 'upsc-pre', name: 'UPSC Prelims', hi: 'UPSC प्रारंभिक परीक्षा', category: 'UPSC', icon: '⚖️', marks: 2, negative: 0.66 },
  { id: 'upsc-capf', name: 'UPSC CAPF', category: 'UPSC', icon: '🛂', marks: 2, negative: 0.66 },
  { id: 'uppsc', name: 'UPPSC PCS', hi: 'UPPSC पीसीएस', category: 'State PSC', icon: '🕌', marks: 2, negative: 0.66 },
  { id: 'mppsc', name: 'MPPSC', category: 'State PSC', icon: '🐅', marks: 2, negative: 0 },
  { id: 'rpsc', name: 'RPSC RAS', hi: 'RPSC आरएएस', category: 'State PSC', icon: '🐪', marks: 2, negative: 0.66 },
  { id: 'jpsc', name: 'JPSC', category: 'State PSC', icon: '⛰️', marks: 2, negative: 0 },
  { id: 'nda', name: 'NDA', category: 'Defence', icon: '🎖️', marks: 1, negative: 0.33 },
  { id: 'cds', name: 'CDS', category: 'Defence', icon: '🛡️', marks: 1, negative: 0.33 },
  { id: 'afcat', name: 'AFCAT', category: 'Defence', icon: '✈️', marks: 3, negative: 1 },
  { id: 'agniveer', name: 'Agniveer', hi: 'अग्निवीर', category: 'Defence', icon: '🔥', marks: 2, negative: 0.5 },
  { id: 'gate', name: 'GATE Aptitude', hi: 'GATE एप्टीट्यूड', category: 'Engineering', icon: '⚙️', marks: 1, negative: 0.33 },
  { id: 'jee-main', name: 'JEE Main', hi: 'JEE मेन', category: 'Entrance', icon: '🧮', marks: 4, negative: 1 },
  { id: 'neet', name: 'NEET UG', hi: 'NEET यूजी', category: 'Entrance', icon: '🩺', marks: 4, negative: 1 },
  { id: 'cuet', name: 'CUET', category: 'Entrance', icon: '🏢', marks: 5, negative: 1 },
  { id: 'clat', name: 'CLAT', category: 'Entrance', icon: '📜', marks: 1, negative: 0.25 },
  { id: 'cat', name: 'CAT', category: 'Management', icon: '📈', marks: 3, negative: 1 },
]

export const CATEGORIES = ['All', ...new Set(EXAMS.map((e) => e.category))]

const bySubject = (subject) => QUESTIONS.filter((x) => x.subject === subject)

export function testsFor(exam) {
  const ICONS = { Maths: '➗', Reasoning: '🧩', 'General Awareness': '🌏', English: '🔤' }
  const sectional = Object.keys(ICONS).map((subject) => ({
    id: `${exam.id}--${subject.toLowerCase().replace(/ /g, '-')}`,
    title: `${subject} Sectional Test`,
    subject,
    kind: 'Sectional',
    icon: ICONS[subject],
    minutes: 5,
    questions: bySubject(subject),
  }))
  const full = { id: `${exam.id}--full`, title: 'Full Mock Test 1', kind: 'Full mock', icon: '📝', minutes: 15, questions: QUESTIONS }
  return [full, ...sectional].map((t) => ({ ...t, exam }))
}

export const findExam = (id) => EXAMS.find((e) => e.id === id)

export function findTest(testId) {
  const exam = findExam(testId.split('--')[0])
  return exam && testsFor(exam).find((t) => t.id === testId)
}
